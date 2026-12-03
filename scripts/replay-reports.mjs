// Replay saved diagnostics reports through the region's record, to see what
// the start rule would have done before a change goes out to testers.
//
//   node scripts/replay-reports.mjs [folder]
//
// The folder (field-reports/ by default, kept out of git) holds reports as
// copied from the panel, one per .json file, in file-name order. Each report
// carries its session's latest video fragments (session.trace). They go into
// a fresh record in order, and before each session the rule says where it
// would have started, next to where the session actually started. A report
// holds only its own session: videos watched without sending a report are
// missing here, so the record replayed is thinner than the page's own
// (regionMemory in each report).
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const routing = require(join(root, "src/core/routing.js"));

const folder = process.argv[2] || join(root, "field-reports");
const files = readdirSync(folder).filter((f) => f.endsWith(".json")).sort();
const short = (h) => String(h || "-").replace(/^upos-(sz|hz)-mirror|^upos-tf-all-/, "").replace(/\.(bilivideo\.com|akamaized\.net)$/, "");
const pct = (x) => (x === null || x === undefined ? "  -" : String(Math.round(x * 100)).padStart(3) + "%");

let history = {};
let clock = 0;
for (const file of files) {
  let report;
  try {
    report = JSON.parse(readFileSync(join(folder, file), "utf8"));
  } catch (e) {
    console.log(file, "unreadable:", e.message);
    continue;
  }
  const s = report.session;
  if (!s) {
    console.log(file, "no session");
    continue;
  }
  const trace = s.trace;
  const issued = Object.keys(s.issued || {}).filter((k) => k.startsWith("video")).map((k) => s.issued[k])[0] || [];
  const first = trace && trace.fragments.length ? trace.fragments[0] : null;
  const needMbps = first ? first[6] : s.requiredMbps;
  const assigned = s.start ? s.start.from : s.assignedHost;
  const now = clock;
  const pick = routing.pickStart({ assigned, issued, requiredBps: needMbps * 1e6, history, now });
  const stats = (h) => routing.fragmentStats(history, h, needMbps * 1e6, now);
  const started = s.start ? s.start.to : assigned;
  const rule = pick ? pick.host : assigned;
  console.log([
    file.padEnd(28),
    report.version,
    "need " + String(needMbps).padStart(5),
    "player " + short(assigned).padEnd(6),
    "started " + short(started).padEnd(6),
    "rule " + short(rule).padEnd(6) + (rule === started ? " " : "*"),
    issued.map((h) => short(h) + " slow" + pct(stats(h) && stats(h).slowShare) + " w" + (stats(h) ? stats(h).weight.toFixed(0) : "0")).join("  "),
    "stalls " + s.stalls
  ].join("  "));
  if (!trace) {
    console.log("".padEnd(30), "(no trace: added in 0.5.1.13)");
    continue;
  }
  // As the page does from 0.5.1.14: a hover preview has no audio, and
  // doesn't go into the record.
  if (!Object.keys(s.issued || {}).some((k) => k.startsWith("audio"))) {
    console.log("".padEnd(30), "(hover preview: not recorded)");
    continue;
  }
  // The fragments the page counted, in order, at their speed.
  let last = 0;
  for (const f of trace.fragments) {
    const [sec, hostIdx, kb, ms, what, , , counted] = f;
    last = Math.max(last, sec * 1000 + ms);
    if (counted) {
      // As the page does: a fragment the player didn't get counts as 0.
      const mbps = what === "ok" ? kb * 1024 * 8 / Math.max(1, ms) / 1000 : 0;
      history = routing.recordFragment(history, trace.hosts[hostIdx], mbps, clock + sec * 1000);
    }
  }
  clock += last + 60 * 1000;
}
console.log("\n* the rule would have started elsewhere than the session did");
