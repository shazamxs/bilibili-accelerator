const test = require("node:test");
const assert = require("node:assert/strict");
const routing = require("../src/core/routing");

const COSOV = "upos-sz-mirrorcosov.bilivideo.com";
const AKAM = "upos-hz-mirrorakam.akamaized.net";
const HW = "upos-sz-mirrorhw.bilivideo.com";
const ALI = "upos-sz-mirrorali.bilivideo.com";
const TFHW = "upos-tf-all-hw.bilivideo.com";
const PATH = "/upgcxcode/05/16/42231991605/42231991605-1-30102.m4s";
const AUDIO_PATH = "/upgcxcode/05/16/42231991605/42231991605-1-30280.m4s";

function playurl(extra) {
  return {
    code: 0,
    data: {
      dash: Object.assign({
        video: [{
          id: 112, bandwidth: 3753786, codecs: "hvc1.1.6.L150.90",
          baseUrl: "https://" + COSOV + PATH + "?os=cosovbv&upsig=a",
          backupUrl: ["https://" + AKAM + PATH + "?os=akam&hdnts=b"]
        }],
        audio: [{
          id: 30280, bandwidth: 319173, codecs: "mp4a.40.2",
          base_url: "https://" + AKAM + AUDIO_PATH + "?os=akam&hdnts=c",
          backup_url: ["https://" + COSOV + AUDIO_PATH + "?os=cosovbv&upsig=d"]
        }]
      }, extra || {})
    }
  };
}

test("fileKey names the file, the same on every host", () => {
  assert.equal(routing.fileKey("https://" + COSOV + PATH + "?x=1"), "42231991605-1-30102.m4s");
  assert.equal(routing.fileKey("https://" + AKAM + PATH + "?hdnts=1"), "42231991605-1-30102.m4s");
  assert.equal(routing.fileKey("https://api.bilibili.com/x/player/playurl?x=1"), null);
  assert.equal(routing.cidOf("42242147914_qe1-1-30032.m4s"), "42242147914");
  assert.equal(routing.repIdOf("42231991605-1-100027.m4s"), "100027");
});

test("parseRange reads the player's byte range", () => {
  assert.deepEqual(routing.parseRange("bytes=100-199"), { start: 100, end: 199, length: 100 });
  assert.equal(routing.parseRange("bytes=100-").length, NaN);
  assert.equal(routing.parseRange(null), null);
});

test("the session table keeps every issued URL, signature included", () => {
  const table = routing.buildTable(playurl());
  assert.equal(table.cid, "42231991605");
  const video = table.reps["42231991605-1-30102.m4s"];
  assert.equal(video.kind, "video");
  assert.equal(video.bandwidth, 3753786);
  assert.deepEqual(video.issued, [COSOV, AKAM]);
  assert.ok(video.urls[AKAM].includes("hdnts=b"), "Akamai keeps its own token");
  const audio = table.reps["42231991605-1-30280.m4s"];
  assert.equal(audio.kind, "audio");
  assert.deepEqual(audio.issued, [AKAM, COSOV], "snake_case entries are read too, in issued order");
});

test("the session table reads bangumi and bare dash shapes and skips unusable URLs", () => {
  const bangumi = { result: { video_info: playurl().data } };
  assert.ok(routing.buildTable(bangumi).reps["42231991605-1-30102.m4s"]);
  const bare = playurl().data;
  assert.ok(routing.buildTable(bare).reps["42231991605-1-30102.m4s"]);

  const table = routing.buildTable(playurl(), (u) => !u.includes("akamaized"));
  assert.deepEqual(table.reps["42231991605-1-30102.m4s"].issued, [COSOV]);
  assert.equal(routing.buildTable({ data: { durl: [] } }), null, "non-DASH payloads build nothing");
  assert.equal(routing.buildTable({ uid: 0, play_url: "https://x/live-bvc/1/index.m3u8" }), null);
});

test("urlFor uses an issued URL as is and swaps hosts only onto UPOS mirrors", () => {
  const rep = routing.buildTable(playurl()).reps["42231991605-1-30102.m4s"];
  assert.equal(routing.urlFor(rep, AKAM), rep.urls[AKAM], "Akamai only through its issued URL");
  const hw = routing.urlFor(rep, HW);
  assert.equal(new URL(hw).host, HW);
  assert.ok(hw.includes("os=cosovbv"), "a swap carries the UPOS signature, never Akamai's");
  assert.equal(routing.urlFor(rep, "upos-sz-mirrorakam.akamaized.net"), null,
    "an Akamai host that was not issued cannot be synthesized");

  const akamOnly = routing.buildTable(playurl(), (u) => u.includes("akamaized"))
    .reps["42231991605-1-30102.m4s"];
  assert.equal(routing.urlFor(akamOnly, HW), null, "no UPOS source, no swap");
});

test("candidatesFor lists the issued hosts first, then reachable pool mirrors", () => {
  const rep = routing.buildTable(playurl()).reps["42231991605-1-30102.m4s"];
  assert.deepEqual(routing.candidatesFor(rep, [COSOV, HW, AKAM.toUpperCase(), ALI]),
    [COSOV, AKAM, HW, ALI]);
});

test("the estimator ignores tiny samples and needs 128 KB before it answers", () => {
  const est = routing.createEstimator();
  assert.equal(est.sample(50, 8000), false, "an 8 KB audio-sized sample is dropped");
  assert.equal(est.estimate(), null);
  est.sample(1000, 100000);
  assert.equal(est.estimate(), null, "100 KB is not enough to trust");
  est.sample(1000, 100000);
  assert.ok(Math.abs(est.estimate() - 800000) < 1, "800 kbps from two 100 KB/s samples");
});

test("the estimate falls fast and recovers slowly", () => {
  const est = routing.createEstimator();
  for (let i = 0; i < 10; i += 1) est.sample(250, 1250000); // 40 Mbps
  const high = est.estimate();
  est.sample(4000, 500000); // one 4 s fragment at 1 Mbps
  const afterDrop = est.estimate();
  assert.ok(afterDrop < high * 0.5, "one slow fragment pulls the estimate well down");
  est.sample(250, 1250000);
  assert.ok(est.estimate() < high * 0.6, "a single fast fragment does not undo it");
});

test("recentRate reads the last second of progress, not the whole transfer", () => {
  const samples = [[0, 0], [500, 500000], [1500, 525000], [2000, 537500]];
  // 537.5 KB - 525 KB... the window holds [1500, 2000]: 12.5 KB in 0.5 s = 200 kbps.
  assert.equal(Math.round(routing.recentRate(samples, 2000, 1000)), 200000);
  assert.equal(Math.round(routing.recentRate([[0, 0], [1000, 125000]], 1000, 100)), 1000000,
    "a single sample in the window falls back to the whole transfer");
});

test("a fragment with no first byte is stuck only when the buffer is nearly empty", () => {
  const req = { total: 1500000, loaded: 0, startedAt: 0, firstByteAt: null };
  assert.equal(routing.stuckVerdict(req, 900, 3.75e6, 0), null, "not before a second");
  assert.equal(routing.stuckVerdict(req, 1000, 3.75e6, 0).reason, "no-first-byte");
  assert.equal(routing.stuckVerdict(req, 1000, 3.75e6, 20), null,
    "with 20 s buffered the player's own 2 s deadline handles it");
});

test("a slow fragment is stuck when it will outlast the buffer", () => {
  // 1.1 Mbps on a 3.75 Mbps stream, 1.5 MB fragment, 600 ms into the transfer.
  const req = { total: 1500000, loaded: 82500, startedAt: 0, firstByteAt: 100, rateBps: 1.1e6 };
  const atStart = routing.stuckVerdict(req, 700, 3.75e6, 0);
  assert.equal(atStart.reason, "slow-fragment");
  assert.ok(atStart.remainingMs > 10000);
  assert.equal(routing.stuckVerdict(req, 700, 3.75e6, 60), null,
    "a minute of buffer outlasts it; the shortfall rule covers slow hosts then");
  const fast = Object.assign({}, req, { rateBps: 40e6 });
  assert.equal(routing.stuckVerdict(fast, 700, 3.75e6, 0), null, "a fast host is never stuck");
  const early = Object.assign({}, req, { loaded: 20000 });
  assert.equal(routing.stuckVerdict(early, 300, 3.75e6, 0), null, "too early to judge");
  const init = { total: 5000, loaded: 0, startedAt: 0, firstByteAt: null };
  assert.equal(routing.stuckVerdict(init, 5000, 3.75e6, 0), null, "init and index requests are ignored");
});

test("evaluate: errors first, then a stuck fragment, then a sustained shortfall", () => {
  const base = { now: 10000, requiredBps: 3.75e6, bufferAheadS: 10, inflight: [],
    estimateBps: 20e6, measuredBytes: 8e6, measuredMs: 10000, recentErrors: 0 };
  assert.equal(routing.evaluate(base), null, "a host at 5x the bitrate is left alone");
  assert.equal(routing.evaluate(Object.assign({}, base, { recentErrors: 2 })).trigger, "errors");
  assert.equal(routing.evaluate(Object.assign({}, base, { estimateBps: 4e6 })).trigger, "shortfall");
  assert.equal(routing.evaluate(Object.assign({}, base, { estimateBps: 4e6, bufferAheadS: 45 })), null,
    "with 45 s buffered a marginal host is not worth a race yet");
  assert.equal(routing.evaluate(Object.assign({}, base, { estimateBps: 4e6, measuredBytes: 1e6, measuredMs: 3000 })), null,
    "a shortfall needs 4 MB or 8 s of evidence");
  assert.equal(routing.evaluate(Object.assign({}, base, { requiredBps: 0, recentErrors: 5 })), null,
    "nothing is judged before the stream's bitrate is known");
});

test("pickChallengers tries the other issued host first, then history", () => {
  const history = { hosts: {
    [HW]: { mbps: 20, n: 5, at: 0 },
    [ALI]: { mbps: 9, n: 5, at: 0 },
    [TFHW]: { mbps: 14, n: 5, at: 0 }
  } };
  const picks = routing.pickChallengers({
    candidates: [COSOV, AKAM, HW, ALI, TFHW], current: COSOV, issued: [COSOV, AKAM],
    measured: {}, failed: {}, lost: {}, history, now: 1000, random: () => 0.99
  });
  assert.deepEqual(picks, [AKAM, HW]);

  const later = routing.pickChallengers({
    candidates: [COSOV, AKAM, HW, ALI, TFHW], current: COSOV, issued: [COSOV, AKAM],
    measured: { [AKAM]: true }, failed: {}, lost: { [HW]: 900 }, history, now: 1000, random: () => 0.99
  });
  assert.deepEqual(later, [TFHW, AKAM],
    "a host that just lost a race rests; once measured, the issued alternative competes on history " +
    "(with none of its own it scores as typical, and wins the tie with ALI as an issued host)");
});

test("pickChallengers skips failed hosts, rates recent failures low and explores", () => {
  const history = { hosts: {
    [HW]: { mbps: 30, n: 5, at: 0, lastFailAt: 500 },
    [ALI]: { mbps: 9, n: 5, at: 0 }
  } };
  // HW measured fast once but failed a minute ago; it goes behind hosts that
  // have not failed, known or not.
  const picks = routing.pickChallengers({
    candidates: [COSOV, AKAM, HW, ALI, TFHW], current: COSOV, issued: [COSOV],
    measured: {}, failed: { [AKAM]: 2 }, lost: {}, history, now: 1000, random: () => 0.99
  });
  assert.equal(picks.includes(AKAM), false, "a host that failed twice this session is out");
  assert.deepEqual(picks.slice().sort(), [ALI, TFHW].sort(),
    "an unknown host scores as typical, and a host that just failed drops below both");

  let calls = 0;
  const explored = routing.pickChallengers({
    candidates: [COSOV, HW, ALI, TFHW], current: COSOV, issued: [COSOV],
    measured: {}, failed: {}, lost: {}, history: {}, now: 1000,
    random: () => (calls++ === 0 ? 0.1 : 0.99)
  });
  assert.equal(explored.length, 2);
  assert.equal(new Set(explored).size, 2);
});

test("raceVerdict switches only to a host that is clearly faster", () => {
  const results = [
    { host: HW, ok: true, ms: 900, bytes: 786432 },
    { host: AKAM, ok: true, ms: 2500, bytes: 786432 }
  ];
  // Current host at 1.1 Mbps needs ~5.7 s for 768 KB.
  const v = routing.raceVerdict(results, 1.1e6, 786432);
  assert.equal(v.winner, HW);
  assert.equal(v.runnerUp, AKAM);
  assert.equal(v.switchTo, HW);

  // Current host at 8 Mbps needs ~0.79 s; a 0.9 s winner is not an improvement.
  assert.equal(routing.raceVerdict(results, 8e6, 786432).switchTo, null);
  // A failing current host (rate 0) yields to any finisher.
  assert.equal(routing.raceVerdict([{ host: AKAM, ok: true, ms: 3000 }], 0, 786432).switchTo, AKAM);
  assert.equal(routing.raceVerdict([{ host: AKAM, ok: false }], 0, 786432).switchTo, null);
});

test("a stuck fragment moves the video only when the winner beats the host's own record", () => {
  // From a real session: a mainland mirror delivering ~15 Mbps hung on one
  // fragment; the winner took 2.2 s for 768 KB on a fresh connection.
  const results = [{ host: TFHW, ok: true, ms: 2221, bytes: 786432 }, { host: HW, ok: false, ms: 1751, bytes: 0 }];
  const once = routing.stuckRaceVerdict(results, 0, 15e6, 0, 786432);
  assert.equal(once.switchTo, null, "one hang on a host that keeps up is a bad connection");
  assert.equal(once.retryOn, TFHW, "but the fragment itself goes to the winner");
  assert.equal(once.hostRateBps, 15e6);

  const again = routing.stuckRaceVerdict(results, 0, 15e6, 1, 786432);
  assert.equal(again.switchTo, TFHW, "a host that failed or hung within the window gets no credit");
  assert.equal(again.retryOn, null);
  assert.equal(again.hostRateBps, 0);

  const unknown = routing.stuckRaceVerdict(results, 0, null, 0, 786432);
  assert.equal(unknown.switchTo, TFHW, "with nothing measured yet, the stuck request is all there is");

  // A slow fragment at 2 Mbps: a 2.2 s winner is no better for it, so neither moves.
  const slow = routing.stuckRaceVerdict(results, 2e6, 15e6, 0, 786432);
  assert.equal(slow.switchTo, null);
  assert.equal(slow.retryOn, null);

  // A winner clearly faster than the host's record takes the video.
  const fast = routing.stuckRaceVerdict([{ host: AKAM, ok: true, ms: 200, bytes: 786432 }], 0, 15e6, 0, 786432);
  assert.equal(fast.switchTo, AKAM);
  assert.equal(fast.retryOn, null);
});

test("cooldowns double after each switch and after each race that changed nothing", () => {
  assert.equal(routing.nextCooldown("switch", 1), 10000);
  assert.equal(routing.nextCooldown("switch", 3), 40000);
  assert.equal(routing.nextCooldown("none", 0, 0), 15000);
  assert.equal(routing.nextCooldown("none", 0, 15000), 30000);
  assert.equal(routing.nextCooldown("none", 0, 100000), 120000);
});

test("history decays with age, so old measurements lose to new ones", () => {
  const day = 24 * 60 * 60 * 1000;
  let h = routing.recordSample({}, HW, 40, 0);
  h = routing.recordSample(h, HW, 40, 1000);
  h = routing.recordSample(h, HW, 5, 9 * day); // three half-lives later
  assert.ok(h.hosts[HW].mbps < 15, "a fresh 5 Mbps outweighs two stale 40s: " + h.hosts[HW].mbps);
  h = routing.recordFailure(h, HW, 9 * day);
  assert.equal(routing.recentlyFailed(h, HW, 9 * day + 1000), true, "a failure counts against a host");
  assert.equal(routing.recentlyFailed(h, HW, 10 * day), false, "for an hour");
  assert.equal(routing.historyScore(h, HW), h.hosts[HW].mbps, "without touching its measured rate");
});

test("describeHost names the region and cloud for the panel", () => {
  assert.deepEqual(routing.describeHost(COSOV), { region: "overseas", vendor: "tencent", id: "cosov" });
  assert.deepEqual(routing.describeHost(AKAM), { region: "overseas", vendor: "akamai", id: "akamai" });
  assert.deepEqual(routing.describeHost(HW), { region: "mainland", vendor: "huawei", id: "hw" });
  assert.deepEqual(routing.describeHost(TFHW), { region: "mainland", vendor: "huawei", id: "tf-hw" });
  assert.deepEqual(routing.describeHost("upos-sz-mirroraliov.bilivideo.com"),
    { region: "overseas", vendor: "alibaba", id: "aliov" });
  assert.equal(routing.describeHost("example.com").region, null);
});

test("with no history, issued hosts come first, then mainland mirrors, then overseas mirrors that were not issued", () => {
  const ALIOV = "upos-sz-mirroraliov.bilivideo.com";
  const HWOV = "upos-sz-mirrorhwov.bilivideo.com";
  const picks = routing.pickChallengers({
    candidates: [COSOV, AKAM, ALIOV, HWOV, ALI, TFHW, HW], current: COSOV, issued: [COSOV, AKAM],
    measured: { [AKAM]: true }, failed: {}, lost: {}, history: {}, now: 1000, random: () => 0.99
  });
  assert.deepEqual(picks, [AKAM, ALI],
    "Bilibili assigned Akamai to this region; an overseas mirror it did not assign is almost always cold");
  const learned = routing.pickChallengers({
    candidates: [COSOV, ALIOV, ALI, TFHW], current: COSOV, issued: [COSOV],
    measured: {}, failed: {}, lost: {}, now: 1000, random: () => 0.99,
    history: { hosts: { [ALIOV]: { mbps: 60, n: 3, at: 1000 }, [ALI]: { mbps: 8, n: 3, at: 1000 } } }
  });
  assert.equal(learned[0], ALIOV, "history overrides the default once it has measured something");
});

// ---- region memory: hosts that can't be used from here ----------------------

const OV_ALI = "upos-sz-mirroraliov.bilivideo.com";
const HOUR = 60 * 60 * 1000;

test("fetchOutcome tells a refused, unreachable or timed-out host from a slow one", () => {
  // The cases from an Auckland session.
  assert.equal(routing.fetchOutcome({ ok: true, status: 206, bytes: 786432 }), "ok");
  assert.equal(routing.fetchOutcome({ ok: false, status: 0, bytes: 478 * 1024, timedOut: true }), "slow",
    "mirrorcos sent 478 KB in 4 s: slow, not broken");
  assert.equal(routing.fetchOutcome({ ok: false, status: 403, bytes: 0 }), "refused",
    "mirroraliov would not take the mirrorcosov signature from there");
  assert.equal(routing.fetchOutcome({ ok: false, status: 0, bytes: 0, timedOut: false }), "unreachable",
    "mirrorhwov does not resolve");
  assert.equal(routing.fetchOutcome({ ok: false, status: 0, bytes: 0, timedOut: true }), "timeout",
    "a mainland mirror sent nothing in 4 s");
  assert.equal(routing.fetchOutcome({ ok: false, status: 503, bytes: 0 }), "timeout",
    "a 5xx is the server's moment, not a verdict on the host");
  assert.equal(routing.fetchOutcome({ ok: false, status: 0, bytes: 1000, cut: true }), null,
    "a contender cut short on purpose teaches nothing");
});

test("a host that fails outright is set aside, longer each time it fails again, and a delivery clears it", () => {
  let history = routing.recordOutcome({}, OV_ALI, "refused", 0);
  assert.equal(routing.isSetAside(history, OV_ALI, 23 * HOUR), true);
  assert.equal(routing.isSetAside(history, OV_ALI, 24 * HOUR), false, "refused: a day");

  history = routing.recordOutcome(history, OV_ALI, "refused", 30 * HOUR);
  assert.equal(routing.setAsideUntil(history, OV_ALI), 30 * HOUR + 48 * HOUR, "twice in a row: two days");
  for (let i = 0; i < 6; i += 1) {
    history = routing.recordOutcome(history, OV_ALI, "refused", 100 * HOUR);
  }
  assert.equal(routing.setAsideUntil(history, OV_ALI), 100 * HOUR + 7 * 24 * HOUR, "never more than a week");

  history = routing.recordOutcome(history, OV_ALI, "ok", 101 * HOUR);
  assert.equal(routing.isSetAside(history, OV_ALI, 101 * HOUR), false);
  assert.equal(history.hosts[OV_ALI].streak, undefined, "a delivery starts the count again");

  const timedOut = routing.recordOutcome({}, HW, "timeout", 0);
  assert.equal(routing.setAsideUntil(timedOut, HW), 3 * HOUR, "nothing in 4 s may be the hour in China: three hours");
  const unreachable = routing.recordOutcome({}, HW, "unreachable", 0);
  assert.equal(routing.setAsideUntil(unreachable, HW), 3 * HOUR,
    "no response may be the browser cancelling or the network changing: three hours, doubling from there");
  const slow = routing.recordOutcome(timedOut, HW, "slow", HOUR);
  assert.equal(routing.isSetAside(slow, HW, HOUR), false, "a slow delivery is still a delivery");
});

test("a rule change applies to hosts set aside before it", () => {
  // The first build stored skipUntil, and set an unreachable host aside for a
  // day. The rest is worked out from the failure now, so those records come
  // out of their rest on the current rule.
  const history = { hosts: { [HW]: {
    mbps: 4.7, n: 5.9, at: 0, streak: 1, lastKind: "unreachable", lastFailAt: 0, skipUntil: 24 * HOUR
  } } };
  assert.equal(routing.isSetAside(history, HW, 2 * HOUR), true);
  assert.equal(routing.isSetAside(history, HW, 3 * HOUR), false, "three hours, not the day it was stored with");
  const next = routing.recordOutcome(history, HW, "unreachable", 10 * HOUR);
  assert.equal(next.hosts[HW].skipUntil, undefined, "the stored end is dropped on the next write");
  assert.equal(routing.setAsideUntil(next, HW), 10 * HOUR + 6 * HOUR);
});

test("pickChallengers leaves set-aside hosts out, but never one Bilibili issued", () => {
  const now = 10 * HOUR;
  const history = { hosts: {
    [ALI]: { mbps: 0, n: 0, at: 0, streak: 1, lastKind: "timeout", lastFailAt: now },
    [HW]: { mbps: 0, n: 0, at: 0, streak: 1, lastKind: "unreachable", lastFailAt: now },
    // Refused two hours ago: still set aside, no longer "failed lately".
    [AKAM]: { mbps: 3.6, n: 1, at: 0, streak: 1, lastKind: "refused", lastFailAt: now - 2 * HOUR }
  } };
  const picks = routing.pickChallengers({
    candidates: [COSOV, AKAM, ALI, HW, TFHW], current: COSOV, issued: [COSOV, AKAM],
    measured: { [AKAM]: true }, failed: {}, lost: {}, history, now, random: () => 0.99
  });
  assert.deepEqual(picks, [AKAM, TFHW],
    "ALI and HW are set aside; Akamai is the player's own URL, and wins the tie with an unknown mirror");
});

test("a resting host fills a challenger slot when nobody else is left", () => {
  // From an Auckland session: on Akamai, with the pool set aside and both
  // other hosts resting after the first race, three races had no contenders.
  const now = 30000;
  const history = { hosts: {
    [HW]: { mbps: 0, n: 0, at: 0, streak: 1, lastKind: "timeout", lastFailAt: now },
    [TFHW]: { mbps: 0, n: 0, at: 0, streak: 1, lastKind: "timeout", lastFailAt: now },
    [ALI]: { mbps: 6.6, n: 4, at: 0 },
    [COSOV]: { mbps: 5.6, n: 7, at: 0 }
  } };
  const picks = routing.pickChallengers({
    candidates: [COSOV, AKAM, ALI, HW, TFHW], current: AKAM, issued: [COSOV, AKAM],
    measured: { [COSOV]: true }, failed: {}, lost: { [ALI]: 20000, [COSOV]: 20000 }, history, now,
    random: () => 0.99
  });
  assert.deepEqual(picks, [ALI, COSOV], "both are resting, and both are better than no race");

  const withOther = routing.pickChallengers({
    candidates: [COSOV, AKAM, ALI, TFHW], current: AKAM, issued: [COSOV, AKAM],
    measured: { [COSOV]: true }, failed: {}, lost: { [ALI]: 20000 }, now, random: () => 0.99,
    history: { hosts: { [ALI]: { mbps: 6.6, n: 4, at: 0 }, [COSOV]: { mbps: 5.6, n: 7, at: 0 } } }
  });
  assert.deepEqual(withOther, [COSOV, TFHW], "a host not resting still goes first; the rest only fill");
});

test("surveyTargets lists the pool mirrors a swap can reach, minus issued and set-aside hosts", () => {
  const table = routing.buildTable(playurl());
  const rep = Object.values(table.reps).find((r) => r.kind === "video");
  const history = { hosts: { [OV_ALI]: { mbps: 0, n: 0, at: 0, streak: 1, lastKind: "refused", lastFailAt: 0 } } };
  assert.deepEqual(routing.surveyTargets(rep, [COSOV, OV_ALI, ALI, HW, AKAM], history, HOUR), [ALI, HW]);
  assert.deepEqual(routing.surveyTargets(rep, [COSOV, OV_ALI, ALI, HW, AKAM], history, 25 * HOUR), [OV_ALI, ALI, HW],
    "once the rest is over, the host is checked again");
});

// ---- the region's fragment record and the starting host --------------------

const DAY = 24 * HOUR;
// A record of fragments at these speeds (Mbps), all at time `at`.
function fragments(history, host, speeds, at) {
  return speeds.reduce((h, mbps) => routing.recordFragment(h, host, mbps, at), history || {});
}
const slow = (h, host, needMbps, now) => routing.fragmentStats(h, host, needMbps * 1e6, now).slowShare;

test("each fragment goes into its host's record at the speed it was delivered, and the record fades", () => {
  const now = 10 * DAY;
  let h = fragments({}, COSOV, [0, 3, 5, 8, 10, 12, 14, 18], now);
  const s = routing.fragmentStats(h, COSOV, 10e6, now);
  assert.equal(s.weight, 8);
  // Slow for a 10 Mbps video means under 12 Mbps: 0, 3, 5, 8, 10 and a part
  // of the 11.3 to 16 bucket (12 and 14).
  assert.ok(s.slowShare > 5 / 8 && s.slowShare < 6 / 8, String(s.slowShare));
  assert.ok(s.medianMbps >= 8 && s.medianMbps <= 11.4, String(s.medianMbps));
  assert.equal(slow(h, COSOV, 1, now), 1 / 8, "only the fragment that delivered nothing is under 1.2 Mbps");
  assert.equal(slow(h, COSOV, 20, now), 1, "all of them are under 24 Mbps");
  assert.equal(routing.fragmentStats(h, COSOV, 10e6, now + 3 * DAY).weight, 4, "three days halve the weight");
  assert.equal(routing.fragmentStats(h, COSOV, 0, now).slowShare, null, "no rate, no verdict");
  h = routing.recordFragment(h, COSOV, 40, now + 3 * DAY);
  assert.equal(routing.fragmentStats(h, COSOV, 10e6, now + 3 * DAY).weight, 5);
  assert.equal(routing.fragmentStats(h, AKAM, 10e6, now), null);
  assert.equal(h.hosts[COSOV].n, 0, "race samples are kept apart");
});

// As from Auckland: mirrorcosov delivered 3 to 19 Mbps, Akamai 30 to 60.
const COSOV_SPEEDS = [3.3, 4.5, 6.8, 8.2, 9.2, 10.6, 12.3, 13.6, 18.6, 5.7];
const AKAM_SPEEDS = [31, 35, 38, 40, 41, 44, 48, 52, 60, 33];
function aucklandRecord(now) {
  return fragments(fragments({}, COSOV, COSOV_SPEEDS, now), AKAM, AKAM_SPEEDS, now);
}
const startFrom = (over) => routing.pickStart(Object.assign({
  assigned: COSOV, issued: [COSOV, AKAM], requiredBps: 14e6, history: aucklandRecord(10 * DAY), now: 10 * DAY
}, over));

test("a session starts on the other issued host when the player's is too often slow for this video", () => {
  const pick = startFrom({});
  assert.equal(pick.host, AKAM);
  assert.ok(pick.fromSlow > 0.8 && pick.toSlow === 0, JSON.stringify(pick));
  assert.equal(startFrom({ requiredBps: 5e6 }), null, "the same record is fine for a 5 Mbps video");
  assert.equal(startFrom({ assigned: AKAM }), null, "Akamai keeps up: the player's choice stands");
});

test("a start needs about two sessions' worth of record on both hosts", () => {
  const now = 10 * DAY;
  assert.equal(startFrom({ history: fragments(fragments({}, COSOV, COSOV_SPEEDS.slice(0, 9), now), AKAM, AKAM_SPEEDS, now) }),
    null, "nine fragments on the player's host");
  assert.equal(startFrom({ history: fragments(fragments({}, COSOV, COSOV_SPEEDS, now), AKAM, AKAM_SPEEDS.slice(0, 9), now) }),
    null, "nine on the other");
  assert.equal(startFrom({ now: now + 2 * DAY }), null, "two days later ten weigh 6.3");
  assert.equal(startFrom({ requiredBps: 0 }), null);
});

test("the other host must be slow for the video in at most half as many fragments", () => {
  const now = 10 * DAY;
  // Akamai cold for a whole session: 8 slow fragments out of 18.
  const h = fragments(aucklandRecord(now), AKAM, [2, 2, 2, 3, 3, 4, 5, 6], now);
  assert.equal(startFrom({ history: h, requiredBps: 6e6 }), null, "about 0.44 against mirrorcosov's 0.4");
  assert.equal(startFrom({ history: h }).host, AKAM, "for a 14 Mbps video mirrorcosov is far worse");
  // One cold start among a few good sessions doesn't cost Akamai its place.
  const once = fragments(fragments(aucklandRecord(now), AKAM, AKAM_SPEEDS, now), AKAM, [2.1, 3, 40, 45, 50, 52, 41, 44], now);
  assert.equal(startFrom({ history: once }).host, AKAM);
  h.hosts[AKAM].streak = 1;
  h.hosts[AKAM].lastKind = "refused";
  h.hosts[AKAM].lastFailAt = now - HOUR;
  assert.equal(startFrom({ history: h }), null, "set aside for the region");
});

test("only hosts Bilibili issued are a start, however well a pool mirror has done", () => {
  const h = fragments(aucklandRecord(10 * DAY), ALI, AKAM_SPEEDS, 10 * DAY);
  assert.equal(startFrom({ history: h, issued: [COSOV] }), null);
});

test("races try first the hosts whose fragments kept up with this video, and those don't sit out a lost race", () => {
  const now = 10 * DAY;
  // Race averages, from Auckland: mirrorali loses on round trip.
  const h = { hosts: {
    [ALI]: { mbps: 7.6, n: 40, at: now },
    [TFHW]: { mbps: 4.3, n: 10, at: now },
    [HW]: { mbps: 3.5, n: 4, at: now }
  } };
  fragments(h, ALI, [27, 31, 36, 39, 45, 50, 33, 29], now);
  fragments(h, HW, [2, 3, 3, 4, 5, 2, 3, 4], now);
  const pick = (over) => routing.pickChallengers(Object.assign({
    candidates: [COSOV, AKAM, ALI, TFHW, HW], current: AKAM, issued: [COSOV, AKAM],
    measured: { [COSOV]: true }, failed: {}, lost: {}, history: h, requiredBps: 14e6, now, random: () => 0.99
  }, over));
  // mirrorcosov has no record here: it scores as the typical race average
  // (4.3) and wins the tie with tf-all-hw as an issued host. mirrorhw, too
  // often slow, comes after both.
  assert.deepEqual(pick(), [ALI, COSOV]);
  assert.deepEqual(pick({ lost: { [ALI]: now - 1000, [COSOV]: now - 1000 } }), [ALI, TFHW],
    "mirrorali lost the last race on round trip and still races; mirrorcosov sits out");
  assert.deepEqual(pick({ requiredBps: 40e6 }), [COSOV, TFHW],
    "for a 40 Mbps video mirrorali is too often slow too, and goes behind the hosts without a record");
});

// ---- failed hosts ------------------------------------------------------------

test("a host that failed twice in a session sits out for two minutes, longer with each failure after", () => {
  const MIN = 60 * 1000;
  const failed = { [AKAM]: { count: 2, at: 0 }, [COSOV]: { count: 1, at: 0 }, [ALI]: { count: 4, at: 0 } };
  assert.deepEqual(routing.failedNow(failed, MIN), { [AKAM]: 2, [ALI]: 4 });
  assert.deepEqual(routing.failedNow(failed, 2 * MIN + 1), { [ALI]: 4 }, "back after two minutes");
  assert.deepEqual(routing.failedNow(failed, 7 * MIN), { [ALI]: 4 }, "four failures: eight minutes");
  assert.deepEqual(routing.failedNow(failed, 8 * MIN + 1), {});
  assert.deepEqual(routing.failedNow({ [ALI]: { count: 12, at: 0 } }, 16 * MIN + 1), {}, "never more than 16 minutes");
  const picks = routing.pickChallengers({
    candidates: [COSOV, AKAM, ALI], current: COSOV, issued: [COSOV, AKAM],
    measured: {}, failed: routing.failedNow(failed, 3 * MIN), lost: {}, history: {}, now: 3 * MIN, random: () => 0.99
  });
  assert.deepEqual(picks, [AKAM], "Akamai races again; mirrorali is still out");
});
