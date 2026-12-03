const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// End-to-end behavior of the VOD routing engine inside the page script, with
// a fake clock, an XHR that behaves like the player's XHRLoader (handlers as
// properties, a retry on the next URL when it times out), a fetch for races,
// and a <video> with a buffer. docs/vod-routing.md describes the rules.

const COSOV = "upos-sz-mirrorcosov.bilivideo.com";
const AKAM = "upos-hz-mirrorakam.akamaized.net";
const ALI = "upos-sz-mirrorali.bilivideo.com";
const HW = "upos-sz-mirrorhw.bilivideo.com";
const FILE = "/upgcxcode/05/16/42231991605/42231991605-1-30102.m4s";
const AUDIO = "/upgcxcode/05/16/42231991605/42231991605-1-30280.m4s";
const cosovUrl = (p) => "https://" + COSOV + p + "?os=cosovbv&upsig=aa&mid=12345&buvid=DEV";
const akamUrl = (p) => "https://" + AKAM + p + "?os=akam&hdnts=bb&mid=12345";
const MB = 1000000;

function playurl() {
  return {
    code: 0,
    data: {
      quality: 112,
      dash: {
        video: [{ id: 112, bandwidth: 3750000, codecs: "hvc1.1.6.L150.90", baseUrl: cosovUrl(FILE), backupUrl: [akamUrl(FILE)] }],
        audio: [{ id: 30280, bandwidth: 320000, codecs: "mp4a.40.2", baseUrl: cosovUrl(AUDIO), backupUrl: [akamUrl(AUDIO)] }]
      }
    }
  };
}

function loadEngine(opts) {
  const o = opts || {};
  const src = ["../src/core/rewrite.js", "../src/core/routing.js", "../src/page/bili-accelerator.page.js"]
    .map((f) => fs.readFileSync(path.join(__dirname, f), "utf8")).join("\n");
  let now = 1000;
  let seq = 1;
  const timers = [];
  const setTimeoutF = (cb, ms) => { const id = seq++; timers.push({ id, cb, at: now + (ms || 0), every: 0 }); return id; };
  const setIntervalF = (cb, ms) => { const id = seq++; timers.push({ id, cb, at: now + ms, every: ms }); return id; };
  const clearF = (id) => { const i = timers.findIndex((t) => t.id === id); if (i !== -1) timers.splice(i, 1); };

  const xhrs = [];
  class FakeXHR {
    constructor() {
      this.readyState = 0;
      this.status = 0;
      this.listeners = {};
      this.headers = {};
      this.timeout = 0;
      xhrs.push(this);
    }
    open(method, url) { this.method = method; this.url = String(url); this.readyState = 1; }
    setRequestHeader(k, v) { this.headers[String(k).toLowerCase()] = v; }
    send() { this.sentAt = now; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    removeEventListener(type, fn) {
      const list = this.listeners[type] || [];
      const i = list.indexOf(fn);
      if (i !== -1) list.splice(i, 1);
    }
    dispatchEvent(ev) {
      (this.listeners[ev.type] || []).slice().forEach((fn) => fn.call(this, ev));
      const handler = this["on" + ev.type];
      if (typeof handler === "function") handler.call(this, ev);
      return true;
    }
    getResponseHeader() { return "video/mp4"; }
    emit(type, loaded) {
      const ev = { type, loaded: loaded || 0 };
      (this.listeners[type] || []).slice().forEach((fn) => fn.call(this, ev));
      const handler = this["on" + type];
      if (typeof handler === "function") handler.call(this, ev);
    }
    progress(loaded) { this.readyState = 3; this.emit("progress", loaded); }
    finish(status, loaded) { this.readyState = 4; this.status = status; this.emit("load", loaded); this.emit("loadend", loaded); }
    fail() { this.readyState = 4; this.status = 0; this.emit("error", 0); this.emit("loadend", 0); }
    abort() {
      this.nativeAborts = (this.nativeAborts || 0) + 1;
      this.readyState = 4;
      this.status = 0;
      this.emit("abort", 0);
      this.emit("loadend", 0);
      this.readyState = 0;
    }
  }

  const fetches = [];
  const race = o.race || {};
  // race[host] is a spec, or a function of the call returning one:
  //   ms        when the response arrives
  //   status    its status (the body is the range for 206, 200 bytes otherwise)
  //   fail      reject with no response at all
  //   chunks    deliver the body in this many reads...
  //   chunkMs   ...each this long after the last
  //   breakAfter  the body read fails once this many bytes are delivered
  // Byte i of the file is (i % 251), so a reassembled response can be checked.
  function fakeFetch(url, init) {
    const host = new URL(url).host;
    const range = /bytes=(\d+)-(\d+)/.exec((init && init.headers && init.headers.Range) || "");
    const first = range ? Number(range[1]) : 0;
    const bytes = range ? Number(range[2]) - first + 1 : 0;
    const call = { url, host, init, aborted: false, range: range ? range[1] + "-" + range[2] : null };
    fetches.push(call);
    const entry = race[host];
    const spec = (typeof entry === "function" ? entry(call) : entry) || { ms: 3500, status: 206 };
    return new Promise((resolve, reject) => {
      const id = setTimeoutF(() => {
        if (spec.fail) {
          // DNS, TCP or TLS failure: fetch rejects with no response at all.
          reject(new TypeError("Failed to fetch"));
          return;
        }
        const size = spec.status === 206 ? bytes : 200;
        const per = Math.ceil(size / (spec.chunks || 1));
        let sent = 0;
        resolve({
          status: spec.status,
          statusText: "",
          url,
          headers: {
            get: (name) => {
              const key = String(name).toLowerCase();
              return key === "content-type" ? "video/mp4" : key === "content-length" ? String(size) : null;
            },
            forEach: (fn) => { fn("video/mp4", "content-type"); fn(String(size), "content-length"); }
          },
          body: {
            getReader: () => ({
              read: () => {
                if (spec.breakAfter != null && sent >= spec.breakAfter) {
                  return Promise.reject(new TypeError("network error"));
                }
                if (sent >= size) {
                  return Promise.resolve({ done: true });
                }
                const limit = spec.breakAfter != null ? spec.breakAfter - sent : Infinity;
                const n = Math.min(per, size - sent, limit);
                const value = new Uint8Array(n);
                for (let i = 0; i < n; i += 1) value[i] = (first + sent + i) % 251;
                sent += n;
                const out = { done: false, value };
                return spec.chunkMs ? new Promise((r) => setTimeoutF(() => r(out), spec.chunkMs)) : Promise.resolve(out);
              },
              cancel() {}
            })
          }
        });
      }, spec.ms);
      if (init && init.signal) {
        init.signal.addEventListener("abort", () => { call.aborted = true; clearF(id); reject(new Error("aborted")); });
      }
    });
  }

  const videoListeners = {};
  const video = {
    paused: false,
    ended: false,
    readyState: 1,
    currentTime: 0,
    ahead: 0,
    get buffered() {
      const v = this;
      return { length: v.ahead > 0 ? 1 : 0, start: () => v.currentTime, end: () => v.currentTime + v.ahead };
    },
    addEventListener(type, fn) { videoListeners[type] = fn; },
    dispatch(type) { if (videoListeners[type]) videoListeners[type](); }
  };
  const docListeners = {};
  const store = new Map(Object.entries(o.storage || {}));
  const localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); },
    key: (i) => Array.from(store.keys())[i] || null,
    get length() { return store.size; }
  };
  const pathName = o.path || "/video/BV1jNat6xESz/";
  const document = {
    readyState: "complete",
    hidden: false,
    documentElement: null,
    head: null,
    addEventListener(type, fn) { docListeners[type] = fn; },
    dispatch(type) { if (docListeners[type]) docListeners[type](); },
    getElementById: () => null,
    querySelector: (sel) => (sel === "video" ? video : null),
    createElement: () => ({})
  };
  class FakeEvent {
    constructor(type, init) { this.type = type; Object.assign(this, init || {}); }
  }
  // Exploration draws a random challenger one time in five; keep tests exact.
  const math = Object.create(Math);
  math.random = () => 0.99;
  const sandbox = {
    JSON: { parse: JSON.parse, stringify: JSON.stringify },
    URL, Date, WeakSet, Map, Headers, Response, Request, Promise, Intl, Uint8Array, AbortController,
    Event: FakeEvent, ProgressEvent: FakeEvent,
    Math: math,
    performance: { now: () => now },
    XMLHttpRequest: FakeXHR,
    fetch: fakeFetch,
    navigator: { language: "en-US", clipboard: { writeText() {} } },
    console: { info() {}, warn() {}, error() {} },
    localStorage,
    location: { href: "https://www.bilibili.com" + pathName, pathname: pathName, hostname: "www.bilibili.com", reload() {} },
    document,
    setTimeout: setTimeoutF,
    clearTimeout: clearF,
    setInterval: setIntervalF,
    clearInterval: clearF
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  sandbox.addEventListener = () => {};
  vm.runInNewContext(src, sandbox);
  // Parallel download takes over the player's request; the engine tests drive
  // that request by hand, so it is off unless a test asks for it.
  const initial = Object.assign(o.parallel ? {} : { parallelFetch: false }, o.config || {});
  if (Object.keys(initial).length) {
    const saved = store.has("biliAccelerator.config.v2");
    sandbox.BiliAccelerator.setConfig(initial);
    // Tests check what the page itself saves; this one was the harness.
    if (!o.config && !saved) {
      store.delete("biliAccelerator.config.v2");
    }
  }

  async function flush() {
    for (let i = 0; i < 8; i += 1) {
      await new Promise((r) => setImmediate(r));
    }
  }
  async function advance(ms) {
    const until = now + ms;
    for (;;) {
      timers.sort((a, b) => a.at - b.at);
      const t = timers[0];
      if (!t || t.at > until) break;
      now = t.at;
      if (t.every) {
        t.at += t.every;
      } else {
        timers.shift();
      }
      t.cb();
      await flush();
    }
    now = until;
    await flush();
  }

  // What the player's XHRLoader does for one fragment.
  function playerRequest(url, range, onTimeout) {
    const x = new sandbox.XMLHttpRequest();
    x.open("GET", url, true);
    x.responseType = "arraybuffer";
    x.setRequestHeader("Range", "bytes=" + range);
    x.withCredentials = false;
    x.onload = () => { x.loadCalls = (x.loadCalls || 0) + 1; };
    x.onloadend = () => { x.endCalls = (x.endCalls || 0) + 1; };
    x.onerror = () => {};
    x.timeout = 10000;
    x.ontimeout = () => { x.timeoutCalls = (x.timeoutCalls || 0) + 1; if (onTimeout) onTimeout(x); };
    x.onprogress = () => {};
    x.onabort = () => { x.abortHandlerCalls = (x.abortHandlerCalls || 0) + 1; };
    x.send();
    return x;
  }

  return {
    sandbox, api: sandbox.BiliAccelerator, xhrs, fetches, video, document, store, advance, playerRequest,
    parse: (payload) => sandbox.JSON.parse(JSON.stringify(payload))
  };
}

const hostOf = (u) => new URL(u).host;

// A fragment that answers in 100 ms and then trickles at ~1.1 Mbps, with an
// empty buffer: the cold-edge case from the field report.
async function slowStart(env, onTimeout) {
  const x = env.playerRequest(cosovUrl(FILE), "5000000-6499999", onTimeout);
  await env.advance(100);
  x.progress(10000);
  await env.advance(600);
  x.progress(95000);
  await env.advance(300);   // the 2000 ms tick sees it stuck and starts the race
  return x;
}

test("a video starts on Bilibili's assigned host, and nothing changes while it keeps up", async () => {
  const env = loadEngine();
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), "5000000-6499999");
  assert.equal(hostOf(x.url), COSOV, "the first request goes where the player sent it");
  await env.advance(40);
  x.progress(300000);
  await env.advance(100);
  x.finish(206, 1500000);
  env.video.ahead = 20;
  await env.advance(3000);
  assert.equal(env.fetches.length, 0, "no race");
  const diag = env.api.getDiagnostics();
  assert.equal(diag.session.assignedHost, COSOV);
  assert.equal(diag.session.activeHost, null);
  assert.equal(diag.status, "smooth");
  assert.ok(diag.session.hosts[COSOV].mbps > 50);
});

test("a slow first fragment races the same bytes, and the winner takes the rest of the video", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  let retry = null;
  const x = await slowStart(env, () => {
    // The loader's timeout path: next URL in its list, same range.
    retry = env.playerRequest(akamUrl(FILE), "5000000-6499999");
  });

  assert.deepEqual(env.fetches.map((f) => f.host), [AKAM, ALI],
    "the player's own alternative, then a mainland mirror since nothing is known yet");
  env.fetches.forEach((f) => {
    assert.equal(f.init.headers.Range, "bytes=5000000-5786431", "the first 768 KB of the stuck fragment");
    assert.equal(f.init.credentials, "omit");
  });
  assert.equal(env.api.getDiagnostics().status, "testing");

  await env.advance(1000);
  const diag = env.api.getDiagnostics();
  assert.equal(diag.session.activeHost, ALI);
  assert.equal(diag.counters.switches, 1);

  // The stuck request ended through the player's own timeout path.
  assert.equal(x.nativeAborts, 1);
  assert.equal(x.timeoutCalls, 1);
  assert.equal(x.endCalls, 1);
  assert.equal(x.abortHandlerCalls, undefined, "the player never saw an abort");
  assert.ok(retry, "the player retried the range");
  assert.equal(hostOf(retry.url), ALI, "and the retry went to the winner");
  assert.ok(retry.url.includes("os=cosovbv"), "through a swap of the UPOS-signed URL");
  assert.equal(diag.synthetic.used, 1);

  const audio = env.playerRequest(akamUrl(AUDIO), "0-40000");
  assert.equal(hostOf(audio.url), ALI, "audio follows the video");
});

// Three fragments at 40 Mbps from the assigned host, then a nearly empty
// buffer and a fragment that gets no first byte.
async function hangAfterKeepingUp(env, range, onTimeout) {
  let start = 0;
  for (let i = 0; i < 3; i += 1) {
    const x = env.playerRequest(cosovUrl(FILE), start + "-" + (start + 1499999));
    await env.advance(300);
    x.finish(206, 1500000);
    start += 1500000;
  }
  env.video.ahead = 1;
  const x = env.playerRequest(cosovUrl(FILE), range, onTimeout);
  await env.advance(1500);   // no first byte after a second: stuck, and a race starts
  return x;
}

test("one hung fragment on a host that keeps up is retried on the winner, and the video stays", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  let retry = null;
  const x = await hangAfterKeepingUp(env, "4500000-5999999", () => {
    retry = env.playerRequest(akamUrl(FILE), "4500000-5999999");
  });
  assert.deepEqual(env.fetches.map((f) => f.host), [AKAM, ALI]);
  await env.advance(1000);

  let diag = env.api.getDiagnostics();
  assert.equal(diag.counters.switches, 0, "0.9 s for 768 KB is no match for 40 Mbps");
  assert.equal(diag.session.races[0].switchTo, null);
  assert.equal(diag.session.races[0].retryOn, ALI);
  assert.equal(diag.session.races[0].stuckMbps, 0);
  assert.equal(x.timeoutCalls, 1, "the stuck request still ended through the player's timeout path");
  assert.equal(diag.synthetic.used, 1);
  assert.ok(retry, "the player retried the range");
  assert.equal(hostOf(retry.url), ALI, "on the winner, not the next URL in its own list");

  await env.advance(3100);
  const next = env.playerRequest(akamUrl(FILE), "6000000-7499999");
  assert.equal(hostOf(next.url), COSOV, "the player moved on to its backup URL; the video stays on its host");
  assert.ok(next.url.includes("os=cosovbv"), "through the URL Bilibili issued for it");
  diag = env.api.getDiagnostics();
  assert.equal(diag.session.activeHost, COSOV);
  assert.equal(diag.counters.switches, 0);
});

test("a second hang within the error window moves the video", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  await hangAfterKeepingUp(env, "4500000-5999999", () => env.playerRequest(akamUrl(FILE), "4500000-5999999"));
  await env.advance(1000);
  assert.equal(env.api.getDiagnostics().counters.switches, 0);

  await env.advance(3100);
  let retry = null;
  env.playerRequest(akamUrl(FILE), "6000000-7499999", () => {
    retry = env.playerRequest(akamUrl(FILE), "6000000-7499999");
  });
  await env.advance(1500);
  await env.advance(1000);
  const diag = env.api.getDiagnostics();
  assert.equal(diag.counters.switches, 1, "the host hung twice in 30 s");
  assert.equal(diag.session.activeHost, ALI);
  assert.equal(diag.session.switches[0].trigger, "stuck");
  assert.equal(diag.session.switches[0].beforeMbps, 0, "with no credit for its earlier rate");
  assert.equal(hostOf(retry.url), ALI);
});

test("a race that outlasts the player's own timeout never times the request out twice", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 1800, status: 206 }, [AKAM]: { ms: 2500, status: 206 } } });
  env.parse(playurl());
  const x = await hangAfterKeepingUp(env, "4500000-5999999");
  await env.advance(550);
  // The player's no-first-byte deadline passes first: it aborts the request
  // (readyState ends at 0, not 4) and retries on the next URL in its list.
  x.abort();
  const own = env.playerRequest(akamUrl(FILE), "4500000-5999999");
  assert.equal(hostOf(own.url), AKAM);
  await env.advance(2000);

  const diag = env.api.getDiagnostics();
  assert.equal(diag.session.races[0].retryOn, ALI, "the hang the player timed out is not an earlier failure");
  assert.equal(diag.counters.switches, 0);
  assert.equal(x.timeoutCalls, undefined, "no second timeout for a request the player already ended");
  assert.equal(diag.synthetic.used, 0);
  assert.equal(diag.session.activeHost, COSOV, "the video stays on its host");

  const next = env.playerRequest(akamUrl(FILE), "6000000-7499999");
  assert.equal(hostOf(next.url), COSOV);
  await env.advance(50);
  next.fail();
  const retry = env.playerRequest(akamUrl(FILE), "6000000-7499999");
  assert.equal(hostOf(retry.url), ALI, "a failure there retries on the race winner");

  // That was the host's second failure in 30 s, and no long cooldown stands in the way.
  await env.advance(4000);
  const after = env.api.getDiagnostics();
  assert.equal(after.counters.switches, 1);
  assert.equal(after.session.switches[0].trigger, "errors");
  assert.equal(after.session.activeHost, ALI);
});

test("Akamai is reached only through the URL Bilibili issued for it", async () => {
  const env = loadEngine({ race: { [AKAM]: { ms: 500, status: 206 }, [ALI]: { ms: 2500, status: 206 } } });
  env.parse(playurl());
  await slowStart(env);
  await env.advance(1000);
  assert.equal(env.api.getDiagnostics().session.activeHost, AKAM);
  const next = env.playerRequest(cosovUrl(FILE), "6500000-7999999");
  assert.equal(hostOf(next.url), AKAM);
  assert.ok(next.url.includes("hdnts=bb"), "Akamai's own token, not a swapped UPOS signature");
});

test("a race that finds nothing clearly faster changes nothing, and waits longer each time", async () => {
  const env = loadEngine({ race: { [AKAM]: { ms: 1500, status: 206 }, [ALI]: { ms: 1400, status: 206 } } });
  env.parse(playurl());
  env.video.ahead = 10;
  // Three 1.5 MB fragments at ~4.2 Mbps: under 1.2x the 3.75 Mbps stream.
  let start = 1000000;
  for (let i = 0; i < 3; i += 1) {
    const x = env.playerRequest(cosovUrl(FILE), start + "-" + (start + 1499999));
    await env.advance(2860);
    x.finish(206, 1500000);
    start += 1500000;
  }
  await env.advance(500);
  assert.equal(env.fetches.length, 2, "a shortfall race");
  assert.equal(env.fetches[0].init.headers.Range, "bytes=5500000-6286431", "the bytes after the last fragment");
  await env.advance(2000);
  let diag = env.api.getDiagnostics();
  assert.equal(diag.session.activeHost, null, "1.4 s for 768 KB is not 1.5x better than 4.2 Mbps");
  assert.equal(diag.session.races[0].switchTo, null);
  assert.equal(diag.status, "slow");

  await env.advance(10000);
  assert.equal(env.fetches.length, 2, "no second race inside the 15 s cooldown");
  await env.advance(6000);
  assert.equal(env.fetches.length, 4, "after it, a second race");
  assert.equal(env.fetches.slice(2).some((f) => f.host === AKAM), false,
    "the host that lost to another contender rests for a minute");
  assert.equal(env.fetches.slice(2).some((f) => f.host === ALI), true,
    "the fastest contender lost only to the margin, and is raced again beside a host not yet tried");
  await env.advance(5000);
  assert.equal(env.api.getDiagnostics().session.activeHost, null, "3.5 s for 768 KB is no better either");
  await env.advance(20000);
  assert.equal(env.fetches.length, 4, "and the next wait is 30 s");
});

test("a failed request on the active host sends its retry to the runner-up", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  await slowStart(env);
  await env.advance(1000);
  assert.equal(env.api.getDiagnostics().session.activeHost, ALI);

  const x = env.playerRequest(cosovUrl(FILE), "6500000-7999999");
  assert.equal(hostOf(x.url), ALI);
  await env.advance(50);
  x.fail();
  const retry = env.playerRequest(akamUrl(FILE), "6500000-7999999");
  assert.equal(hostOf(retry.url), AKAM, "the runner-up of the last race, as issued");
  await env.advance(3100);
  const later = env.playerRequest(cosovUrl(FILE), "8000000-9499999");
  assert.equal(hostOf(later.url), ALI, "the active host is back once the moment passes");
});

test("a synthetic timeout that brings no retry turns them off for the page", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  await slowStart(env, () => {});   // a player that does not retry
  await env.advance(1000);
  assert.equal(env.api.getDiagnostics().synthetic.used, 1);
  await env.advance(3500);
  const synthetic = env.api.getDiagnostics().synthetic;
  assert.equal(synthetic.disabled, true);
  assert.equal(synthetic.noRetry, 1);
});

test("a retry is never ended early, so the player keeps its own retries", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 }, [HW]: { ms: 700, status: 206 } } });
  env.parse(playurl());
  let retry = null;
  await slowStart(env, () => { retry = env.playerRequest(akamUrl(FILE), "5000000-6499999"); });
  await env.advance(1000);
  assert.equal(hostOf(retry.url), ALI);
  // The retry on the winner is slow too.
  await env.advance(100);
  retry.progress(10000);
  await env.advance(10500);   // past the 10 s backoff after the first switch
  retry.progress(60000);
  await env.advance(1000);
  await env.advance(1500);
  const diag = env.api.getDiagnostics();
  assert.equal(diag.counters.switches, 2, "the engine still moves on");
  assert.equal(diag.synthetic.used, 1, "but only first attempts are ever ended early");
  assert.equal(retry.timeoutCalls, undefined);
});

test("no race while the tab is hidden", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 } } });
  env.parse(playurl());
  env.document.hidden = true;
  env.document.dispatch("visibilitychange");
  await slowStart(env);
  await env.advance(3000);
  assert.equal(env.fetches.length, 0);
});

test("no race off a player page, where playurls come from hover previews", async () => {
  const env = loadEngine({ path: "/", race: { [ALI]: { ms: 900, status: 206 } } });
  env.parse(playurl());
  await slowStart(env);
  await env.advance(3000);
  assert.equal(env.fetches.length, 0);
});

test("fixed selection keeps its own rewrite and never races", async () => {
  const env = loadEngine({ config: { selection: "fixed", mode: "force", pcdnHost: HW }, race: { [ALI]: { ms: 500, status: 206 } } });
  env.parse(playurl());
  const x = await slowStart(env);
  assert.equal(hostOf(x.url), HW);
  await env.advance(3000);
  assert.equal(env.fetches.length, 0);
});

test("routing state never reaches the saved config", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  await slowStart(env);
  await env.advance(1000);
  assert.equal(env.api.getDiagnostics().session.activeHost, ALI);
  assert.equal(env.store.get("biliAccelerator.config.v2"), undefined, "nothing saved the config");
  assert.equal(env.api.getConfig().pcdnHost, env.sandbox.BiliAcceleratorCore.DEFAULT_CONFIG.pcdnHost);
  const history = JSON.parse(env.store.get("biliAccelerator.hosts.v1.America/Los_Angeles|en-US") ||
    Array.from(env.store.entries()).find(([k]) => k.startsWith("biliAccelerator.hosts.v1."))[1]);
  assert.ok(history.hosts[ALI].mbps > 0, "race results go into host history instead");
});

test("a manual test with nothing to fix reports that the current server is fastest", async () => {
  const env = loadEngine({ race: { [AKAM]: { ms: 1500, status: 206 }, [ALI]: { ms: 1400, status: 206 } } });
  env.parse(playurl());
  env.video.ahead = 40;
  const x = env.playerRequest(cosovUrl(FILE), "1000000-2499999");
  await env.advance(300);
  x.finish(206, 1500000);   // 40 Mbps
  assert.equal(env.api.retest(), true);
  await env.advance(2000);
  const diag = env.api.getDiagnostics();
  assert.equal(diag.session.races[0].trigger, "manual");
  assert.equal(diag.session.races[0].switchTo, null);
  assert.equal(diag.session.activeHost, null);
  assert.equal(env.api.retest(), false, "manual tests are spaced ten seconds apart");
});

test("the report carries hosts and timings, never a URL, token or video id", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  await slowStart(env, () => env.playerRequest(akamUrl(FILE), "5000000-6499999"));
  await env.advance(1000);
  const blob = JSON.stringify(env.api.getDiagnostics());
  ["?", "upsig", "hdnts", "mid=", "buvid", "DEV", "42231991605", "upgcxcode"].forEach((needle) => {
    assert.equal(blob.includes(needle), false, "report leaks " + needle);
  });
  assert.ok(blob.includes(ALI) && blob.includes(COSOV));
});

test("rankings cached by 0.4.x are removed at boot", () => {
  const env = loadEngine({ storage: {
    "biliAccelerator.rank.v3.America/Los_Angeles|en-US": "{\"ranking\":[],\"at\":1}",
    "biliAccelerator.rank.America/Los_Angeles|en-US": "{}",
    "other": "kept"
  } });
  assert.deepEqual(Array.from(env.store.keys()), ["other"]);
});

test("live segments are never measured or routed", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 } } });
  const live = "https://d1--ov-gotcha207.bilivideo.com/live-bvc/114099/live_1/1234-1-30102.m4s?x=1";
  const x = env.playerRequest(live, "0-1500000");
  assert.equal(x.url, live);
  await env.advance(3000);
  assert.equal(env.fetches.length, 0);
  assert.equal(env.api.getDiagnostics().session, null);
});

// A manual test before anything is measured races the current host too, and
// compares every host on the same bytes.
async function manualWithoutEstimate(race) {
  const env = loadEngine({ race });
  env.parse(playurl());
  env.video.ahead = 40;
  const x = env.playerRequest(cosovUrl(FILE), "1000000-1099999");   // 100 KB: too little to estimate from
  await env.advance(100);
  x.finish(206, 100000);
  assert.equal(env.api.retest(), true);
  return env;
}

test("a manual test keeps the current host when it finishes first", async () => {
  const env = await manualWithoutEstimate({ [COSOV]: { ms: 400, status: 206 }, [AKAM]: { ms: 900, status: 206 }, [ALI]: { ms: 800, status: 206 } });
  assert.deepEqual(env.fetches.map((f) => f.host).sort(), [AKAM, ALI, COSOV].sort());
  await env.advance(2000);
  const race = env.api.getDiagnostics().session.races[0];
  assert.equal(race.switchTo, null);
  assert.equal(env.api.getDiagnostics().session.activeHost, null);
});

test("a manual test switches when the current host is 1.5x slower on the same bytes", async () => {
  const env = await manualWithoutEstimate({ [COSOV]: { ms: 3000, status: 206 }, [AKAM]: { ms: 900, status: 206 }, [ALI]: { ms: 400, status: 206 } });
  // ALI finishes at 400 ms; the current host has until 600 ms to match it.
  await env.advance(700);
  assert.equal(env.api.getDiagnostics().session.activeHost, ALI, "decided at 1.5x the winner's time");
  const race = env.api.getDiagnostics().session.races[0];
  const incumbent = race.contenders.find((c) => c.incumbent);
  assert.equal(incumbent.host, COSOV);
  assert.ok(incumbent.ms >= 600 && incumbent.ms < 1000, "its time is the margin it failed to beat: " + incumbent.ms);
});

// ---- region memory -------------------------------------------------------------

const ALIOV = "upos-sz-mirroraliov.bilivideo.com";
const HWOV = "upos-sz-mirrorhwov.bilivideo.com";
const TFHW = "upos-tf-all-hw.bilivideo.com";

test("a host that refuses the signature is set aside for the region, and the next video doesn't race it", async () => {
  const race = { [AKAM]: { ms: 1500, status: 206 }, [ALI]: { ms: 300, status: 403 } };
  const first = loadEngine({ race });
  first.parse(playurl());
  await slowStart(first);
  await first.advance(3000);
  const memory = first.api.getDiagnostics().regionMemory.hosts;
  assert.equal(memory[ALI].lastFailure, "refused");
  assert.ok(memory[ALI].setAsideUntil, "set aside for a day");
  assert.equal(memory[AKAM].setAsideUntil, null);

  // A new page in the same region reads what the first one learned.
  const next = loadEngine({ race, storage: Object.fromEntries(first.store) });
  next.parse(playurl());
  await slowStart(next);
  await next.advance(3000);
  const raced = next.fetches.map((f) => f.host);
  assert.equal(raced.includes(ALI), false, "the refused host is not raced again");
  assert.ok(raced.includes(AKAM));
  assert.ok(raced.includes(TFHW), "the next mainland mirror takes its slot");
});

test("once a day, a healthy session checks which pool mirrors answer from here, and sets the rest aside", async () => {
  const env = loadEngine({ race: {
    [ALIOV]: { ms: 300, status: 403 },
    [HWOV]: { ms: 50, fail: true },
    [ALI]: { ms: 4500, status: 206 },
    [HW]: { ms: 400, status: 206 }
  } });
  env.parse(playurl());
  env.video.ahead = 60;
  const x = env.playerRequest(cosovUrl(FILE), "0-999999");
  await env.advance(100);
  x.progress(999999);
  x.finish(206, 1000000);

  await env.advance(20000);
  assert.equal(env.fetches.length, 0, "nothing in the first 30 s of a video");
  await env.advance(11000);
  const checks = env.fetches.filter((f) => f.init.headers.Range === "bytes=0-65535");
  assert.equal(checks.length, 7, "every pool mirror but the issued one");
  assert.equal(checks.some((f) => f.host === COSOV || f.host === AKAM), false);

  await env.advance(5000);
  const memory = env.api.getDiagnostics().regionMemory;
  assert.ok(memory.checkedAt);
  assert.equal(memory.hosts[ALIOV].lastFailure, "refused");
  assert.equal(memory.hosts[HWOV].lastFailure, "unreachable");
  assert.equal(memory.hosts[ALI].lastFailure, "timeout");
  assert.ok(memory.hosts[ALIOV].setAsideUntil && memory.hosts[HWOV].setAsideUntil && memory.hosts[ALI].setAsideUntil);
  assert.equal(memory.hosts[HW].setAsideUntil, null, "a host that answered stays in");
  assert.equal(memory.hosts[HW].mbps, null, "64 KB is reach, not rate: no speed is recorded");
  assert.equal(memory.lastCheck.hosts.length, 7);

  await env.advance(120000);
  assert.equal(env.fetches.length, 7, "one check a day");
});

test("a check cut short by leaving or hiding the page keeps what answered and sets nothing aside", async () => {
  // Leaving the page cancels every request in flight. In an Auckland session
  // that set four reachable mainland mirrors aside as unreachable.
  const env = loadEngine({ race: {
    [ALIOV]: { ms: 300, status: 403 },
    [ALI]: { ms: 400, status: 206 },
    // Still in flight when the page goes: the browser cancels them.
    [HW]: { ms: 2500, fail: true },
    [TFHW]: { ms: 2500, fail: true }
  } });
  env.parse(playurl());
  env.video.ahead = 60;
  const x = env.playerRequest(cosovUrl(FILE), "0-999999");
  await env.advance(100);
  x.finish(206, 1000000);
  await env.advance(30500);
  assert.equal(env.fetches.length, 7, "the check is under way");

  await env.advance(1000);
  env.document.hidden = true;
  await env.advance(4000);
  const memory = env.api.getDiagnostics().regionMemory;
  const setAside = (host) => !!(memory.hosts[host] && memory.hosts[host].setAsideUntil);
  assert.equal(memory.lastCheck.interrupted, true);
  assert.equal(setAside(HW) || setAside(TFHW), false, "a cancelled request says nothing about the host");
  assert.equal(setAside(ALIOV), false, "even a 403 waits for a check that ran to the end");
  assert.equal(memory.lastCheck.hosts.find((h) => h.host === ALI).outcome, "ok", "what answered is kept");
  assert.equal(memory.checkedAt, null, "not counted as done: the next visible session checks again");

  env.document.hidden = false;
  await env.advance(1000);
  assert.ok(env.fetches.length > 7, "checked again once the page is back");
});

test("no reachability check with a thin buffer, in a hidden tab, or under fixed selection", async () => {
  const play = async (env) => {
    env.parse(playurl());
    const x = env.playerRequest(cosovUrl(FILE), "0-999999");
    await env.advance(100);
    x.finish(206, 1000000);
  };
  const thin = loadEngine();
  await play(thin);
  thin.video.ahead = 8;
  await thin.advance(40000);
  assert.equal(thin.fetches.length, 0, "a buffer under 20 s");

  const hidden = loadEngine();
  await play(hidden);
  hidden.video.ahead = 60;
  hidden.document.hidden = true;
  await hidden.advance(40000);
  assert.equal(hidden.fetches.length, 0, "a hidden tab");

  const fixed = loadEngine({ config: { selection: "fixed", mode: "force", pcdnHost: ALI } });
  await play(fixed);
  fixed.video.ahead = 60;
  await fixed.advance(40000);
  assert.equal(fixed.fetches.length, 0, "fixed selection");
});

// ---- parallel fragments ------------------------------------------------------

const SPLIT_RANGE = "5000000-6499999";
const halves = ["5000000-5749999", "5750000-6499999"];
const fileByte = (offset) => offset % 251;

test("a large fragment is fetched as two halves at once and handed to the player as one response", async () => {
  const env = loadEngine({ parallel: true, race: { [COSOV]: { ms: 120, status: 206, chunks: 3, chunkMs: 60 } } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
  const progress = [];
  x.onprogress = (e) => progress.push(e.loaded);
  assert.equal(x.sentAt, undefined, "the player's own request never goes out");
  assert.deepEqual(env.fetches.map((f) => f.range), halves);
  env.fetches.forEach((f) => assert.equal(f.host, COSOV, "both halves go where the request was going"));
  assert.equal(x.readyState, 1);
  assert.equal(x.response, null);

  await env.advance(1000);
  assert.equal(x.readyState, 4);
  assert.equal(x.status, 206);
  assert.equal(x.loadCalls, 1);
  assert.equal(x.endCalls, 1);
  const body = new Uint8Array(x.response);
  assert.equal(body.length, 1500000);
  [0, 749999, 750000, 1499999].forEach((i) => assert.equal(body[i], fileByte(5000000 + i), "byte " + i));
  assert.ok(progress.length >= 2, "progress while the halves arrive");
  assert.equal(progress[progress.length - 1], 1500000, "progress counts both halves");
  assert.ok(progress.every((v, i) => i === 0 || v >= progress[i - 1]));
  assert.equal(x.getResponseHeader("content-length"), "1500000");
  assert.equal(x.getResponseHeader("content-type"), "video/mp4");

  const diag = env.api.getDiagnostics();
  assert.equal(diag.parallel.fragments, 1);
  assert.equal(diag.parallel.recent[0].parts.length, 2);
  assert.equal(diag.parallel.recent[0].host, COSOV);
  assert.equal(diag.session.hosts[COSOV].requests, 1, "one fragment to the engine, as before");
  const blob = JSON.stringify(diag.parallel);
  ["?", "upgcxcode", "42231991605"].forEach((needle) => assert.equal(blob.includes(needle), false));
});

test("a small fragment goes out as the player sent it, and so does everything with the setting off", async () => {
  const env = loadEngine({ parallel: true, race: { [COSOV]: { ms: 50, status: 206 } } });
  env.parse(playurl());
  const small = env.playerRequest(cosovUrl(FILE), "0-99999");
  assert.notEqual(small.sentAt, undefined);
  assert.equal(env.fetches.length, 0);

  env.api.setConfig({ parallelFetch: false });
  const large = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
  assert.notEqual(large.sentAt, undefined);
  assert.equal(env.fetches.length, 0);
});

test("a half refused before anything answered sends the player's own request; twice that works, and splitting stops", async () => {
  const env = loadEngine({ parallel: true, race: {
    [COSOV]: (call) => (/^(5750000|7250000)-/.test(call.range) ? { ms: 50, status: 403 } : { ms: 300, status: 206 })
  } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
  await env.advance(100);
  assert.notEqual(x.sentAt, undefined, "handed back to the player's request");
  assert.equal(env.fetches[0].aborted, true, "the other half is cancelled");
  assert.equal(x.readyState, 1, "the object is the player's own again");
  assert.equal(x.loadCalls, undefined, "the player saw nothing of the split");
  x.finish(206, 1500000);
  assert.equal(env.api.getDiagnostics().parallel.handedBack, 1);
  assert.equal(env.api.getDiagnostics().parallel.suspect, 1, "the whole request worked where a half was refused");

  const y = env.playerRequest(cosovUrl(FILE), "6500000-7999999");
  await env.advance(100);
  y.finish(206, 1500000);
  assert.equal(env.api.getDiagnostics().parallel.stoppedBecause, "half-refused");

  const before = env.fetches.length;
  const z = env.playerRequest(cosovUrl(FILE), "8000000-9499999");
  assert.notEqual(z.sentAt, undefined);
  assert.equal(env.fetches.length, before, "no more splitting on this page");
});

test("the player's abort cancels both halves and ends the request as an abort", async () => {
  const env = loadEngine({ parallel: true, race: { [COSOV]: { ms: 100, status: 206, chunks: 10, chunkMs: 100 } } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
  await env.advance(350);
  assert.equal(x.readyState, 3, "bytes are flowing");
  x.abort();
  assert.equal(x.abortHandlerCalls, 1);
  assert.equal(x.endCalls, 1);
  assert.equal(x.loadCalls, undefined);
  assert.equal(x.readyState, 0);
  assert.equal(x.status, 0);
  assert.equal(x.response, null);
  env.fetches.forEach((f) => assert.equal(f.aborted, true));
  await env.advance(2000);
  assert.equal(x.endCalls, 1, "nothing more after the abort");
  assert.equal(env.api.getDiagnostics().session.hosts[COSOV].errors, 0, "a cancel says nothing about the host");
});

test("a half that breaks is fetched again from where it stopped", async () => {
  let second = 0;
  const env = loadEngine({ parallel: true, race: {
    [COSOV]: (call) => {
      if (call.range.startsWith("5000000-")) {
        return { ms: 100, status: 206 };
      }
      second += 1;
      return second === 1 ? { ms: 100, status: 206, chunks: 4, breakAfter: 300000 } : { ms: 100, status: 206 };
    }
  } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
  await env.advance(1000);
  assert.deepEqual(env.fetches.map((f) => f.range), halves.concat(["6050000-6499999"]),
    "the retry asks only for what is missing");
  assert.equal(x.status, 206);
  assert.equal(x.loadCalls, 1);
  const body = new Uint8Array(x.response);
  [1049999, 1050000, 1499999].forEach((i) => assert.equal(body[i], fileByte(5000000 + i), "byte " + i));
  assert.equal(env.api.getDiagnostics().parallel.halfRetries, 1);
  assert.equal(env.api.getDiagnostics().parallel.recent[0].parts[1].retried, true);
});

test("a half that breaks twice ends the request as a network error, which the player retries", async () => {
  const env = loadEngine({ parallel: true, race: {
    [COSOV]: (call) => (call.range.startsWith("5000000-")
      ? { ms: 100, status: 206 }
      : { ms: 100, status: 206, chunks: 4, breakAfter: 100000 })
  } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
  let errors = 0;
  x.onerror = () => { errors += 1; };
  await env.advance(1000);
  assert.equal(errors, 1);
  assert.equal(x.endCalls, 1);
  assert.equal(x.loadCalls, undefined);
  assert.equal(x.readyState, 4);
  assert.equal(x.status, 0);
  assert.equal(x.response, null);
  const diag = env.api.getDiagnostics();
  assert.equal(diag.parallel.failed, 1);
  assert.equal(diag.parallel.stoppedBecause, null, "a failing host is not a failing split");
  assert.equal(diag.session.hosts[COSOV].errors, 1, "counted against the host, as the player's own failure would be");
});

test("the player's timeout still applies to a split request", async () => {
  const env = loadEngine({ parallel: true, config: { stallRecovery: false }, race: { [COSOV]: { ms: 20000, status: 206 } } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
  await env.advance(9900);
  assert.equal(x.timeoutCalls, undefined);
  await env.advance(200);
  assert.equal(x.timeoutCalls, 1, "xhr.timeout is 10 s in the helper");
  assert.equal(x.endCalls, 1);
  assert.equal(x.status, 0);
  env.fetches.forEach((f) => assert.equal(f.aborted, true));
});

test("the player asking again for a fragment a split just delivered stops splitting after two", async () => {
  const env = loadEngine({ parallel: true, race: { [COSOV]: { ms: 50, status: 206 } } });
  env.parse(playurl());
  for (let i = 0; i < 2; i += 1) {
    const x = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
    await env.advance(200);
    assert.equal(x.status, 206);
    const again = env.playerRequest(cosovUrl(FILE), SPLIT_RANGE);
    assert.notEqual(again.sentAt, undefined, "the repeat goes out whole");
    again.finish(206, 1500000);
  }
  const diag = env.api.getDiagnostics();
  assert.equal(diag.parallel.suspect, 2);
  assert.equal(diag.parallel.stoppedBecause, "asked-again");
});

// ---- the starting host, what hosts carried, failures ---------------------------

const HISTORY_KEY = "biliAccelerator.hosts.v1." + Intl.DateTimeFormat().resolvedOptions().timeZone + "|en-US";
const savedHistory = (env) => JSON.parse(env.store.get(HISTORY_KEY));

// A region record built with the routing core itself.
const routingCore = require("../src/core/routing");
function savedRecord(byHost, at) {
  let h = { hosts: {} };
  Object.keys(byHost).forEach((host) => {
    byHost[host].forEach((mbps) => { h = routingCore.recordFragment(h, host, mbps, at); });
  });
  return JSON.stringify(h);
}
const times = (n, mbps) => Array.from({ length: n }, () => mbps);

test("a session starts on Akamai when mirrorcosov's fragments here were too slow for this video", async () => {
  // The video needs 3.75 Mbps: a fragment under 4.5 is slow for it.
  const env = loadEngine({ storage: { [HISTORY_KEY]: savedRecord({
    [COSOV]: [1, 2, 3, 4, 3, 2, 6, 1, 3, 2, 3, 2],
    [AKAM]: times(12, 40)
  }, Date.now()) } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), "0-999999");
  assert.equal(hostOf(x.url), AKAM, "the first fragment already goes to Akamai");
  const a = env.playerRequest(cosovUrl(AUDIO), "0-99999");
  assert.equal(hostOf(a.url), AKAM, "and so does the audio");
  const session = env.api.getDiagnostics().session;
  assert.equal(session.assignedHost, COSOV);
  assert.equal(session.activeHost, AKAM);
  assert.deepEqual(JSON.parse(JSON.stringify(session.start)),
    { from: COSOV, to: AKAM, needMbps: 3.8, fromSlow: 0.86, toSlow: 0 });
  assert.equal(session.switches.length, 0, "not a switch: nothing was raced");
});

test("with nothing on record a session starts where the player sends it", async () => {
  const env = loadEngine();
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), "0-999999");
  assert.equal(hostOf(x.url), COSOV);
  assert.equal(env.api.getDiagnostics().session.start, undefined);
});

test("a session's first eight fragments from each host go into the region's record, saved as the video plays", async () => {
  const env = loadEngine();
  env.parse(playurl());
  env.video.ahead = 40;
  for (let i = 0; i < 10; i += 1) {
    const x = env.playerRequest(cosovUrl(FILE), (i * 1500000) + "-" + (i * 1500000 + 1499999));
    await env.advance(300);
    x.finish(206, 1500000);   // 40 Mbps
  }
  const region = env.api.getDiagnostics().regionMemory;
  assert.equal(region.hosts[COSOV].fragments, 8);
  assert.equal(region.hosts[COSOV].medianMbps >= 32 && region.hosts[COSOV].medianMbps <= 45.3, true);
  assert.equal(region.hosts[COSOV].slowShare, 0);
  assert.equal(region.slowForMbps, 3.8);
  assert.equal(env.store.has(HISTORY_KEY), false, "not saved yet: at most every 10 s");
  await env.advance(10000);
  const y = env.playerRequest(akamUrl(FILE), "15000000-16499999");
  await env.advance(300);
  y.finish(206, 1500000);
  const saved = savedHistory(env).hosts;
  assert.equal(saved[COSOV].delivered.w.reduce((a, b) => a + b, 0), 8);
  assert.equal(saved[AKAM].delivered.w.reduce((a, b) => a + b, 0), 1, "a host the player fell back to counts too");
  const trace = JSON.parse(JSON.stringify(env.api.getDiagnostics().session.trace));
  assert.equal(trace.fields, "s,host,kb,ms,what,split,needMbps,counted");
  assert.deepEqual(trace.hosts, [COSOV, AKAM]);
  assert.equal(trace.fragments.length, 11);
  assert.deepEqual(trace.fragments[0], [0, 0, 1465, 300, "ok", 0, 3.8, 1]);
  assert.equal(trace.fragments[9][7], 0, "the ninth and tenth from mirrorcosov are traced, not counted");
});

test("records from earlier test builds are dropped, not read", async () => {
  const at = Date.now();
  const env = loadEngine({ storage: { [HISTORY_KEY]: JSON.stringify({ hosts: {
    [COSOV]: { mbps: 6, n: 30, at, carried: { mbps: 12, n: 2, starts: 2, left: 3, at },
      frag: { w: [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], at } },
    [AKAM]: { mbps: 36, n: 30, at, carried: { mbps: 55, n: 2, starts: 0, left: 2, at },
      frag: { w: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12, 0, 0, 0, 0], at } }
  } }) } });
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), "0-1499999");
  assert.equal(hostOf(x.url), COSOV, "mirrorcosov's hangs and Akamai's 40 Mbps under frag aren't read");
  await env.advance(10300);
  x.finish(206, 1500000);
  const saved = savedHistory(env).hosts;
  assert.equal(saved[COSOV].carried, undefined);
  assert.equal(saved[COSOV].frag, undefined, "build 13's record too");
  assert.equal(saved[AKAM].carried, undefined);
  assert.ok(saved[AKAM].n >= 30, "race averages are kept");
});

test("the report says how each failed request failed", async () => {
  const env = loadEngine();
  env.parse(playurl());
  const x = env.playerRequest(cosovUrl(FILE), "0-999999");
  await env.advance(200);
  x.fail();
  const y = env.playerRequest(cosovUrl(FILE), "0-999999");
  await env.advance(200);
  y.finish(403, 0);
  const log = JSON.parse(JSON.stringify(env.api.getDiagnostics().session.errorLog));
  assert.deepEqual(log.map((e) => [e.host, e.what, e.ms]), [[COSOV, "network", 200], [COSOV, "http-403", 200]]);
  assert.ok(log.every((e) => !Number.isNaN(Date.parse(e.at))));
});

const OTHER_CID = "50000000001";
const otherPlayurl = () => JSON.parse(JSON.stringify(playurl()).split("42231991605").join(OTHER_CID));
const OTHER_FILE = FILE.split("42231991605").join(OTHER_CID);

// As in the Auckland tests: a race moves the video off mirrorcosov within
// seconds. The stuck fragment counts against mirrorcosov.
test("a fragment ended stuck counts as one the player didn't get", async () => {
  const env = loadEngine({ race: { [AKAM]: { ms: 300, status: 206 }, [ALI]: { ms: 3000, status: 206 } } });
  env.parse(playurl());
  const x = await slowStart(env);
  assert.equal(hostOf(x.url), COSOV);
  await env.advance(2000);
  const sw = env.api.getDiagnostics().session.switches[0];
  assert.equal(sw.from, COSOV);
  assert.equal(sw.to, AKAM);
  const trace = env.api.getDiagnostics().session.trace;
  const stuck = trace.fragments.filter((f) => trace.hosts[f[1]] === COSOV);
  assert.equal(stuck.length, 1);
  assert.equal(stuck[0][4], "hung");
  assert.equal(env.api.getDiagnostics().regionMemory.hosts[COSOV].slowShare, 1, "slow for this video");
});

test("a hang the engine ended, and the player's own timeout, are in the error log with what had arrived", async () => {
  const env = loadEngine({ race: { [ALI]: { ms: 900, status: 206 }, [AKAM]: { ms: 1000, status: 206 } } });
  env.parse(playurl());
  await hangAfterKeepingUp(env, "4500000-5999999");
  await env.advance(1000);
  assert.equal(env.api.getDiagnostics().session.races[0].retryOn, ALI);
  await env.advance(3100);   // the retry's detour is over; the video is on mirrorcosov
  const t = env.playerRequest(cosovUrl(FILE), "6000000-7499999");
  await env.advance(500);
  t.progress(200 * 1024);
  await env.advance(5500);
  t.readyState = 4;
  t.emit("timeout", 0);
  t.emit("loadend", 0);
  const log = JSON.parse(JSON.stringify(env.api.getDiagnostics().session.errorLog));
  assert.deepEqual(log.map((e) => [e.host, e.what, e.kb]), [[COSOV, "hung", undefined], [COSOV, "timeout", 200]]);
  assert.equal(log[1].ms, 6000);
});

// The first Auckland test of build 9: the player's own 5 s timeout ended a
// fragment on mirrorcosov and the player went on to Akamai by itself. Each
// host's fragments count for that host, whoever sent the requests there.
test("the player's own failover: each host's fragments count for it", async () => {
  const env = loadEngine();
  env.parse(playurl());
  env.video.ahead = 40;
  const x = env.playerRequest(cosovUrl(FILE), "0-3999999");
  await env.advance(300);
  x.progress(3500000);
  await env.advance(4700);
  x.readyState = 4;
  x.emit("timeout", 0);
  x.emit("loadend", 0);
  for (let i = 0; i < 4; i += 1) {
    const y = env.playerRequest(akamUrl(FILE), (i * 1500000) + "-" + (i * 1500000 + 1499999));
    assert.equal(hostOf(y.url), AKAM, "the player's own failover, untouched");
    await env.advance(300);
    y.finish(206, 1500000);
  }
  assert.equal(env.api.getDiagnostics().session.switches.length, 0, "no switch of ours");
  const region = env.api.getDiagnostics().regionMemory.hosts;
  assert.equal(region[COSOV].fragments, 1);
  assert.equal(region[COSOV].slowShare, 1,
    "3.5 MB in 5 s is 5.6 Mbps, enough for the video, but the player never got the fragment");
  assert.equal(region[AKAM].fragments, 4);
  assert.equal(region[AKAM].slowShare, 0);
  const trace = env.api.getDiagnostics().session.trace;
  assert.deepEqual(JSON.parse(JSON.stringify(trace.fragments[0])).slice(1, 5), [0, 3418, 5000, "timeout"],
    "the trace keeps what had arrived");
});

// The recommendations beside the player preview on hover, muted, with small
// 360P fragments. From Auckland, one made mirrorcosov look too slow for a
// 7.7 Mbps video.
test("a hover preview, whose playurl has no audio, is traced but not recorded", async () => {
  const env = loadEngine();
  const preview = playurl();
  delete preview.data.dash.audio;
  env.parse(preview);
  for (let i = 0; i < 3; i += 1) {
    const x = env.playerRequest(cosovUrl(FILE), (i * 500000) + "-" + (i * 500000 + 499999));
    await env.advance(600);
    x.finish(206, 500000);
  }
  const d = env.api.getDiagnostics();
  assert.equal(d.regionMemory.hosts[COSOV], undefined, "nothing on record");
  assert.equal(d.session.trace.fragments.length, 3);
  assert.equal(d.session.trace.fragments.every((f) => f[7] === 0), true);
});
