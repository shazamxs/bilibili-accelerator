(function initBiliAcceleratorRouting(root, factory) {
  const routing = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = routing;
  }

  root.BiliAcceleratorRouting = routing;
})(typeof globalThis !== "undefined" ? globalThis : window, function createRouting() {
  "use strict";

  // The decisions behind VOD host routing, kept free of DOM and network so
  // they can be unit-tested. docs/vod-routing.md explains the numbers; the
  // page script feeds these functions what the player actually downloads.

  // How much of a fragment a race fetches from each contender. Big enough to
  // show a relaying edge for what it is, small enough that a race costs well
  // under a second of 1080P+ video per host.
  const RACE_BYTES = 768 * 1024;
  const RACE_TIMEOUT_MS = 4000;

  // Shaka Player's estimator settings: a sample needs 16 KB to count, the
  // estimate needs 128 KB in total, and the lower of a 2 s and a 5 s average
  // is used so it falls fast and recovers slowly.
  const EWMA_FAST_HALF_LIFE_S = 2;
  const EWMA_SLOW_HALF_LIFE_S = 5;
  const MIN_SAMPLE_BYTES = 16000;
  const MIN_TOTAL_BYTES = 128000;

  // A fragment in flight is "stuck" when it will finish after the buffer runs
  // out. Judge it only after it has shown a rate, and never on init or index
  // requests, which are a few KB.
  const STUCK_MIN_FRAGMENT_BYTES = 128 * 1024;
  const STUCK_MIN_TRANSFER_MS = 500;
  const STUCK_NO_FIRST_BYTE_MS = 1000;
  const STUCK_URGENT_BUFFER_S = 3;
  const STUCK_RATE_FACTOR = 1.3;
  const STUCK_MIN_REMAINING_MS = 1000;
  const STUCK_MARGIN_MS = 2000;

  // Sustained shortfall: measured goodput can't grow the buffer, and the
  // buffer is low enough that it matters.
  const SHORTFALL_RATE_FACTOR = 1.2;
  const SHORTFALL_MIN_BYTES = 4 * 1024 * 1024;
  const SHORTFALL_MIN_MS = 8000;
  const SHORTFALL_BUFFER_S = 30;

  const ERROR_WINDOW_MS = 30000;
  const ERROR_LIMIT = 2;

  // A challenger has to deliver the race bytes in two-thirds of the time the
  // current host needs for them. Races run on fresh connections, which
  // understates a mainland mirror's warm speed, so the margin is kept modest
  // and the new host's own traffic decides whether it keeps up.
  const SWITCH_GAIN = 1.5;
  const MAX_SWITCHES = 4;
  const SWITCH_BACKOFF_MS = 10000;
  const NO_SWITCH_COOLDOWN_MS = 15000;
  const MAX_COOLDOWN_MS = 120000;
  const LOST_RACE_REST_MS = 60000;

  // A host that failed ERROR_LIMIT requests in a session sits out of races
  // for two minutes after its latest failure, twice as long for each failure
  // after that, up to a quarter of an hour. It used to sit out the rest of
  // the session: in an Auckland session Akamai and mirrorcosov had each
  // failed twice within the first minute, and every later race had nobody
  // to try. Failures say "not now", and a race is cheap.
  const FAILED_REST_MS = 2 * 60 * 1000;
  const FAILED_REST_MAX_MS = 16 * 60 * 1000;

  // Starting a session off the player's host (pickStart). The counts are
  // decayed weights: 1.5 is two sessions within about three days, 0.5 one.
  const START_MIN_SESSIONS = 1.5;
  const START_MIN_RATED = 0.5;
  const START_LEFT_SHARE = 0.5;

  const HISTORY_HALF_LIFE_MS = 3 * 24 * 60 * 60 * 1000;
  const RECENT_FAILURE_MS = 60 * 60 * 1000;

  // Hosts that fail outright are set aside for the region, so a viewer whose
  // network can't use a mirror stops paying a race for it on every video.
  // Refused (an HTTP 4xx the page could read: the host won't take this
  // signature from here) is a statement by the host, and rests a day.
  // Unreachable (no response at all) is often structural, a name that won't
  // resolve, but the same failure comes from a network switching or a request
  // the browser cancelled, so it starts at three hours, as does a timeout
  // with nothing delivered, which may be the hour in China. Each further
  // failure in a row doubles the rest, up to a week, so a host that never
  // answers is soon checked only weekly, and any delivery clears it. Which
  // hosts these are differs by country and network, which is why it is
  // learned rather than listed.
  const SET_ASIDE_MS = Object.freeze({
    refused: 24 * 60 * 60 * 1000,
    unreachable: 3 * 60 * 60 * 1000,
    timeout: 3 * 60 * 60 * 1000
  });
  const SET_ASIDE_MAX_MS = 7 * 24 * 60 * 60 * 1000;
  // Bytes that show a host delivers, however slowly.
  const DELIVERED_BYTES = 64 * 1024;
  const EXPLORE_RATE = 0.2;
  const UNKNOWN_HOST_MBPS = 10;

  const AUDIO_ID_RE = /^30(2\d\d|25\d)$/;

  // ---- fragment identity ---------------------------------------------------

  // The file name identifies the same bytes on every host: issued URLs and
  // host swaps share the path, and only the query (the signature) differs.
  function fileKey(value) {
    let url;
    try {
      url = new URL(String(value || ""));
    } catch (_) {
      return null;
    }
    const name = url.pathname.slice(url.pathname.lastIndexOf("/") + 1);
    return /\.(m4s|mp4|flv)$/i.test(name) ? name : null;
  }

  // "42231991605-1-30102.m4s" and "42242147914_qe1-1-30032.m4s" -> the cid.
  function cidOf(key) {
    const m = /^(\d+)/.exec(String(key || ""));
    return m ? m[1] : null;
  }

  function repIdOf(key) {
    const m = /-(\d+)\.(?:m4s|mp4|flv)$/i.exec(String(key || ""));
    return m ? m[1] : null;
  }

  function parseRange(value) {
    const m = /bytes=(\d+)-(\d*)/i.exec(String(value || ""));
    if (!m) {
      return null;
    }
    const start = Number(m[1]);
    const end = m[2] === "" ? NaN : Number(m[2]);
    return { start, end, length: isNaN(end) ? NaN : end - start + 1 };
  }

  function hostOf(value) {
    try {
      return new URL(String(value)).host.toLowerCase();
    } catch (_) {
      return "";
    }
  }

  // ---- the session table ----------------------------------------------------

  function dashContainers(payload) {
    if (!payload || typeof payload !== "object") {
      return [];
    }
    return [payload.data, payload.result, payload.result && payload.result.video_info, payload]
      .filter(function (c) { return c && typeof c === "object" && c.dash && typeof c.dash === "object"; })
      .map(function (c) { return c.dash; });
  }

  // For every representation in a DASH playurl: its bitrate and the URL each
  // issued host was given for it, signature included. isUsable() lets the
  // caller keep PCDN and MCDN entries out; the table only ever routes toward
  // hosts Bilibili issued or UPOS mirrors that accept their signature.
  function buildTable(payload, isUsable) {
    const table = { cid: null, reps: {} };
    dashContainers(payload).forEach(function eachDash(dash) {
      const groups = [["video", dash.video], ["audio", dash.audio]];
      if (dash.dolby && Array.isArray(dash.dolby.audio)) {
        groups.push(["audio", dash.dolby.audio]);
      }
      if (dash.flac && dash.flac.audio) {
        groups.push(["audio", [dash.flac.audio]]);
      }
      groups.forEach(function eachGroup(group) {
        const kind = group[0];
        (Array.isArray(group[1]) ? group[1] : []).forEach(function eachRep(entry) {
          if (!entry || typeof entry !== "object") {
            return;
          }
          const base = entry.baseUrl || entry.base_url;
          const backups = entry.backupUrl || entry.backup_url || [];
          const urls = [base].concat(Array.isArray(backups) ? backups : []).filter(function (u) {
            return typeof u === "string";
          });
          const key = urls.map(fileKey).filter(Boolean)[0];
          if (!key) {
            return;
          }
          const rep = table.reps[key] || {
            key,
            id: entry.id,
            kind,
            bandwidth: Number(entry.bandwidth) || 0,
            codecs: entry.codecs || "",
            urls: {},
            issued: []
          };
          urls.forEach(function eachUrl(u) {
            const host = hostOf(u);
            if (!host || fileKey(u) !== key || (isUsable && !isUsable(u))) {
              return;
            }
            if (!rep.urls[host]) {
              rep.urls[host] = u;
              rep.issued.push(host);
            }
          });
          table.reps[key] = rep;
          table.cid = table.cid || cidOf(key);
        });
      });
    });
    return Object.keys(table.reps).length ? table : null;
  }

  function isAkamai(host) {
    return /\.akamaized\.net$/i.test(host || "");
  }

  // A UPOS mirror accepts any other UPOS host's signed path; Akamai accepts only
  // the URL issued for it.
  function isUposHost(host) {
    return /^upos-[a-z0-9-]+\.bilivideo\.com$/i.test(host || "");
  }

  // The URL of a representation's bytes on `host`: its own issued URL if it has
  // one, else a host swap of an issued UPOS URL. null when neither exists.
  function urlFor(rep, host) {
    if (!rep || !host) {
      return null;
    }
    if (rep.urls[host]) {
      return rep.urls[host];
    }
    if (!isUposHost(host)) {
      return null;
    }
    const source = rep.issued.filter(isUposHost).map(function (h) { return rep.urls[h]; })[0];
    if (!source) {
      return null;
    }
    try {
      const next = new URL(source);
      next.host = host;
      return next.toString();
    } catch (_) {
      return null;
    }
  }

  // Every host a representation can be fetched from: what Bilibili issued,
  // then the pool mirrors a swap can reach.
  function candidatesFor(rep, pool) {
    if (!rep) {
      return [];
    }
    const out = rep.issued.slice();
    (pool || []).forEach(function (h) {
      const host = String(h || "").toLowerCase();
      if (host && out.indexOf(host) === -1 && urlFor(rep, host)) {
        out.push(host);
      }
    });
    return out;
  }

  // ---- goodput --------------------------------------------------------------

  function createEwma(halfLifeS) {
    const alpha = Math.exp(Math.log(0.5) / halfLifeS);
    let estimate = 0;
    let totalWeight = 0;
    return {
      sample: function (weight, value) {
        const adjAlpha = Math.pow(alpha, weight);
        estimate = value * (1 - adjAlpha) + adjAlpha * estimate;
        totalWeight += weight;
      },
      get: function () {
        const zeroFactor = 1 - Math.pow(alpha, totalWeight);
        return zeroFactor > 0 ? estimate / zeroFactor : 0;
      }
    };
  }

  // Bits per second the player got from one host, from whole requests: bytes
  // over the time from send to the last byte, first-byte wait included, since
  // the player pays for that on every fragment.
  function createEstimator() {
    const fast = createEwma(EWMA_FAST_HALF_LIFE_S);
    const slow = createEwma(EWMA_SLOW_HALF_LIFE_S);
    let bytes = 0;
    let ms = 0;
    return {
      sample: function (durationMs, numBytes) {
        if (!(durationMs > 0) || !(numBytes >= MIN_SAMPLE_BYTES)) {
          return false;
        }
        const bps = 8000 * numBytes / durationMs;
        fast.sample(durationMs / 1000, bps);
        slow.sample(durationMs / 1000, bps);
        bytes += numBytes;
        ms += durationMs;
        return true;
      },
      estimate: function () {
        return bytes >= MIN_TOTAL_BYTES ? Math.min(fast.get(), slow.get()) : null;
      },
      bytes: function () { return bytes; },
      ms: function () { return ms; }
    };
  }

  // Rate over the recent part of an in-flight transfer, from progress samples
  // [[timeMs, loadedBytes], ...]. Falls back to the whole transfer when the
  // window holds a single sample.
  function recentRate(samples, now, windowMs) {
    if (!samples || !samples.length) {
      return 0;
    }
    const last = samples[samples.length - 1];
    let first = samples[0];
    for (let i = samples.length - 1; i >= 0; i -= 1) {
      if (now - samples[i][0] <= windowMs) {
        first = samples[i];
      } else {
        break;
      }
    }
    if (first === last) {
      first = samples[0];
    }
    const dt = last[0] - first[0];
    return dt > 0 ? 8000 * (last[1] - first[1]) / dt : 0;
  }

  // ---- when to act ----------------------------------------------------------

  // A fragment request in flight, judged against the buffer it has to beat.
  //   req: { total, loaded, startedAt, firstByteAt, rateBps }
  function stuckVerdict(req, now, requiredBps, bufferAheadS) {
    if (!req || !(req.total >= STUCK_MIN_FRAGMENT_BYTES) || !(requiredBps > 0)) {
      return null;
    }
    const bufferMs = Math.max(0, bufferAheadS || 0) * 1000;
    if (!req.firstByteAt) {
      const waited = now - req.startedAt;
      if (waited >= STUCK_NO_FIRST_BYTE_MS && bufferAheadS < STUCK_URGENT_BUFFER_S) {
        return { reason: "no-first-byte", waitedMs: waited };
      }
      return null;
    }
    const transferMs = now - req.firstByteAt;
    if (transferMs < STUCK_MIN_TRANSFER_MS && req.loaded < STUCK_MIN_FRAGMENT_BYTES) {
      return null;
    }
    const rate = req.rateBps > 0 ? req.rateBps : (transferMs > 0 ? 8000 * req.loaded / transferMs : 0);
    const remainingMs = rate > 0 ? (req.total - req.loaded) * 8000 / rate : Infinity;
    if (rate < STUCK_RATE_FACTOR * requiredBps && remainingMs > STUCK_MIN_REMAINING_MS &&
        remainingMs > bufferMs - STUCK_MARGIN_MS) {
      return { reason: "slow-fragment", rateBps: rate, remainingMs };
    }
    return null;
  }

  // What, if anything, should start a race now.
  //   input: { now, requiredBps, bufferAheadS, inflight: [req], estimateBps,
  //            measuredBytes, measuredMs, recentErrors }
  function evaluate(input) {
    const i = input || {};
    if (!(i.requiredBps > 0)) {
      return null;
    }
    if (i.recentErrors >= ERROR_LIMIT) {
      return { trigger: "errors" };
    }
    const inflight = i.inflight || [];
    for (let k = 0; k < inflight.length; k += 1) {
      if (stuckVerdict(inflight[k], i.now, i.requiredBps, i.bufferAheadS)) {
        return { trigger: "stuck", req: inflight[k] };
      }
    }
    const enough = i.measuredBytes >= SHORTFALL_MIN_BYTES || i.measuredMs >= SHORTFALL_MIN_MS;
    if (enough && i.estimateBps != null && i.estimateBps < SHORTFALL_RATE_FACTOR * i.requiredBps &&
        i.bufferAheadS < SHORTFALL_BUFFER_S) {
      return { trigger: "shortfall" };
    }
    return null;
  }

  // ---- choosing -------------------------------------------------------------

  function historyScore(history, host) {
    const rec = history && history.hosts && history.hosts[host];
    return rec && rec.n > 0 ? rec.mbps : null;
  }

  function recentlyFailed(history, host, now) {
    const rec = history && history.hosts && history.hosts[host];
    return !!(rec && rec.lastFailAt && now - rec.lastFailAt < RECENT_FAILURE_MS);
  }

  // When a host's rest ends, or 0. Worked out from the failure on record
  // rather than stored, so a change to the rests above also applies to hosts
  // set aside before it.
  function setAsideUntil(history, host) {
    const rec = history && history.hosts && history.hosts[host];
    const base = rec && rec.streak > 0 && SET_ASIDE_MS[rec.lastKind];
    if (!base || !(rec.lastFailAt >= 0)) {
      return 0;
    }
    return rec.lastFailAt + Math.min(SET_ASIDE_MAX_MS, base * Math.pow(2, rec.streak - 1));
  }

  function isSetAside(history, host, now) {
    return setAsideUntil(history, host) > now;
  }

  // Two hosts to race against the current one. The other issued host comes
  // first until it has been measured this session: it is the player's own
  // alternative and sometimes the best. The rest go by history, with unknown
  // hosts scored as ordinary so they still get tried, and one pick in five
  // drawn at random so history keeps learning.
  //
  // Ties, which is every host before any history exists, go first to the
  // hosts Bilibili issued, then to mainland mirrors. Bilibili assigns its
  // overseas edges per region, so the ones it issued carry that region's
  // traffic, while the overseas mirrors it did not issue see little of it and
  // are cold; a mainland mirror sits next to origin and holds every file.
  //
  // Hosts set aside for the region (isSetAside) are left out, except the ones
  // Bilibili issued for this video: those are the player's own URLs.
  //   input: { candidates, current, issued, measured, failed, lost, history,
  //            now, random }
  function pickChallengers(input) {
    const i = input || {};
    const now = i.now || 0;
    const rand = typeof i.random === "function" ? i.random : Math.random;
    const failed = i.failed || {};
    const lost = i.lost || {};
    const measured = i.measured || {};
    const issued = i.issued || [];
    const usable = function (h) {
      return h && h !== i.current && !(failed[h] >= ERROR_LIMIT) &&
        !(issued.indexOf(h) === -1 && isSetAside(i.history, h, now));
    };
    const resting = function (h) { return !!(lost[h] && now - lost[h] < LOST_RACE_REST_MS); };
    const pool = (i.candidates || []).filter(function (h) { return usable(h) && !resting(h); });
    // A host resting after a lost race is a second choice, not out of the
    // running: when nobody else is left, racing it again beats not racing.
    // In an Auckland session the video hung on a failing Akamai for a minute
    // with races that had no contenders, while the one mainland mirror that
    // could carry it (39 Mbps, once reached) sat out its rest.
    const benched = (i.candidates || []).filter(function (h) { return usable(h) && resting(h); });
    if (!pool.length && !benched.length) {
      return [];
    }
    const failedLately = function (h) { return recentlyFailed(i.history, h, now) ? 1 : 0; };
    // An unknown host counts as the lower median of the measured ones, so it
    // never outranks a host already measured as good.
    const known = pool.filter(function (h) { return !failedLately(h); })
      .map(function (h) { return historyScore(i.history, h); })
      .filter(function (s) { return s != null; }).sort(function (a, b) { return a - b; });
    const typical = known.length ? known[Math.floor((known.length - 1) / 2)] : UNKNOWN_HOST_MBPS;
    const score = function (h) {
      const s = historyScore(i.history, h);
      return s == null ? typical : s;
    };
    const notIssued = function (h) { return issued.indexOf(h) === -1 ? 1 : 0; };
    const overseas = function (h) { return describeHost(h).region === "overseas" ? 1 : 0; };
    // Hosts that failed within the hour go last, whatever they scored before.
    const ordered = pool.slice().sort(function (a, b) {
      return (failedLately(a) - failedLately(b)) || (score(b) - score(a)) ||
        (notIssued(a) - notIssued(b)) || (overseas(a) - overseas(b));
    });
    const picks = [];
    issued.forEach(function (h) {
      if (picks.length < 1 && pool.indexOf(h) !== -1 && !measured[h]) {
        picks.push(h);
      }
    });
    ordered.forEach(function (h) {
      if (picks.length < 2 && picks.indexOf(h) === -1) {
        picks.push(h);
      }
    });
    if (picks.length === 2 && rand() < EXPLORE_RATE) {
      const rest = pool.filter(function (h) { return picks.indexOf(h) === -1; });
      if (rest.length) {
        picks[1] = rest[Math.floor(rand() * rest.length) % rest.length];
      }
    }
    benched.slice().sort(function (a, b) {
      return (score(b) - score(a)) || (lost[a] - lost[b]);
    }).forEach(function (h) {
      if (picks.length < 2 && picks.indexOf(h) === -1) {
        picks.push(h);
      }
    });
    return picks;
  }

  // results: [{ host, ok, ms, bytes }]. The winner is the fastest complete
  // result; it replaces the current host only if it beat the time the current
  // host needs for the same bytes by SWITCH_GAIN.
  function raceVerdict(results, currentRateBps, raceBytes) {
    const done = (results || []).filter(function (r) { return r && r.ok && r.ms > 0; })
      .sort(function (a, b) { return a.ms - b.ms; });
    const bytes = raceBytes || RACE_BYTES;
    const currentMs = currentRateBps > 0 ? bytes * 8000 / currentRateBps : Infinity;
    if (!done.length) {
      return { winner: null, runnerUp: null, switchTo: null };
    }
    const winner = done[0];
    const better = winner.ms * SWITCH_GAIN <= currentMs;
    return {
      winner: winner.host,
      runnerUp: done[1] ? done[1].host : null,
      switchTo: better ? winner.host : null
    };
  }

  // A race for a stuck fragment answers two questions. The fragment goes to
  // the winner if the winner beats the stuck request. The video goes to the
  // winner only if it also beats what the current host has been delivering:
  // one request that hangs on a host that keeps up is a bad connection, not a
  // bad host (about one connection in ten to a mainland mirror takes 3 to 6 s
  // to set up). A host that already failed or hung within the error window
  // gets no credit for its past rate.
  //   returns raceVerdict's fields for the video, plus hostRateBps, the rate
  //   the video decision used, and retryOn: the host that takes just the stuck
  //   fragment while the video stays.
  function stuckRaceVerdict(results, stuckRateBps, sustainedBps, recentErrors, raceBytes) {
    const fragment = raceVerdict(results, stuckRateBps, raceBytes);
    const hostRateBps = recentErrors > 0 ? (stuckRateBps || 0) : Math.max(stuckRateBps || 0, sustainedBps || 0);
    const video = raceVerdict(results, hostRateBps, raceBytes);
    video.hostRateBps = hostRateBps;
    video.retryOn = !video.switchTo && fragment.switchTo ? fragment.switchTo : null;
    return video;
  }

  // Time before the next race: after a switch it doubles with each one; after
  // a race that changed nothing it doubles too, up to two minutes.
  function nextCooldown(kind, switches, previousMs) {
    if (kind === "switch") {
      return SWITCH_BACKOFF_MS * Math.pow(2, Math.max(0, switches - 1));
    }
    return Math.min(MAX_COOLDOWN_MS, previousMs ? previousMs * 2 : NO_SWITCH_COOLDOWN_MS);
  }

  // ---- history --------------------------------------------------------------

  function recordSample(history, host, mbps, now) {
    const h = history && typeof history === "object" ? history : {};
    h.hosts = h.hosts || {};
    const rec = h.hosts[host] || { mbps: 0, n: 0, at: now };
    const age = Math.max(0, now - (rec.at || now));
    const nEff = rec.n * Math.pow(0.5, age / HISTORY_HALF_LIFE_MS);
    rec.mbps = (rec.mbps * nEff + mbps) / (nEff + 1);
    rec.n = nEff + 1;
    rec.at = now;
    h.hosts[host] = rec;
    return h;
  }

  // What each host did in the sessions it played in, per region, with the
  // same three-day half-life as race samples:
  //   mbps, n    what it carried: a session's video bytes from it over the
  //              time its fragments took, first byte included, for sessions
  //              in which it carried at least a few MB. Races fetch 768 KB on
  //              a fresh connection, which mostly measures the round trip:
  //              from Auckland, mirrorali raced at about 8 Mbps and then
  //              carried a 4K video at 50.
  //   sessions   the sessions it played in
  //   left       of those, the ones in which the video was on it and ended
  //              on another host
  //   outcome: { mbps (or null), left }
  function recordCarried(history, host, outcome, now) {
    const h = history && typeof history === "object" ? history : {};
    h.hosts = h.hosts || {};
    const rec = h.hosts[host] || { mbps: 0, n: 0, at: now };
    const prev = rec.carried || {};
    const decay = Math.pow(0.5, Math.max(0, now - (prev.at || now)) / HISTORY_HALF_LIFE_MS);
    const n = (prev.n || 0) * decay;
    const rated = outcome.mbps > 0;
    rec.carried = {
      mbps: rated ? ((prev.mbps || 0) * n + outcome.mbps) / (n + 1) : prev.mbps || 0,
      n: rated ? n + 1 : n,
      // Records from before sessions were counted have no left count either.
      sessions: (prev.sessions || 0) * decay + 1,
      left: (prev.left || 0) * decay + (outcome.left ? 1 : 0),
      at: now
    };
    h.hosts[host] = rec;
    return h;
  }

  // The record above with its counts decayed to now, or null.
  function carriedRate(history, host, now) {
    const c = history && history.hosts && history.hosts[host] && history.hosts[host].carried;
    if (!c) {
      return null;
    }
    const decay = Math.pow(0.5, Math.max(0, (now || c.at) - c.at) / HISTORY_HALF_LIFE_MS);
    return {
      mbps: c.n > 0 ? c.mbps : null,
      n: (c.n || 0) * decay,
      sessions: (c.sessions || 0) * decay,
      left: (c.left || 0) * decay
    };
  }

  function leftOften(c) {
    return !!c && c.sessions >= START_MIN_SESSIONS && c.left / c.sessions >= START_LEFT_SHARE;
  }

  // A session starts on the host the player was sent to, Bilibili's choice
  // for the region, and the first-fragment check moves it if it is slow.
  // From some regions that host can't carry the video, session after
  // session: from Auckland, mirrorcosov was moved off for being slow in
  // every session in the field reports, after 3 to 24 s and often a stall.
  // So when the video ended elsewhere in at least half of the player's
  // host's recent sessions (two at least), the session starts on the other host
  // Bilibili issued for it, if that one has carried at least 1.2 times what
  // this video needs and isn't left that often itself.
  //
  // Only issued hosts: their URLs are Bilibili's own, so the first request
  // can't be refused for a borrowed signature, and pool mirrors still come
  // in through races. Being moved off is the signal rather than an average
  // rate, because mirrorcosov is uneven: it was left at 19 Mbps for a video
  // needing 17.5, then at 3.8 for one needing 9.8. The first-fragment check
  // applies to the host chosen as to any other. Once the player's host stops
  // getting sessions its record fades, and within a few days it gets one
  // again.
  //   input: { assigned, issued, requiredBps, history, now }
  //   returns { host, toMbps, leftShare } or null
  function pickStart(input) {
    const i = input || {};
    const need = (i.requiredBps || 0) / 1e6;
    const from = carriedRate(i.history, i.assigned, i.now);
    if (!(need > 0) || !leftOften(from)) {
      return null;
    }
    let best = null;
    (i.issued || []).forEach(function (h) {
      const c = carriedRate(i.history, h, i.now);
      if (h === i.assigned || isSetAside(i.history, h, i.now) || !c || c.n < START_MIN_RATED || leftOften(c)) {
        return;
      }
      if (c.mbps >= SHORTFALL_RATE_FACTOR * need && (!best || c.mbps > best.toMbps)) {
        best = { host: h, toMbps: c.mbps, leftShare: from.left / from.sessions };
      }
    });
    return best;
  }

  // The hosts still sitting out, as { host: failures }, from a session's
  // { host: { count, at } }. See FAILED_REST_MS.
  function failedNow(failed, now) {
    const out = {};
    Object.keys(failed || {}).forEach(function (h) {
      const f = failed[h];
      if (f && f.count >= ERROR_LIMIT &&
          now - f.at < Math.min(FAILED_REST_MAX_MS, FAILED_REST_MS * Math.pow(2, f.count - ERROR_LIMIT))) {
        out[h] = f.count;
      }
    });
    return out;
  }

  function recordFailure(history, host, now) {
    const h = history && typeof history === "object" ? history : {};
    h.hosts = h.hosts || {};
    const rec = h.hosts[host] || { mbps: 0, n: 0, at: now };
    rec.lastFailAt = now;
    h.hosts[host] = rec;
    return h;
  }

  // What one fetch of a fragment range says about a host:
  //   "ok"           it delivered what was asked
  //   "slow"         it delivered something (DELIVERED_BYTES or more), not all
  //   "refused"      HTTP 4xx: it won't serve this signature from here
  //   "unreachable"  the request failed before any response (DNS, TCP, TLS)
  //   "timeout"      anything else that delivered next to nothing
  //   null           cut short on purpose; nothing learned
  //   r: { ok, status, bytes, timedOut, cut }
  function fetchOutcome(r) {
    if (!r) {
      return null;
    }
    if (r.ok) {
      return "ok";
    }
    if (r.bytes >= DELIVERED_BYTES) {
      return "slow";
    }
    if (r.cut) {
      return null;
    }
    if (r.status >= 400 && r.status < 500) {
      return "refused";
    }
    if (!r.status && !r.timedOut && !r.bytes) {
      return "unreachable";
    }
    return "timeout";
  }

  // Keep a fetch outcome in the region's history: a delivery clears a host's
  // failure streak, an outright failure sets it aside (see SET_ASIDE_MS).
  function recordOutcome(history, host, outcome, now) {
    const h = history && typeof history === "object" ? history : {};
    h.hosts = h.hosts || {};
    const rec = h.hosts[host] || { mbps: 0, n: 0, at: now };
    // skipUntil was stored by the first build of this; the rest is now
    // worked out from the failure on record.
    delete rec.skipUntil;
    if (outcome === "ok" || outcome === "slow") {
      delete rec.streak;
      delete rec.lastKind;
    } else if (SET_ASIDE_MS[outcome]) {
      rec.streak = (rec.streak || 0) + 1;
      rec.lastFailAt = now;
      rec.lastKind = outcome;
    }
    h.hosts[host] = rec;
    return h;
  }

  // The pool mirrors worth a reachability check for this representation:
  // the ones a host swap can reach, minus what Bilibili issued (the player
  // uses those already) and what is set aside for the region.
  function surveyTargets(rep, pool, history, now) {
    if (!rep) {
      return [];
    }
    return candidatesFor(rep, pool).filter(function (h) {
      return rep.issued.indexOf(h) === -1 && !isSetAside(history, h, now);
    });
  }

  // ---- labels ---------------------------------------------------------------

  const VENDORS = { cos: "tencent", ali: "alibaba", hw: "huawei", tx: "tencent", akam: "akamai" };

  // What a host is, for the panel: which side of the Pacific and whose cloud.
  function describeHost(host) {
    const h = String(host || "").toLowerCase();
    if (isAkamai(h)) {
      return { region: "overseas", vendor: "akamai", id: "akamai" };
    }
    let m = /^upos-[a-z]+-mirror([a-z0-9]+?)(ov)?\.bilivideo\.com$/.exec(h);
    if (m) {
      return { region: m[2] ? "overseas" : "mainland", vendor: VENDORS[m[1]] || null, id: m[1] + (m[2] || "") };
    }
    m = /^upos-tf-all-([a-z]+)\.bilivideo\.com$/.exec(h);
    if (m) {
      return { region: "mainland", vendor: VENDORS[m[1]] || null, id: "tf-" + m[1] };
    }
    return { region: null, vendor: null, id: h.split(".")[0] || h };
  }

  return {
    RACE_BYTES,
    RACE_TIMEOUT_MS,
    MAX_SWITCHES,
    ERROR_WINDOW_MS,
    SHORTFALL_RATE_FACTOR,
    SWITCH_GAIN,
    AUDIO_ID_RE,
    fileKey,
    cidOf,
    repIdOf,
    parseRange,
    dashContainers,
    buildTable,
    urlFor,
    candidatesFor,
    createEstimator,
    recentRate,
    stuckVerdict,
    evaluate,
    pickChallengers,
    pickStart,
    failedNow,
    raceVerdict,
    stuckRaceVerdict,
    nextCooldown,
    historyScore,
    recentlyFailed,
    isSetAside,
    setAsideUntil,
    recordSample,
    recordCarried,
    carriedRate,
    recordFailure,
    fetchOutcome,
    recordOutcome,
    surveyTargets,
    SET_ASIDE_MS,
    SET_ASIDE_MAX_MS,
    describeHost
  };
});
