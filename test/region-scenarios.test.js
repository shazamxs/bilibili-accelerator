const test = require("node:test");
const assert = require("node:assert/strict");
const routing = require("../src/core/routing");

// Sequences of sessions, as the field reports from Auckland (December 2026)
// showed them, played through the region's record: where each session
// starts (pickStart) and what it adds (recordFragment). Each scenario is a
// pattern the reports showed, and the rule has to hold across the whole
// sequence, not just for the next session. Speeds are per fragment, in Mbps.
//
// From Auckland the player is sent to mirrorcosov in most sessions. It
// delivers 8 to 19 Mbps with a 330 ms first byte, and from 3 to 7 when a
// fragment hangs. Akamai delivers 30 to 60 with a 20 ms first byte, but
// some sessions start cold (2 Mbps) or fail for a while.

const COSOV = "upos-sz-mirrorcosov.bilivideo.com";
const AKAM = "upos-hz-mirrorakam.akamaized.net";
const ISSUED = [COSOV, AKAM];
const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;

// One session: where it starts, then the fragments each host delivered. A
// session's first FRAGMENTS_PER_SESSION fragments from each host count.
function play(region, s) {
  const pick = routing.pickStart({
    assigned: s.assigned || COSOV, issued: ISSUED, requiredBps: s.needMbps * 1e6, history: region.history, now: region.now
  });
  const startedOn = pick ? pick.host : (s.assigned || COSOV);
  const delivered = typeof s.hosts === "function" ? s.hosts(startedOn) : s.hosts;
  Object.keys(delivered).forEach((host) => {
    delivered[host].slice(0, routing.FRAGMENTS_PER_SESSION).forEach((mbps) => {
      region.history = routing.recordFragment(region.history, host, mbps, region.now);
    });
  });
  region.now += s.gap || 20 * 60 * 1000;
  return startedOn;
}

const fresh = () => ({ history: {}, now: 100 * DAY });
const fast = (n) => Array.from({ length: n }, (_, i) => [35, 41, 48, 39, 52, 44, 31, 57][i % 8]);
// mirrorcosov on a video over 10 Mbps: a fair start, then hangs.
const cosovStruggling = [12.4, 9.2, 6.8, 3.8, 10.3, 5.7];
// A high-bitrate session: mirrorcosov struggles until the video moves to
// Akamai; on Akamai from the start, Akamai carries it.
const highBitrate = (startedOn) => startedOn === COSOV
  ? { [COSOV]: cosovStruggling, [AKAM]: fast(8) }
  : { [AKAM]: fast(8) };

test("over 10 Mbps, sessions start on Akamai once two sessions showed mirrorcosov too slow", () => {
  const region = fresh();
  const starts = [13.3, 14.1, 23.1, 15.6, 17.5, 9.8, 20.1].map((needMbps) => play(region, { needMbps, hosts: highBitrate }));
  assert.deepEqual(starts, [COSOV, COSOV, AKAM, AKAM, AKAM, AKAM, AKAM]);
});

test("the player's own failover: fragments a host served count for it, whoever sent the request (build 9)", () => {
  // mirrorcosov's fragment hits the player's 5 s timeout, and the player
  // goes on to Akamai by itself. No switch of ours anywhere.
  const region = fresh();
  const starts = [13.3, 14.1, 14.1].map((needMbps) => play(region, {
    needMbps, hosts: (on) => on === COSOV ? { [COSOV]: [8.3], [AKAM]: fast(8) } : { [AKAM]: fast(8) }
  }));
  // One fragment a session from mirrorcosov is too thin a record to act on.
  assert.deepEqual(starts, [COSOV, COSOV, COSOV]);
  const more = [13.3, 14.1, 14.1, 14.1, 14.1, 14.1, 14.1, 14.1, 14.1, 14.1].map((needMbps) => play(region, {
    needMbps, hosts: (on) => on === COSOV ? { [COSOV]: [8.3], [AKAM]: fast(8) } : { [AKAM]: fast(8) }
  }));
  assert.equal(more[more.length - 1], AKAM, "once there is a record, it is read the same way");
});

test("a host the player falls back to for a few fragments adds just those fragments (builds 10 and 11)", () => {
  const region = fresh();
  play(region, { needMbps: 13.3, hosts: highBitrate });
  play(region, { needMbps: 14.1, hosts: highBitrate });
  // Sessions on Akamai in which a fragment timed out and the player fetched
  // the next two from mirrorcosov, which kept up at the time.
  const starts = [14.1, 23.1, 14.1, 14.1].map((needMbps) => play(region, {
    needMbps, hosts: (on) => ({ [AKAM]: fast(8), [COSOV]: [16.2, 18.6] })
  }));
  assert.deepEqual(starts, [AKAM, AKAM, AKAM, AKAM],
    "two good fragments don't outweigh a record of hangs at this rate");
});

test("a cold start on Akamai doesn't cost it the start (build 11 report)", () => {
  const region = fresh();
  play(region, { needMbps: 14, hosts: highBitrate });
  play(region, { needMbps: 14, hosts: highBitrate });
  // Started on Akamai, which was cold: 2.1 Mbps until a race moved it to
  // mirrorcosov, which carried the rest.
  assert.equal(play(region, { needMbps: 14, hosts: { [AKAM]: [2.1, 3.0], [COSOV]: [11.8, 10.6, 12.8, 13.6, 10.8, 12.3, 8.5, 8.2] } }), AKAM);
  assert.equal(play(region, { needMbps: 14, hosts: highBitrate }), AKAM);
});

test("for a low-bitrate video, the player's host stays if its fragments keep up at that rate", () => {
  // mirrorcosov's fragments from low-bitrate sessions: 8 to 14 Mbps.
  const region = fresh();
  const lowBitrate = { [COSOV]: [8.2, 8.5, 10.6, 12.3, 13.6, 10.6, 10.8, 12.8] };
  play(region, { needMbps: 6.6, hosts: lowBitrate });
  play(region, { needMbps: 6.6, hosts: lowBitrate });
  play(region, { needMbps: 6.6, hosts: { [COSOV]: [9.1, 9.8], [AKAM]: fast(8) } });
  play(region, { needMbps: 6.6, hosts: { [COSOV]: [9.1, 9.8], [AKAM]: fast(8) } });
  assert.equal(play(region, { needMbps: 6.6, hosts: lowBitrate }), COSOV, "8 to 14 Mbps keeps up with 6.6");
  assert.equal(play(region, { needMbps: 14, hosts: highBitrate }), AKAM, "and the same record is too slow for 14");
});

test("for a low-bitrate video, mirrorcosov's hangs still count against it", () => {
  // Its record from high-bitrate sessions: a third of its fragments under 7.9.
  const region = fresh();
  play(region, { needMbps: 14, hosts: highBitrate });
  play(region, { needMbps: 14, hosts: highBitrate });
  assert.equal(play(region, { needMbps: 6.6, hosts: highBitrate }), AKAM);
});

test("when the player is sent to Akamai and it keeps up, nothing changes", () => {
  const region = fresh();
  const starts = [8.7, 10.4, 10.4, 20.1].map((needMbps) => play(region, { needMbps, assigned: AKAM, hosts: { [AKAM]: fast(8) } }));
  assert.deepEqual(starts, [AKAM, AKAM, AKAM, AKAM]);
});

test("when both issued hosts are too often slow, the session starts where the player sends it", () => {
  // Evenings when Akamai failed too (errors, then 12 Mbps), and the video
  // ended on mirrorali through races.
  const region = fresh();
  const bad = { [COSOV]: cosovStruggling, [AKAM]: [0, 0, 12.3, 5.1, 14.9, 3.7, 9.0, 22.4] };
  play(region, { needMbps: 20.1, hosts: bad });
  play(region, { needMbps: 20.1, hosts: bad });
  assert.equal(play(region, { needMbps: 20.1, hosts: bad }), COSOV);
});

test("once the player's host gets no sessions, its record fades and it is measured again within days", () => {
  const region = fresh();
  play(region, { needMbps: 14, hosts: highBitrate });
  play(region, { needMbps: 14, hosts: highBitrate });
  assert.equal(play(region, { needMbps: 14, hosts: highBitrate }), AKAM);
  region.now += 2 * DAY;
  assert.equal(play(region, { needMbps: 14, hosts: highBitrate }), COSOV, "twelve fragments two days on weigh under ten");
  assert.equal(play(region, { needMbps: 14, hosts: highBitrate }), AKAM, "one more session of hangs and it is back");
});
