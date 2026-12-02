const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../src/core/rewrite");

test("proxies mcdn /v1/resource URLs by default", () => {
  const original = "https://xy153x35x231x78xy.mcdn.bilivideo.cn:8082/v1/resource/28472577642-1-30280.m4s?abc=1";
  const detail = core.rewriteUrlDetail(original);

  assert.equal(detail.changed, true);
  assert.equal(detail.reason, "mcdn-proxy");
  assert.equal(new URL(detail.url).hostname, "proxy-tf-all-ws.bilivideo.com");
  assert.equal(new URL(detail.url).searchParams.get("url"), original);
});

test("proxies mcdn upgcxcode URLs by default", () => {
  const original = "https://xy58x221x77x134xy.mcdn.bilivideo.cn:4483/upgcxcode/42/76/28472577642/28472577642-1-100050.m4s?abc=1";
  const detail = core.rewriteUrlDetail(original);

  assert.equal(detail.changed, true);
  assert.equal(detail.reason, "mcdn-proxy");
});

test("can replace mcdn instead of proxying", () => {
  const original = "https://xy58x221x77x134xy.mcdn.bilivideo.cn:4483/upgcxcode/42/76/file.m4s?abc=1";
  const detail = core.rewriteUrlDetail(original, {
    mcdnStrategy: "replace",
    pcdnHost: "upos-sz-mirrorali.bilivideo.com"
  });

  assert.equal(detail.changed, true);
  assert.equal(new URL(detail.url).hostname, "upos-sz-mirrorali.bilivideo.com");
  assert.equal(new URL(detail.url).port, "");
});

test("rewrites szbdyd URLs to xy_usource", () => {
  const original = "https://foo.szbdyd.com/upgcxcode/file.m4s?xy_usource=upos-sz-mirrorcos.bilivideo.com&abc=1";
  const detail = core.rewriteUrlDetail(original);

  assert.equal(detail.changed, true);
  assert.equal(detail.reason, "szbdyd-source");
  assert.equal(new URL(detail.url).hostname, "upos-sz-mirrorcos.bilivideo.com");
});

test("leaves Bilibili's overseas mirrors alone — they are the fast host overseas", () => {
  // upos-*mirror*ov* are Bilibili's overseas mirrors. For this tool's overseas
  // audience they are the correct, fast host; rewriting them to a mainland host
  // starved the buffer and stalled backgrounded tabs.
  ["upos-sz-mirrorcosov.bilivideo.com",
    "upos-sz-mirroraliov.bilivideo.com",
    "upos-sz-mirrorhwov.bilivideo.com"
  ].forEach((host) => {
    const original = "https://" + host + "/upgcxcode/file.m4s?abc=1";
    const detail = core.rewriteUrlDetail(original, { pcdnHost: "upos-sz-mirrorhw.bilivideo.com" });
    assert.equal(detail.changed, false, host + " should be left alone");
    assert.equal(detail.url, original);
  });
});

test("leaves Akamai alone by default, rewrites it only when opted in", () => {
  const akamai = "https://upos-hz-mirrorakam.akamaized.net/upgcxcode/file.m4s?abc=1";

  const off = core.rewriteUrlDetail(akamai, { pcdnHost: "upos-sz-mirrorcos.bilivideo.com" });
  assert.equal(off.changed, false, "Akamai must not be rewritten with the default rewriteAkamai:false");

  const on = core.rewriteUrlDetail(akamai, {
    rewriteAkamai: true,
    pcdnHost: "upos-sz-mirrorcos.bilivideo.com"
  });
  assert.equal(on.changed, true, "the rewriteAkamai opt-in still works for users who want it");
  assert.equal(new URL(on.url).hostname, "upos-sz-mirrorcos.bilivideo.com");
});

test("does not rewrite healthy CDN hosts in bad-only mode", () => {
  const original = "https://upos-sz-mirrorcos.bilivideo.com/upgcxcode/file.m4s?abc=1";
  const detail = core.rewriteUrlDetail(original);

  assert.equal(detail.changed, false);
  assert.equal(detail.url, original);
});

test("force mode rewrites all known video CDN hosts", () => {
  const original = "https://upos-sz-mirrorcos.bilivideo.com/upgcxcode/file.m4s?abc=1";
  const detail = core.rewriteUrlDetail(original, {
    mode: "force",
    pcdnHost: "upos-sz-mirrorali.bilivideo.com"
  });

  assert.equal(detail.changed, true);
  assert.equal(new URL(detail.url).hostname, "upos-sz-mirrorali.bilivideo.com");
});

test("rewrites nested playurl payloads and records changes", () => {
  const state = { changed: false, rewrites: [] };
  const payload = {
    data: {
      dash: {
        video: [
          {
            baseUrl: "https://xy153x35x231x78xy.mcdn.bilivideo.cn:8082/v1/resource/video.m4s?abc=1",
            backupUrl: [
              "https://upos-sz-mirrorcos.bilivideo.com/upgcxcode/video.m4s?abc=1"
            ]
          }
        ]
      }
    }
  };

  core.rewriteObject(payload, undefined, state);

  assert.equal(state.changed, true);
  assert.equal(state.rewrites.length, 1);
  assert.equal(new URL(payload.data.dash.video[0].baseUrl).hostname, "proxy-tf-all-ws.bilivideo.com");
  assert.equal(payload.data.dash.video[0].backupUrl[0], "https://upos-sz-mirrorcos.bilivideo.com/upgcxcode/video.m4s?abc=1");
});

// ---- Akamai as the fixed server -----------------------------------------------
//
// Akamai accepts only the URL Bilibili issued for it; a host swap onto it keeps
// the other host's signature and is refused with 403 (docs/vod-routing.md).

const AKAM = "upos-hz-mirrorakam.akamaized.net";
const AKAM_URL = "https://" + AKAM + "/upgcxcode/1/2/3-1-30080.m4s?os=akam&hdnts=exp%3D1~hmac%3Dx";
const COSOV_URL = "https://upos-sz-mirrorcosov.bilivideo.com/upgcxcode/1/2/3-1-30080.m4s?os=cosovbv&upsig=y";
const fixedAkamai = { mode: "force", pcdnHost: AKAM, mcdnStrategy: "replace" };

test("force mode with Akamai as the server leaves URLs signed for other hosts as issued", () => {
  const detail = core.rewriteUrlDetail(COSOV_URL, fixedAkamai);
  assert.equal(detail.changed, false, "a host swap onto Akamai is a 403");
  assert.equal(detail.url, COSOV_URL);
  assert.equal(detail.reason, "akamai-signed");
  assert.equal(detail.refusedHost, AKAM);

  const otherEdge = core.rewriteUrlDetail(
    "https://upos-sz-mirrorakam.akamaized.net/upgcxcode/v.m4s?os=akam&hdnts=z", fixedAkamai);
  assert.equal(otherEdge.changed, false, "another Akamai host's token is no good on this one either");

  const own = core.rewriteUrlDetail(AKAM_URL, fixedAkamai);
  assert.equal(own.changed, false);
  assert.equal(own.refusedHost, undefined, "the URL issued for Akamai is already where it should go");
});

test("force mode with Akamai as the server sends PCDN and MCDN to the default UPOS target", () => {
  const pcdn = core.rewriteUrlDetail("https://node-7.edge.mountaintoys.cn:4830/upgcxcode/v.m4s?os=mcdn", fixedAkamai);
  assert.equal(pcdn.changed, true);
  assert.equal(pcdn.reason, "pcdn-host");
  assert.equal(new URL(pcdn.url).hostname, core.DEFAULT_CONFIG.pcdnHost);
  assert.equal(pcdn.refusedHost, AKAM);

  const mcdn = core.rewriteUrlDetail(
    "https://cn-hk-eq-01-01.mcdn.bilivideo.cn/upgcxcode/v.m4s?abc=1", fixedAkamai);
  assert.equal(mcdn.changed, true);
  assert.equal(mcdn.reason, "mcdn-host");
  assert.equal(new URL(mcdn.url).hostname, core.DEFAULT_CONFIG.pcdnHost);

  const proxied = core.rewriteUrlDetail(
    "https://xy153x35x231x78xy.mcdn.bilivideo.cn:8082/v1/resource/v.m4s?abc=1",
    Object.assign({}, fixedAkamai, { mcdnStrategy: "proxy-all" }));
  assert.equal(proxied.reason, "mcdn-proxy", "the MCDN proxy still comes first");
});

test("force mode with a UPOS server still swaps hosts as before", () => {
  const detail = core.rewriteUrlDetail(COSOV_URL, { mode: "force", pcdnHost: "upos-sz-mirrorali.bilivideo.com" });
  assert.equal(detail.changed, true);
  assert.equal(new URL(detail.url).hostname, "upos-sz-mirrorali.bilivideo.com");
  assert.equal(detail.refusedHost, undefined);
});

function representation(base, backups) {
  return {
    id: 80,
    baseUrl: base, base_url: base,
    backupUrl: backups.slice(), backup_url: backups.slice()
  };
}

test("with Akamai as the server, the playurl's issued Akamai URL goes first", () => {
  const state = { changed: false, rewrites: [] };
  const payload = { data: { dash: { video: [representation(COSOV_URL, [AKAM_URL])] } } };

  core.rewriteObject(payload, fixedAkamai, state);

  const rep = payload.data.dash.video[0];
  assert.equal(rep.baseUrl, AKAM_URL);
  assert.equal(rep.base_url, AKAM_URL);
  assert.deepEqual(rep.backupUrl, [], "force mode: a failed request is retried on Akamai, as on any fixed server");
  assert.deepEqual(rep.backup_url, []);
  assert.equal(state.changed, true, "the page only re-serves a payload marked changed");
  assert.equal(state.rewrites.length, 1, "one record per representation, not one per spelling");
  assert.equal(state.rewrites[0].reason, "akamai-promote");
});

test("a representation already based on Akamai keeps only Akamai in force mode; one with no Akamai URL is left as issued", () => {
  const state = { changed: false, rewrites: [] };
  const payload = { data: { dash: {
    video: [representation(AKAM_URL, [COSOV_URL])],
    audio: [representation(COSOV_URL, [])]
  } } };

  core.rewriteObject(payload, fixedAkamai, state);

  assert.equal(payload.data.dash.video[0].baseUrl, AKAM_URL);
  assert.deepEqual(payload.data.dash.video[0].backupUrl, []);
  assert.equal(state.changed, true);
  assert.equal(payload.data.dash.audio[0].baseUrl, COSOV_URL, "no Akamai URL: cosov as issued beats a 403");
  assert.equal(state.rewrites.length, 0, "nothing moved onto Akamai, so nothing to record");
});

test("a durl entry gets its issued Akamai URL first too", () => {
  const state = { changed: false, rewrites: [] };
  const flv = COSOV_URL.replace(".m4s", ".flv");
  const akamFlv = AKAM_URL.replace(".m4s", ".flv");
  const payload = { data: { durl: [{ order: 1, url: flv, backup_url: [akamFlv] }] } };

  core.rewriteObject(payload, fixedAkamai, state);

  assert.equal(payload.data.durl[0].url, akamFlv);
  assert.deepEqual(payload.data.durl[0].backup_url, []);
});

test("bad-only mode with Akamai as the server promotes it only over a PCDN base", () => {
  const badOnly = { mode: "bad-only", pcdnHost: AKAM };
  const pcdnBase = "https://node-7.edge.mountaintoys.cn:4830/upgcxcode/1/2/3-1-30080.m4s?os=mcdn";
  const state = { changed: false, rewrites: [] };
  const payload = { data: { dash: { video: [
    representation(pcdnBase, [AKAM_URL]),
    representation(COSOV_URL, [AKAM_URL])
  ] } } };

  core.rewriteObject(payload, badOnly, state);

  assert.equal(payload.data.dash.video[0].baseUrl, AKAM_URL);
  assert.equal(new URL(payload.data.dash.video[0].backupUrl[0]).hostname, core.DEFAULT_CONFIG.pcdnHost,
    "bad-only keeps the fallback: the PCDN URL takes Akamai's place and goes to the default UPOS target");
  assert.equal(payload.data.dash.video[1].baseUrl, COSOV_URL, "bad-only leaves a healthy base alone");
  assert.deepEqual(payload.data.dash.video[1].backupUrl, [AKAM_URL]);
});

test("the backup order is untouched when the server is a UPOS mirror, as auto selection's is", () => {
  // The page hands the rules a bad-only config with the default UPOS target
  // under auto selection; force mode toward a UPOS host swaps hosts instead.
  [{ mode: "bad-only", pcdnHost: core.DEFAULT_CONFIG.pcdnHost },
   { mode: "force", pcdnHost: "upos-sz-mirrorali.bilivideo.com" }].forEach((cfg) => {
    const state = { changed: false, rewrites: [] };
    const payload = { data: { dash: { video: [representation(COSOV_URL, [AKAM_URL])] } } };
    core.rewriteObject(payload, cfg, state);
    assert.equal(state.rewrites.some((r) => r.reason === "akamai-promote"), false, cfg.mode);
    // Hosts may be swapped (force mode), but each URL stays in its slot.
    const rep = payload.data.dash.video[0];
    assert.equal(new URL(rep.baseUrl).searchParams.get("os"), "cosovbv", cfg.mode);
    assert.equal(new URL(rep.backupUrl[0]).searchParams.get("os"), "akam", cfg.mode);
  });
});

test("mode off leaves an Akamai server's payload alone", () => {
  const state = { changed: false, rewrites: [] };
  const payload = { data: { dash: { video: [representation(COSOV_URL, [AKAM_URL])] } } };
  core.rewriteObject(payload, Object.assign({}, fixedAkamai, { mode: "off" }), state);
  assert.equal(payload.data.dash.video[0].baseUrl, COSOV_URL);
  assert.equal(state.changed, false);
});

test("parallel download is on by default, and a saved choice to turn it off is kept", () => {
  assert.equal(core.DEFAULT_CONFIG.parallelFetch, true);
  assert.equal(core.normalizeConfig({}).parallelFetch, true, "older saved configs gain it");
  assert.equal(core.normalizeConfig({ parallelFetch: false, schemaVersion: 4 }).parallelFetch, false);
});
