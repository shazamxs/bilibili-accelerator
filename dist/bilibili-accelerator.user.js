// ==UserScript==
// @name         Bilibili Accelerator
// @name:zh-CN   Bilibili Accelerator - B站海外播放加速
// @namespace    https://github.com/realzza/bilibili-accelerator
// @version      0.5.1
// @description  Smoother Bilibili playback for overseas viewers.
// @description:zh-CN 缓解海外用户看 B 站冷门视频时的卡顿。
// @author       realzza
// @license      MIT
// @homepageURL  https://github.com/realzza/bilibili-accelerator
// @supportURL   https://github.com/realzza/bilibili-accelerator/issues
// @match        https://*.bilibili.com/*
// @match        https://*.bilibili.tv/*
// @run-at       document-start
// @grant        none
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFr0lEQVR42tWaXW8UVRjH/+c5Z5fttgvUpCEBwQvSUImJpSQmiCgYAlxBKGCaUPgKeMc3oKESgW9ggEQxcKcXxTcMMcaoEdSLagFfaS1trW2322535jxe7OzuzO6Z2ZnZ2URPMtnpzJ7m/5zzO8/LOSvg006N5vvB+gwBrxHQqxg5BSEkAxKAhIBklK/KPQAF5xkLSAAEBnHlk43PCPC8E6xZslgi8AQxf56Cvn78wqb7Jp2i/sHgpcU+tvmqFOJQM3H1xqi673uFAtItuE48wTGg7lmtv75DkOeOjvSM+xpwbHTxBIGvSYisW5wyjLR0GaMMxhhH3ke8hFt0o/hKX8FcUKzPHrm4+XZFM1Vujr41f1KAb0qIbE2gW3yj8OpMuL7vKx5+4mEWX+3D7hnKCoGbH52fPOGZgcFLi32s+dvayP9HsAE3DggYgu2CJNp9YGTLOAEA23zVi01ZuAoYaVUVX7saR54DsZFNsDGKhwYBWaGtKwAgjo3O96cgv2vGdDu8jREbDhp57TKCQdD9Kg05TKYFChM2jvim2CAQG4qFTVU0hPM/BethRYz9bmxkgDHKYEzy3sYPm/JnVTw0hMABRUCvnzjZZGaS9zZhsHEZxNyrFCP3v8LGa0hO1dKD9mAzcCCDvpfWwVpj3H1nEctzdkvY1BknVDuxeW5HCv37M+Vo0ymQzRFW5qwI2HCDQd6ZYah2YbOhm7BvMOtJVpbnrNDYVAWzD//OzChjkDJhUyc0SLwi4NWTWaQ7auqtImNtSYfGhvyx8TxTobFBeG8zcDCDnq3Kk+Xm52xDhhkHG++aUEl7m219KbywN9OQt1cWbxLYuN+rpLCRYOQ2EvYOdhqqDGB51grIbQJcZUAcIL81EAcbScC+k51IZ4SxwivUuc96cSICNm5DVFJBauBgB3q2Kb8KFT3b0+jqJggGBNjJ5cvMQzOefrOE0kIpahyAUi1iQwC29aWw85UMgtqWXcHvsWZj6t4/obDxjQNRsSEAuQ0Ce453opW2OlvC068XQ2NjjANxsJGCsfdUzuPvoza7qPHTtb/Aq3ZobBriQBxsiBm7DmcDuQ/THt2awep0MRI2njgQBxtixrM7Unj+5UxL4qe/XMD890uNQcwXG+feHQfipMS5jYQ9J7qM/j5sy/9ZxG8fzMZKH9x9VJxKauvOdEvcW8s2Jq5PASU7FDYm48rrREPFqaR++WoFK7MWSDhbgZWNJ6d/bpPC9kM5s3oGHr43jdL8Wkhvw77iq4EsaiXFJWB6vOib26TS/mvjySd/Y/HnfGRvYxJfnYGkC/CObmkUvzBRwOTHc76jHRabylVexG0owE0GrC1YePzuFITWLWPj9kiqHQV4xzNeA7TFeHh9EnbeSgAb9kEoFDYcqgDPdHuD2x8fzqDw+0rkIOWHjdeAhPdtpGCs21Cbgfkf8pj5Yj50bhMGG8MMJLdvs26jhJDlGLEyvYZf359KHJs6N5rsdl9Hd7qapD269gS6aCWOjRGheNg0FuDWQgmrsyVMjs2gOFOMnNtEEU/QUII1E4SIio1f7lKcK+LH0cexc5uw4gU0AM0kWSxFO1wIyBpZO7MYIUixmflm4p21t0QEnvA7k2oYea6I1+EKcI4epCpoBAt3+jBPkGR9lzjKyYgOEBfgbdjVvwVs6q7PiME3wmBDQUwngo0OhY33b9ygNy5suk+s7wRjE2HfJhY23MTbGN6zHuu6PPSAyofF8hwxF5p6m7Zho6NgA7AupAS/WT3oPjrSMy5ZnyVoO0ls3E4hKWwA2wb4bObt0+Oek/ojFzffhraHBNuFZLDRTYJULGwK0Hpo/eXTjT81AIDDo1tvSaLdAnqsdWw4UWwE6zEWvHv9lTO3An+tUmn3zj9+UWgeFoJfJ+heYu4isCD36LFfbhM/PXAuFqzzJHhCsP6UgBtdl4cemHT+C5/Qk+QNc7KIAAAAAElFTkSuQmCC
// ==/UserScript==

(function initBiliAcceleratorCore(root, factory) {
  const core = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = core;
  }

  root.BiliAcceleratorCore = core;
})(typeof globalThis !== "undefined" ? globalThis : window, function createCore() {
  "use strict";

  const SCHEMA_VERSION = 4;

  // Healthy UPOS mirrors we are willing to rewrite toward. The default target
  // is DEFAULT_CONFIG.pcdnHost and the auto-selection pool is CANDIDATE_POOL;
  // this list is the wider allowlist, and its first entry is only the last-ditch
  // fallback for a config whose pcdnHost has somehow been emptied.
  const CDN_HOSTS = Object.freeze([
    "upos-sz-mirrorcos.bilivideo.com",
    "upos-sz-mirrorali.bilivideo.com",
    "upos-sz-mirrorhw.bilivideo.com",
    "upos-tf-all-hw.bilivideo.com",
    "upos-tf-all-tx.bilivideo.com",
    "upos-hz-mirrorakam.akamaized.net",
    "upos-sz-mirrorakam.akamaized.net",
    "upos-sz-mirroraliov.bilivideo.com",
    "upos-sz-mirrorcosov.bilivideo.com",
    "upos-sz-mirrorhwov.bilivideo.com"
  ]);

  // Panel appearance options. Keys only — the actual accent hexes and dark/light
  // surface tokens live in the page UI; core just owns the allowed values so a
  // stored or bridged config can be validated back to a known-good default.
  const ACCENT_KEYS = Object.freeze([
    "bili",     // Bilibili blue (default — unchanged for existing users)
    "teal",
    "emerald",
    "violet",
    "pink",     // Little-TV pink
    "sunset",
    "graphite"
  ]);
  const THEME_MODES = Object.freeze(["system", "light", "dark"]);

  // UPOS mirrors a host swap can reach: every one accepts another UPOS host's
  // signed path. The routing engine races them, alongside the hosts Bilibili
  // issued, when the assigned host can't keep up; fixed selection offers them
  // as choices. Akamai is excluded because it rejects a swapped path with 403;
  // it is reachable only through the URL Bilibili issues for it.
  //
  // Both tiers belong here and measurements decide between them. Which host is
  // fast depends on the video: an overseas edge is fastest for a file other
  // overseas viewers have pulled and slowest while it relays one they haven't
  // (docs/vod-routing.md). Baking either geography into this list is the bug,
  // not the fix.
  const CANDIDATE_POOL = Object.freeze([
    "upos-sz-mirrorcosov.bilivideo.com",
    "upos-sz-mirroraliov.bilivideo.com",
    "upos-sz-mirrorhwov.bilivideo.com",
    "upos-sz-mirrorali.bilivideo.com",
    "upos-tf-all-hw.bilivideo.com",
    "upos-sz-mirrorhw.bilivideo.com",
    "upos-sz-mirrorcos.bilivideo.com",
    "upos-tf-all-tx.bilivideo.com"
  ]);

  const DEFAULT_CONFIG = Object.freeze({
    enabled: true,
    lang: "en",                                    // en | zh (UI language)
    accent: "bili",                                // panel accent (see ACCENT_KEYS)
    theme: "system",                               // system | light | dark surface
    mode: "bad-only",                              // bad-only | force | off
    selection: "auto",                             // auto | fixed
    // The fixed server, and in auto mode the host PCDN URLs are rewritten to
    // when Bilibili issued no proper CDN URL beside them.
    pcdnHost: "upos-sz-mirrorcosov.bilivideo.com",
    candidatePool: CANDIDATE_POOL.slice(),
    mcdnStrategy: "proxy-all",                      // proxy-all | proxy-v1 | replace
    proxyHost: "proxy-tf-all-ws.bilivideo.com",
    rewriteAkamai: false,
    portHeuristic: true,                           // non-default port ⇒ PCDN
    stallRecovery: true,                           // auto mode: switch servers on evidence
    parallelFetch: true,                           // fetch a large fragment as two halves at once
    p2pGuard: false,                               // opt-in WebRTC/PCDN neutralizer
    maxDepth: 20,
    schemaVersion: SCHEMA_VERSION
  });

  const MEDIA_PATH_RE = /\.(m4s|mp4|flv|m3u8)(?:$|[?#])/i;
  const IP_RE = /^(?:\d{1,3}\.){3}\d{1,3}$/;
  const XY_MCDN_RE = /^xy(?:\d+x){3}\d+xy\.mcdn\.bilivideo\.(?:cn|com|net)$/i;

  // P2P/PCDN families known from community research (Bilibili-Evolved, MBGTEB):
  // szbdyd is the legacy scheduler, mountaintoys the 2025 rename, nexusedgeio and
  // ahdohpiechei are where the upos-*302* redirect hosts land, and mirror14b is a
  // mirror-named host that actually serves PCDN (its TLS cert is *.bilivideo.cn).
  const KNOWN_P2P_SUFFIXES = Object.freeze([
    ".szbdyd.com",
    ".mountaintoys.cn",
    ".nexusedgeio.com",
    ".ahdohpiechei.com"
  ]);
  const KNOWN_P2P_HOSTS = Object.freeze([
    "upos-sz-mirror14b.bilivideo.com"
  ]);

  function isKnownP2pHost(hostname) {
    if (KNOWN_P2P_HOSTS.indexOf(hostname) !== -1) {
      return true;
    }
    for (let i = 0; i < KNOWN_P2P_SUFFIXES.length; i += 1) {
      if (hostname.length > KNOWN_P2P_SUFFIXES[i].length &&
          hostname.indexOf(KNOWN_P2P_SUFFIXES[i]) === hostname.length - KNOWN_P2P_SUFFIXES[i].length) {
        return true;
      }
    }
    // upos-sz-302ppio / upos-sz-302kodo style hosts answer with an HTTP 302 to a
    // residential P2P node; the "302" only ever appears in that first label.
    return hostname.indexOf("upos-") === 0 && hostname.split(".")[0].indexOf("302") !== -1;
  }

  // Forward-migrate any stored config (v1 or partial) onto the current defaults.
  function normalizeConfig(config) {
    // Read the version off the raw input: the merge below backfills it from
    // DEFAULT_CONFIG, which would make every stored config look current.
    const storedVersion = config && config.schemaVersion;
    const merged = Object.assign({}, DEFAULT_CONFIG, config || {});

    // v3 widened the candidate pool to take in the overseas mirrors. The pool is
    // not user-editable, so a stored copy is only ever an older default — and
    // since a non-empty array satisfies the check below, leaving it alone would
    // pin existing installs to the mainland-only pool permanently.
    if (!(storedVersion >= 3)) {
      merged.candidatePool = CANDIDATE_POOL.slice();
    }

    // v4 stopped writing routing decisions into the config. Under auto, 0.4.x
    // pointed pcdnHost at whatever the rotation had reached and saved it with
    // the next unrelated setting, so a saved auto config can carry a host
    // nobody chose. Fixed selection is the viewer's own choice and stays. Only
    // a config that carries a version is a saved one, so a host named in a
    // partial config is never second-guessed.
    if (typeof storedVersion === "number" && storedVersion < 4 && merged.selection !== "fixed") {
      merged.pcdnHost = DEFAULT_CONFIG.pcdnHost;
    }

    if (!Array.isArray(merged.candidatePool) || merged.candidatePool.length === 0) {
      merged.candidatePool = CANDIDATE_POOL.slice();
    }
    if (merged.mode !== "bad-only" && merged.mode !== "force" && merged.mode !== "off") {
      merged.mode = DEFAULT_CONFIG.mode;
    }
    if (merged.selection !== "auto" && merged.selection !== "fixed") {
      merged.selection = DEFAULT_CONFIG.selection;
    }
    if (merged.lang !== "en" && merged.lang !== "zh") {
      merged.lang = DEFAULT_CONFIG.lang;
    }
    if (ACCENT_KEYS.indexOf(merged.accent) === -1) {
      merged.accent = DEFAULT_CONFIG.accent;
    }
    if (THEME_MODES.indexOf(merged.theme) === -1) {
      merged.theme = DEFAULT_CONFIG.theme;
    }
    merged.schemaVersion = SCHEMA_VERSION;
    return merged;
  }

  function hasBiliMediaSignal(value) {
    return typeof value === "string" &&
      (value.includes("bilivideo") ||
        value.includes("akamaized.net") ||
        value.includes("szbdyd.com") ||
        value.includes("mountaintoys") ||
        value.includes("nexusedgeio") ||
        value.includes("ahdohpiechei") ||
        value.includes("mcdn.bili") ||
        value.includes("os=mcdn") ||
        value.includes("/upgcxcode/") ||
        value.includes("/v1/resource/"));
  }

  function parseUrl(value) {
    if (!hasBiliMediaSignal(value)) {
      return null;
    }

    try {
      // Payloads occasionally carry protocol-relative URLs ("//host/path").
      const url = new URL(value.slice(0, 2) === "//" ? "https:" + value : value);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        return null;
      }
      return url;
    } catch (_) {
      return null;
    }
  }

  function isMediaUrl(url) {
    return MEDIA_PATH_RE.test(url.pathname + url.search) ||
      url.pathname.startsWith("/upgcxcode/") ||
      url.pathname.startsWith("/v1/resource/");
  }

  // Live streams (/live-bvc/ FLV & HLS) are served by a separate CDN tier — the
  // VOD upos mirrors and the MCDN proxy cannot serve them, so a host swap or
  // proxy wrap would hard-break live playback. Live PCDN is handled upstream by
  // filtering the getRoomPlayInfo host list instead (see filterLiveUrlInfo).
  function isLiveMediaUrl(url) {
    return url.pathname.indexOf("/live-bvc/") !== -1;
  }

  function isMcdnHost(hostname) {
    return /\.mcdn\.bilivideo\.(?:cn|com|net)$/i.test(hostname);
  }

  function isBiliCdnHost(hostname) {
    return hostname.endsWith(".bilivideo.com") ||
      hostname.endsWith(".bilivideo.cn") ||
      hostname.endsWith(".bilivideo.net") ||
      hostname.endsWith(".akamaized.net");
  }

  function hasNonDefaultPort(url) {
    // URL drops the port when it matches the protocol default (80/443), so any
    // remaining port string means a non-standard endpoint — a strong PCDN tell.
    return url.port !== "" && url.port !== "80" && url.port !== "443";
  }

  function hasMcdnQuery(url) {
    return url.searchParams.get("os") === "mcdn" || /(?:^|[?&])os=mcdn(?:&|$)/i.test(url.search);
  }

  // Single source of truth for "what is this host, and is it slow for us".
  // Behavior-based so renamed PCDN families (e.g. *.edge.mountaintoys.cn) are
  // caught by the port/os=mcdn heuristics without needing a hostname update.
  function classify(url, rawConfig) {
    const config = normalizeConfig(rawConfig);
    const hostname = url.hostname.toLowerCase();

    let schedulerSource = null;
    if (hostname.endsWith(".szbdyd.com")) {
      schedulerSource = cleanHost(url.searchParams.get("xy_usource") || "") || null;
    }

    const ipLike = IP_RE.test(hostname);
    const xyMcdn = XY_MCDN_RE.test(hostname);
    const mcdn = isMcdnHost(hostname);
    const akamai = hostname.endsWith(".akamaized.net");
    const portPcdn = config.portHeuristic && hasNonDefaultPort(url);
    const queryMcdn = hasMcdnQuery(url);
    const knownP2p = isKnownP2pHost(hostname);

    const isPcdn = ipLike || xyMcdn || portPcdn || queryMcdn || knownP2p;

    let kind = "unknown";
    if (schedulerSource !== null || hostname.endsWith(".szbdyd.com")) {
      kind = "scheduler";
    } else if (mcdn) {
      kind = "mcdn";
    } else if (isPcdn) {
      kind = "pcdn";
    } else if (akamai) {
      kind = "akamai";
    } else if (hostname.startsWith("upos-") || hostname.endsWith(".bilivideo.com")) {
      kind = "upos";
    }

    // Only genuinely bad hosts are "slow": P2P/PCDN families, plus Akamai when a
    // user explicitly opts in. Bilibili's overseas UPOS mirrors (mirrorcosov /
    // mirroraliov / mirrorhwov) are deliberately NOT slow — this tool is for
    // overseas viewers, and those mirrors are the geographically-correct, fast
    // hosts for them. Rewriting them to a mainland host built a thin forward
    // buffer that Safari's background-tab throttling then starved into a stall.
    const isSlow = isPcdn || (config.rewriteAkamai && akamai);

    return {
      host: hostname,
      port: url.port || "",
      kind,
      isPcdn,
      isMcdn: mcdn,
      isAkamai: akamai,
      isSlow,
      schedulerSource
    };
  }

  function cleanHost(host) {
    const trimmed = String(host || "").trim();
    return trimmed.replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
  }

  function replaceHost(url, host) {
    const next = new URL(url.toString());
    next.protocol = "https:";
    next.host = cleanHost(host);
    if (!cleanHost(host).includes(":")) {
      next.port = "";
    }
    return next.toString();
  }

  function proxyUrl(url, config) {
    const next = new URL("https://" + cleanHost(config.proxyHost) + "/");
    next.searchParams.set("url", url.toString());
    return next.toString();
  }

  function shouldProxyMcdn(verdict, url, config) {
    if (!verdict.isMcdn) {
      return false;
    }
    if (config.mcdnStrategy === "proxy-all") {
      return true;
    }
    return config.mcdnStrategy === "proxy-v1" && url.pathname.startsWith("/v1/resource/");
  }

  // The host to rewrite slow UPOS/PCDN URLs toward: the fixed server, or in
  // auto mode the default target (the page script passes it in).
  function selectTarget(config) {
    return cleanHost(config.pcdnHost) || CDN_HOSTS[0];
  }

  function isAkamaiHost(host) {
    return /\.akamaized\.net(?::\d+)?$/i.test(cleanHost(host));
  }

  function isOnHost(url, host) {
    return url.host.toLowerCase() === cleanHost(host).toLowerCase();
  }

  function rewriteUrlDetail(value, rawConfig) {
    const config = normalizeConfig(rawConfig);
    const original = String(value || "");
    const url = parseUrl(original);

    if (!config.enabled || config.mode === "off" || !url || !isMediaUrl(url) ||
        url.hostname === cleanHost(config.proxyHost)) {
      return { changed: false, original, url: original, reason: "ignored" };
    }

    if (isLiveMediaUrl(url)) {
      return { changed: false, original, url: original, reason: "live-skip" };
    }

    const verdict = classify(url, config);

    if (verdict.schedulerSource) {
      const rewritten = replaceHost(url, verdict.schedulerSource);
      return {
        changed: rewritten !== original,
        original,
        url: rewritten,
        reason: "szbdyd-source",
        targetHost: cleanHost(verdict.schedulerSource)
      };
    }

    if (shouldProxyMcdn(verdict, url, config)) {
      const rewritten = proxyUrl(url, config);
      return {
        changed: rewritten !== original,
        original,
        url: rewritten,
        reason: "mcdn-proxy",
        targetHost: cleanHost(config.proxyHost)
      };
    }

    // Force mode rewrites every bili CDN host onto the fixed server, overseas
    // mirrors included: that is what a viewer who picks one server and "all
    // video requests" asks for. Auto selection never runs in force mode; the
    // page script hands this function a bad-only config there.
    const force = config.mode === "force";
    if (verdict.isSlow || verdict.isMcdn || (force && isBiliCdnHost(url.hostname))) {
      let target = selectTarget(config);
      // Akamai serves only the URL Bilibili issued for it: a host swap keeps
      // the other host's signature and is refused with 403 (docs/vod-routing.md).
      // A URL signed for another host stays as issued, and the playurl pass
      // puts the representation's own Akamai URL first where it has one
      // (promoteIssuedAkamai). PCDN and MCDN URLs go to the default UPOS
      // target instead, which accepts their path. refusedHost marks both.
      let refusedHost;
      if (isAkamaiHost(target) && !isOnHost(url, target)) {
        refusedHost = target;
        if (!verdict.isSlow && !verdict.isMcdn) {
          return { changed: false, original, url: original, reason: "akamai-signed", refusedHost };
        }
        target = DEFAULT_CONFIG.pcdnHost;
      }
      const rewritten = replaceHost(url, target);
      const detail = {
        changed: rewritten !== original,
        original,
        url: rewritten,
        reason: verdict.isPcdn ? "pcdn-host" : (verdict.isMcdn ? "mcdn-host" : "cdn-host"),
        targetHost: target
      };
      if (refusedHost) {
        detail.refusedHost = refusedHost;
      }
      return detail;
    }

    return { changed: false, original, url: original, reason: "ok" };
  }

  function rewriteUrl(value, config) {
    return rewriteUrlDetail(value, config).url;
  }

  // Convert a transferred byte count over a duration into megabits per second.
  // Pure so the speed meter's math stays unit-tested.
  function throughputMbps(bytes, durationMs) {
    if (!(bytes > 0) || !(durationMs > 0)) {
      return 0;
    }
    return (bytes * 8 / 1e6) / (durationMs / 1000);
  }

  // Total length of a set of [start, end] intervals with overlaps merged, so
  // two segments downloaded in parallel count their shared time only once.
  function unionDurationMs(intervals) {
    if (!intervals || !intervals.length) {
      return 0;
    }
    const sorted = intervals.slice().sort(function byStart(a, b) {
      return a[0] - b[0];
    });
    let total = 0;
    let curStart = sorted[0][0];
    let curEnd = sorted[0][1];
    for (let i = 1; i < sorted.length; i += 1) {
      const s = sorted[i][0];
      const e = sorted[i][1];
      if (s > curEnd) {
        total += curEnd - curStart;
        curStart = s;
        curEnd = e;
      } else if (e > curEnd) {
        curEnd = e;
      }
    }
    total += curEnd - curStart;
    return total;
  }

  // Aggregate "active" throughput: bytes moved per second of time actually spent
  // transferring, measured over the trailing `windowMs`. Unlike dividing by
  // wall-clock, idle gaps between the player's burst downloads don't drag the
  // rate to zero — this reflects the link's real capacity. Bytes from transfers
  // straddling the window edge are prorated to the in-window fraction, and the
  // active time is the union of all transfer intervals (parallel video+audio
  // segments count their overlap once). transfers: [{ start, end, bytes }] in ms.
  function aggregateThroughput(transfers, now, windowMs) {
    if (!transfers || !transfers.length || !(windowMs > 0)) {
      return 0;
    }
    const windowStart = now - windowMs;
    let bytes = 0;
    const intervals = [];
    for (let i = 0; i < transfers.length; i += 1) {
      const tr = transfers[i];
      if (!tr || !(tr.bytes > 0) || !(tr.end > tr.start)) {
        continue;
      }
      const s = Math.max(tr.start, windowStart);
      const e = Math.min(tr.end, now);
      if (e <= s) {
        continue;
      }
      bytes += tr.bytes * ((e - s) / (tr.end - tr.start));
      intervals.push([s, e]);
    }
    return throughputMbps(bytes, unionDurationMs(intervals));
  }

  // Bare host[:port] of a URL, for diagnostics that must never carry the query
  // string — segment URLs pack the viewer's mid, buvid, IP-derived oi and signed
  // access tokens there, and the report is meant to be shared. "" on failure.
  function hostOf(value) {
    try {
      return new URL(String(value)).host;
    } catch (_) {
      return "";
    }
  }

  // Pure ranking of probed hosts. samples: [{host, ttfb:number|null,
  // mbps?:number, ok:bool}]. Healthy hosts first; failures sink to the bottom.
  //
  // Transfer rate decides when it was measured, and TTFB only breaks ties. Time
  // to first byte is mostly RTT, and on these hosts it swings about tenfold
  // between back-to-back samples of the same host — ranking on it let a mainland
  // mirror that answered headers promptly outrank an overseas one that actually
  // moves 3-4x the bytes. What a stalling player needs is sustained throughput.
  function rankHosts(samples) {
    return (samples || [])
      .slice()
      .sort(function compare(a, b) {
        const aOk = a.ok && (typeof a.mbps === "number" || typeof a.ttfb === "number");
        const bOk = b.ok && (typeof b.mbps === "number" || typeof b.ttfb === "number");
        if (aOk !== bOk) {
          return aOk ? -1 : 1;
        }
        if (!aOk) {
          return 0;
        }
        const aRate = typeof a.mbps === "number" ? a.mbps : 0;
        const bRate = typeof b.mbps === "number" ? b.mbps : 0;
        if (aRate !== bRate) {
          return bRate - aRate;
        }
        const aLat = typeof a.ttfb === "number" ? a.ttfb : Infinity;
        const bLat = typeof b.ttfb === "number" ? b.ttfb : Infinity;
        return aLat - bLat;
      })
      .map(function pickHost(sample) {
        return cleanHost(sample.host);
      });
  }

  // Where playurl payloads list a URL and its backups: DASH representations
  // carry both spellings, durl entries carry url and backup_url.
  const URL_LIST_KEYS = Object.freeze([
    ["baseUrl", "backupUrl"],
    ["base_url", "backup_url"],
    ["url", "backup_url"]
  ]);

  // With Akamai as the fixed server, a primary URL the rules would send there
  // can't be swapped onto it (rewriteUrlDetail's refusedHost). Bilibili often
  // issued the same representation an Akamai URL among its backups, though:
  // put that one first, so the player's first request reaches Akamai as
  // issued. Only a fixed server can be Akamai; auto selection hands the rules
  // a UPOS target, so the player's backup order is left alone there
  // (docs/vod-routing.md, "Not doing").
  //
  // What follows Akamai in the list depends on the mode. In force mode, the
  // other hosts' URLs go, wherever Akamai stood. That is what force mode does
  // with any other fixed server, whose backups all become that server, so a
  // failed request is retried on it. Kept as a fallback, mirrorcosov was cold
  // whenever Akamai faltered: in an Auckland session it missed the player's
  // first-byte deadline on all 4 retries it was sent, about 2 s each. In
  // bad-only mode, the primary takes the Akamai URL's place.
  function promoteIssuedAkamai(entry, config, tracker) {
    const target = selectTarget(config);
    if (!isAkamaiHost(target)) {
      return;
    }
    const force = config.mode === "force";
    const onTarget = function onTarget(candidate) {
      const url = typeof candidate === "string" ? parseUrl(candidate) : null;
      return !!url && isOnHost(url, target);
    };
    let recorded = false;
    URL_LIST_KEYS.forEach(function promote(keys) {
      const primary = entry[keys[0]];
      const backups = entry[keys[1]];
      if (typeof primary !== "string" || !Array.isArray(backups)) {
        return;
      }
      if (onTarget(primary)) {
        if (force && !backups.every(onTarget)) {
          entry[keys[1]] = backups.filter(onTarget);
          tracker.changed = true;
        }
        return;
      }
      const index = backups.findIndex(onTarget);
      if (index === -1 || !rewriteUrlDetail(primary, config).refusedHost) {
        return;
      }
      const issued = backups[index];
      // A new array: the two spellings may share one in a payload built in JS.
      let rest;
      if (force) {
        rest = backups.filter(function (candidate, i) { return i !== index && onTarget(candidate); });
      } else {
        rest = backups.slice();
        rest[index] = primary;
      }
      entry[keys[0]] = issued;
      entry[keys[1]] = rest;
      tracker.changed = true;
      if (!recorded) {
        recorded = true;
        tracker.rewrites.push({
          changed: true,
          original: primary,
          url: issued,
          reason: "akamai-promote",
          targetHost: target
        });
      }
    });
  }

  function rewriteObject(value, rawConfig, state, depth, seen) {
    const config = normalizeConfig(rawConfig);
    const tracker = state || { changed: false, rewrites: [] };
    const level = depth || 0;
    const visited = seen || new WeakSet();

    if (!config.enabled || value == null || level > config.maxDepth) {
      return value;
    }

    if (typeof value === "string") {
      const detail = rewriteUrlDetail(value, config);
      if (detail.changed) {
        tracker.changed = true;
        tracker.rewrites.push(detail);
      }
      return detail.url;
    }

    if (typeof value !== "object") {
      return value;
    }

    if (visited.has(value)) {
      return value;
    }
    visited.add(value);

    if (Array.isArray(value)) {
      for (let index = 0; index < value.length; index += 1) {
        value[index] = rewriteObject(value[index], config, tracker, level + 1, visited);
      }
      return value;
    }

    promoteIssuedAkamai(value, config, tracker);
    for (const key of Object.keys(value)) {
      value[key] = rewriteObject(value[key], config, tracker, level + 1, visited);
    }

    return value;
  }

  // Live playurl payloads (getRoomPlayInfo) don't carry full media URLs — each
  // stream/format/codec entry lists candidate hosts in url_info: [{host, extra}].
  // A host like "https://xy…xy.mcdn.bilivideo.cn:486" is a residential PCDN node;
  // slow for overseas viewers. This decides "is this live host slow" from the
  // same behavioral signals as classify(), minus the media-path requirement.
  function isSlowLiveHost(hostValue, extra, rawConfig) {
    const config = normalizeConfig(rawConfig);
    const raw = String(hostValue || "");
    let url;
    try {
      url = new URL(raw.indexOf("://") !== -1 ? raw : "https://" + raw.replace(/^\/\//, ""));
    } catch (_) {
      return false;
    }
    const hostname = url.hostname.toLowerCase();
    if (IP_RE.test(hostname) || XY_MCDN_RE.test(hostname) ||
        isMcdnHost(hostname) || isKnownP2pHost(hostname)) {
      return true;
    }
    if (config.portHeuristic && hasNonDefaultPort(url)) {
      return true;
    }
    return typeof extra === "string" && /(?:^|[?&])os=mcdn(?:&|$)/i.test(extra);
  }

  // Drop PCDN/MCDN entries from live url_info host lists, keeping the official
  // CDN entries the player can fail over to. Never removes the last usable host:
  // if every entry looks slow, the list is left untouched. Returns rewrite-shaped
  // entries ({original, url, reason}) so callers can log them like URL rewrites.
  function filterLiveUrlInfo(payload, rawConfig, depth, seen) {
    const config = normalizeConfig(rawConfig);
    const level = depth || 0;
    const visited = seen || new WeakSet();
    const result = { changed: false, rewrites: [] };

    if (!config.enabled || config.mode === "off" ||
        payload == null || typeof payload !== "object" ||
        level > config.maxDepth || visited.has(payload)) {
      return result;
    }
    visited.add(payload);

    const list = payload.url_info;
    if (Array.isArray(list) && list.length > 1 &&
        list.every(function (item) { return item && typeof item.host === "string"; })) {
      const kept = list.filter(function (item) {
        return !isSlowLiveHost(item.host, item.extra, config);
      });
      if (kept.length > 0 && kept.length < list.length) {
        list.forEach(function (item) {
          if (kept.indexOf(item) === -1) {
            result.rewrites.push({
              changed: true,
              original: item.host,
              url: kept[0].host,
              reason: "live-pcdn-filter"
            });
          }
        });
        list.length = 0;
        kept.forEach(function (item) { list.push(item); });
        result.changed = true;
      }
    }

    const keys = Array.isArray(payload)
      ? payload.map(function (_, i) { return i; })
      : Object.keys(payload);
    for (let i = 0; i < keys.length; i += 1) {
      const child = filterLiveUrlInfo(payload[keys[i]], config, level + 1, visited);
      if (child.changed) {
        result.changed = true;
        result.rewrites = result.rewrites.concat(child.rewrites);
      }
    }
    return result;
  }

  function rewriteJsonText(text, rawConfig) {
    const state = { changed: false, rewrites: [] };
    const parsed = JSON.parse(text);
    rewriteObject(parsed, rawConfig, state);

    return {
      changed: state.changed,
      text: state.changed ? JSON.stringify(parsed) : text,
      value: parsed,
      rewrites: state.rewrites
    };
  }

  return {
    SCHEMA_VERSION,
    CDN_HOSTS,
    CANDIDATE_POOL,
    ACCENT_KEYS,
    THEME_MODES,
    DEFAULT_CONFIG,
    normalizeConfig,
    hasMediaSignal: hasBiliMediaSignal,
    classify,
    isSlowLiveHost,
    filterLiveUrlInfo,
    selectTarget,
    throughputMbps,
    unionDurationMs,
    aggregateThroughput,
    hostOf,
    rankHosts,
    rewriteJsonText,
    rewriteObject,
    rewriteUrl,
    rewriteUrlDetail
  };
});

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

  // The region's record of what each host delivered (recordFragment). Each
  // video fragment the player fetched is one sample, its speed counted in a
  // half-octave bucket: under 1 Mbps, 1 to 1.41, 1.41 to 2, ... 128 and over.
  const FRAGMENT_BUCKETS = 16;
  // Only a session's first fragments from each host go in. A cold cache shows
  // there, and every session weighs the same however long it plays.
  const FRAGMENTS_PER_SESSION = 8;
  // Counts are decayed weights. A host is known with half a session's worth
  // of fragments; a session starts off the player's host only with about two
  // sessions' worth on both hosts.
  const KNOWN_FRAGMENTS = 4;
  const START_MIN_FRAGMENTS = 10;
  // A fragment is slow for a video when it arrived at under
  // SHORTFALL_RATE_FACTOR times the video's rate. A host that was slow for
  // the video in under a quarter of its fragments keeps up with it.
  const KEEPS_UP_SLOW_SHARE = 0.25;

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
  // alternative and sometimes the best. The rest go by the region's record.
  // First come the hosts whose fragments have kept up with this video
  // (fragmentStats), the least often slow first. Then the hosts without such
  // a record, by race average, with unknown hosts scored as ordinary so they
  // still get tried. Then the hosts whose fragments were too often slow. One
  // pick in five is drawn at random so the record keeps learning.
  //
  // A race fetches 768 KB on a fresh connection and mostly measures the round
  // trip. From Auckland, mirrorali is far (400 ms to the first byte) and lost
  // race after race, still downloading when a near host finished, while it
  // carried 4K video at 27 to 50 Mbps. So a host that keeps up with the video
  // doesn't sit out for losing a race.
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
  //            requiredBps, now, random }
  function pickChallengers(input) {
    const i = input || {};
    const now = i.now || 0;
    const rand = typeof i.random === "function" ? i.random : Math.random;
    const failed = i.failed || {};
    const lost = i.lost || {};
    const measured = i.measured || {};
    const issued = i.issued || [];
    const record = {};
    (i.candidates || []).forEach(function (h) {
      const s = fragmentStats(i.history, h, i.requiredBps, now);
      record[h] = s && s.weight >= KNOWN_FRAGMENTS && s.slowShare !== null ? s : null;
    });
    // 0 keeps up with this video, 1 no record, 2 too often slow for it.
    const tier = function (h) {
      return !record[h] ? 1 : record[h].slowShare < KEEPS_UP_SLOW_SHARE ? 0 : 2;
    };
    const usable = function (h) {
      return h && h !== i.current && !(failed[h] >= ERROR_LIMIT) &&
        !(issued.indexOf(h) === -1 && isSetAside(i.history, h, now));
    };
    const resting = function (h) {
      return !!(lost[h] && now - lost[h] < LOST_RACE_REST_MS) && tier(h) !== 0;
    };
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
      return (failedLately(a) - failedLately(b)) || (tier(a) - tier(b)) ||
        (tier(a) === 0 ? record[a].slowShare - record[b].slowShare : 0) ||
        (score(b) - score(a)) || (notIssued(a) - notIssued(b)) || (overseas(a) - overseas(b));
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

  // What each host delivered to the player, per region: one sample per video
  // fragment, whoever sent the request there and why (the player's first
  // choice, its own failover after a timeout, a switch or a retry of ours).
  // The speed is the fragment's bytes over the time from sending the request
  // to its end, first byte included. A fragment the player didn't get (it
  // failed, timed out or was ended stuck) counts as 0: the player throws away
  // what arrived and asks again. From Auckland, a mirrorcosov fragment timed
  // out with 8.8 MB in, which by its bytes read as 14.5 Mbps, fast enough for
  // the 10.2 Mbps video it stalled. Kept apart from race samples, which fetch
  // 768 KB on a fresh connection and mostly measure the round trip. Same
  // three-day half-life.
  // A fragment's speed doesn't depend on who moved the video, which a count
  // of sessions it was moved off did (docs/vod-routing.md, Decisions).
  function recordFragment(history, host, mbps, now) {
    const h = history && typeof history === "object" ? history : {};
    h.hosts = h.hosts || {};
    const rec = h.hosts[host] || { mbps: 0, n: 0, at: now };
    const prev = rec.delivered && Array.isArray(rec.delivered.w) && rec.delivered.w.length === FRAGMENT_BUCKETS ? rec.delivered : null;
    const decay = prev ? Math.pow(0.5, Math.max(0, now - prev.at) / HISTORY_HALF_LIFE_MS) : 0;
    const w = [];
    for (let b = 0; b < FRAGMENT_BUCKETS; b += 1) {
      w.push(prev ? prev.w[b] * decay : 0);
    }
    w[bucketOf(mbps)] += 1;
    rec.delivered = { w: w.map(function (x) { return Math.round(x * 1000) / 1000; }), at: now };
    h.hosts[host] = rec;
    return h;
  }

  function bucketOf(mbps) {
    return mbps >= 1 ? Math.min(FRAGMENT_BUCKETS - 1, 1 + Math.floor(2 * Math.log2(mbps) + 1e-9)) : 0;
  }

  // Bucket b holds speeds from bucketFloor(b) to bucketFloor(b + 1).
  function bucketFloor(b) {
    return b <= 0 ? 0 : Math.pow(2, (b - 1) / 2);
  }

  // The part of bucket b below mbps, reading the bucket as spread evenly over
  // its log range (the first, under 1 Mbps, evenly over its range).
  function partBelow(b, mbps) {
    const lo = bucketFloor(b);
    if (b === FRAGMENT_BUCKETS - 1) {
      return 0;
    }
    const hi = bucketFloor(b + 1);
    if (mbps >= hi) {
      return 1;
    }
    if (mbps <= lo) {
      return 0;
    }
    return b === 0 ? mbps / hi : 2 * Math.log2(mbps / lo);
  }

  // The speed below which a share q of the record lies.
  function quantile(w, total, q) {
    let below = 0;
    for (let b = 0; b < w.length; b += 1) {
      if (w[b] > 0 && below + w[b] >= q * total) {
        const part = (q * total - below) / w[b];
        if (b === 0) {
          return part;
        }
        return b === FRAGMENT_BUCKETS - 1 ? bucketFloor(b) : bucketFloor(b) * Math.pow(2, part / 2);
      }
      below += w[b];
    }
    return bucketFloor(FRAGMENT_BUCKETS - 1);
  }

  // A host's fragment record now: its decayed weight, the share of its
  // fragments that were slow for a video needing needBps (null without a
  // rate), and its median speed. null when there is no record.
  function fragmentStats(history, host, needBps, now) {
    const f = history && history.hosts && history.hosts[host] && history.hosts[host].delivered;
    if (!f || !Array.isArray(f.w) || f.w.length !== FRAGMENT_BUCKETS) {
      return null;
    }
    const total = f.w.reduce(function (a, x) { return a + x; }, 0);
    if (!(total > 0)) {
      return null;
    }
    let slowShare = null;
    if (needBps > 0) {
      const slowBelow = SHORTFALL_RATE_FACTOR * needBps / 1e6;
      let below = 0;
      for (let b = 0; b < FRAGMENT_BUCKETS; b += 1) {
        below += f.w[b] * partBelow(b, slowBelow);
      }
      slowShare = below / total;
    }
    return {
      weight: total * Math.pow(0.5, Math.max(0, (now || f.at) - f.at) / HISTORY_HALF_LIFE_MS),
      slowShare,
      medianMbps: quantile(f.w, total, 0.5)
    };
  }

  // A session starts on the host the player was sent to, and the
  // first-fragment check and races move it if it is slow. From Auckland, the
  // player is sent to mirrorcosov in most sessions, which carries 8 to 19
  // Mbps: enough for a 6.6 Mbps video, too little for anything over about
  // 10, where the video was moved off it in every session, often after a
  // stall. So a session starts on the other host Bilibili issued for it when
  // the region's record says, for this video's rate:
  //   - the player's host was slow in at least a quarter of its fragments;
  //   - the other host was slow in at most half as many;
  //   - both records hold about two sessions' worth of fragments.
  // The record is in fragments, so the choice depends on the video: a host
  // too slow for 4K may be fine for 720P.
  //
  // Only issued hosts: their URLs are Bilibili's own, so the first request
  // can't be refused for a borrowed signature; pool mirrors come in through
  // races. Once the player's host stops getting sessions its record fades,
  // and within a few days it starts one again and is measured afresh.
  //   input: { assigned, issued, requiredBps, history, now }
  //   returns { host, fromSlow, toSlow } or null
  function pickStart(input) {
    const i = input || {};
    const from = fragmentStats(i.history, i.assigned, i.requiredBps, i.now);
    if (!(i.requiredBps > 0) || !from || from.weight < START_MIN_FRAGMENTS ||
        from.slowShare < KEEPS_UP_SLOW_SHARE) {
      return null;
    }
    let best = null;
    (i.issued || []).forEach(function (h) {
      const s = h === i.assigned || isSetAside(i.history, h, i.now) ? null
        : fragmentStats(i.history, h, i.requiredBps, i.now);
      if (s && s.weight >= START_MIN_FRAGMENTS && s.slowShare <= from.slowShare / 2 &&
          (!best || s.slowShare < best.toSlow)) {
        best = { host: h, fromSlow: from.slowShare, toSlow: s.slowShare };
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
    FRAGMENTS_PER_SESSION,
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
    recordFragment,
    fragmentStats,
    recordFailure,
    fetchOutcome,
    recordOutcome,
    surveyTargets,
    SET_ASIDE_MS,
    SET_ASIDE_MAX_MS,
    describeHost
  };
});

(function installBiliAccelerator(root) {
  "use strict";

  const core = root.BiliAcceleratorCore;
  const routing = root.BiliAcceleratorRouting;
  if (!core || !routing || root.__BILI_ACCELERATOR_INSTALLED__) {
    return;
  }
  root.__BILI_ACCELERATOR_INSTALLED__ = true;

  const VERSION = "0.5.1";
  const STORAGE_KEY = "biliAccelerator.config.v2";
  const LEGACY_KEY = "biliAccelerator.config.v1";
  // Per-host history of measured delivery, per region. It only orders the
  // hosts a race tries; nothing is ever picked from it without a race.
  const HISTORY_PREFIX = "biliAccelerator.hosts.v1.";
  // Rankings cached by 0.4.x. Nothing reads them any more.
  const LEGACY_RANK_PREFIX = "biliAccelerator.rank.";
  const BUTTON_ID = "bili-accelerator-button";
  const PANEL_ID = "bili-accelerator-panel";
  const IMMERSED_CLASS = "ba-immersed";
  const LIFTED_CLASS = "ba-lifted";
  const REVEAL_HOTZONE = 150;
  const REVEAL_TIMEOUT = 2600;
  const STALL_GRACE_MS = 2500;
  // A wait for data that starts this soon after a seek belongs to the seek.
  const SEEK_WAIT_MS = 1500;
  const ENGINE_TICK_MS = 500;
  // After a synthetic timeout the player retries the same range at once. If
  // no retry shows up this soon, the technique isn't working in this browser
  // and the page stops using it.
  const RETRY_WINDOW_MS = 3000;
  // A request that fails on the active host sends its retry elsewhere for this
  // long, so taking over routing never disables the player's own failover.
  const AVOID_MS = 3000;
  // Video fragments the region's record and the session trace take: init and
  // index segments are a few KB and say nothing about a host's speed.
  const FRAGMENT_MIN_BYTES = 128 * 1024;
  const TRACE_LENGTH = 80;
  // The region's record is saved at most this often while a video plays, and
  // when the page goes.
  const HISTORY_SAVE_MS = 10000;
  const MANUAL_SPACING_MS = 10000;
  const VERDICT_NOTE_MS = 12000;
  const MAX_SESSIONS = 4;
  // Once a day per region, while a video plays with a healthy buffer, the
  // engine checks that each pool mirror answers at all from this network.
  const SURVEY_INTERVAL_MS = 24 * 60 * 60 * 1000;
  const SURVEY_BYTES = 64 * 1024;
  const SURVEY_AFTER_MS = 30000;
  const SURVEY_MIN_BUFFER_S = 20;

  const nativeJsonParse = JSON.parse;
  const nativeFetch = root.fetch;
  const NativeXHR = root.XMLHttpRequest;

  let immersive = false;
  let revealTimer = null;
  let playerObserver = null;
  let observedContainer = null;
  let watchedVideo = null;
  let stallTimer = null;
  let lastSeekAt = null;       // when the viewer last moved the playhead
  let waitingSince = null;     // when the current wait for data began

  const state = {
    rewrites: [],
    rewriteCount: 0,
    lastSource: "",
    status: "idle",
    stalls: 0,
    seekStalls: 0,
    switches: 0,
    races: 0,
    p2pBlocked: 0,
    // Distinct P2P/PCDN hosts kept out of playback, for the panel's count.
    p2pAvoided: {},
    installedAt: new Date().toISOString()
  };

  // ---- config -------------------------------------------------------------

  function loadConfig() {
    try {
      const stored = root.localStorage.getItem(STORAGE_KEY) ||
        root.localStorage.getItem(LEGACY_KEY);
      return core.normalizeConfig(stored ? JSON.parse(stored) : null);
    } catch (_) {
      return core.normalizeConfig();
    }
  }

  let config = loadConfig();

  function saveConfig(nextConfig) {
    config = core.normalizeConfig(nextConfig);
    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (_) {
      // storage may be unavailable; in-memory config still applies.
    }
  }

  // ---- panel appearance ---------------------------------------------------

  // Accent presets keyed by core.ACCENT_KEYS. `hex` is the primary accent,
  // `strong` the pressed/hover shade, `gradA`/`gradB` the ⚡ toggle gradient.
  const ACCENT_PRESETS = {
    bili:     { hex: "#00aeec", strong: "#0091cc", gradA: "#00b5f5", gradB: "#0091cc" },
    teal:     { hex: "#0d9488", strong: "#0b7d73", gradA: "#14b8a6", gradB: "#0b7d73" },
    emerald:  { hex: "#10b981", strong: "#0e9d6e", gradA: "#25c894", gradB: "#0e9d6e" },
    violet:   { hex: "#7c5cff", strong: "#6544e0", gradA: "#8f74ff", gradB: "#6544e0" },
    pink:     { hex: "#fb7299", strong: "#e85d86", gradA: "#ff86ab", gradB: "#e85d86" },
    sunset:   { hex: "#f97316", strong: "#db5f0c", gradA: "#ff8a3d", gradB: "#db5f0c" },
    graphite: { hex: "#46566a", strong: "#33404f", gradA: "#556579", gradB: "#33404f" }
  };

  // Header theme-toggle glyphs; swapped by updateAppearanceControls per resolved theme.
  const SUN_SVG = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-13a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1Zm0 14a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1ZM4 12a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1Zm14 0a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1ZM6.3 6.3a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4Zm9.3 9.3a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4Zm1.4-9.3a1 1 0 0 1 0 1.4l-.7.7a1 1 0 1 1-1.4-1.4l.7-.7a1 1 0 0 1 1.4 0ZM7.7 15.6a1 1 0 0 1 0 1.4l-.7.7a1 1 0 0 1-1.4-1.4l.7-.7a1 1 0 0 1 1.4 0Z\"/></svg>";
  const MOON_SVG = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z\"/></svg>";

  // Surface tokens per resolved theme; the accent tokens are layered on top.
  const SURFACES = {
    light: {
      "--ba-surface": "rgba(255,255,255,.97)", "--ba-card": "#ffffff",
      "--ba-border": "#e5eaf0", "--ba-border-in": "#d5dde5",
      "--ba-ink": "#17202a", "--ba-ink-strong": "#111827", "--ba-ink-mid": "#46515c",
      "--ba-ink-soft": "#6b7785", "--ba-ink-faint": "#8a95a1",
      "--ba-dot-bg": "#eef2f6", "--ba-dot": "#9aa6b2",
      "--ba-good-bg": "#e6f8ee", "--ba-good": "#19a974",
      "--ba-warn-bg": "#fff4e0", "--ba-warn": "#e8910c",
      "--ba-slider-off": "#c9d3dd", "--ba-panel-shadow": "rgba(21,32,43,.24)",
      "--ba-chevron": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%236b7785' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")"
    },
    dark: {
      "--ba-surface": "rgba(22,26,32,.975)", "--ba-card": "#1c222b",
      "--ba-border": "#2b323d", "--ba-border-in": "#38414d",
      "--ba-ink": "#e8edf2", "--ba-ink-strong": "#f4f7fa", "--ba-ink-mid": "#b9c3ce",
      "--ba-ink-soft": "#93a0ac", "--ba-ink-faint": "#6f7b87",
      "--ba-dot-bg": "#262d37", "--ba-dot": "#6f7b87",
      "--ba-good-bg": "rgba(25,169,116,.16)", "--ba-good": "#2ed3a0",
      "--ba-warn-bg": "rgba(232,145,12,.16)", "--ba-warn": "#f0a838",
      "--ba-slider-off": "#3a434f", "--ba-panel-shadow": "rgba(0,0,0,.5)",
      "--ba-chevron": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%2393a0ac' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")"
    }
  };

  // The speed canvas can't cheaply read CSS vars per frame, so applyTheme caches
  // the values it needs: accent for the line/fill, card for the endpoint halo.
  const speedPaint = { accent: "#00aeec", accentRgb: "0,174,236", card: "#ffffff" };

  function resolveTheme() {
    if (config.theme === "light" || config.theme === "dark") {
      return config.theme;
    }
    try {
      return root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark" : "light";
    } catch (_) {
      return "light";
    }
  }

  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(",");
  }

  // Push the resolved accent + surface onto the shadow host as CSS custom
  // properties; the panel styles read them through var(). Custom properties
  // inherit across the shadow boundary, so setting them on the host is enough.
  function applyTheme() {
    const host = document.getElementById(BUTTON_ID);
    if (!host) {
      return;
    }
    const accent = ACCENT_PRESETS[config.accent] || ACCENT_PRESETS.bili;
    const surface = SURFACES[resolveTheme()] || SURFACES.light;
    Object.keys(surface).forEach(function (name) {
      host.style.setProperty(name, surface[name]);
    });
    const rgb = hexToRgb(accent.hex);
    host.style.setProperty("--ba-accent", accent.hex);
    host.style.setProperty("--ba-accent-strong", accent.strong);
    host.style.setProperty("--ba-grad-a", accent.gradA);
    host.style.setProperty("--ba-grad-b", accent.gradB);
    host.style.setProperty("--ba-accent-shadow", "rgba(" + rgb + ",.42)");
    speedPaint.accent = accent.hex;
    speedPaint.accentRgb = rgb;
    speedPaint.card = surface["--ba-card"];
    drawSpeed();
    updateAppearanceControls();
  }

  function watchSystemTheme() {
    try {
      const mq = root.matchMedia("(prefers-color-scheme: dark)");
      const onChange = function () {
        if (config.theme === "system") {
          applyTheme();
        }
      };
      if (typeof mq.addEventListener === "function") {
        mq.addEventListener("change", onChange);
      } else if (typeof mq.addListener === "function") {
        mq.addListener(onChange);
      }
    } catch (_) {
      // matchMedia unavailable — system theme just won't live-update.
    }
  }

  // A two-option sliding toggle (the header language + theme pills share it).
  // Both cells are equal width, so the 50%-wide thumb slides exactly one cell.
  // Mounts with the active index already set, so it never animates on first
  // paint — only later taps slide. options: [{ html, value, label }].
  function createSegToggle(id, options, activeIndex, onSelect) {
    const seg = document.createElement("div");
    seg.className = "ba-seg";
    seg.id = id;
    seg.dataset.active = String(activeIndex);
    const thumb = document.createElement("span");
    thumb.className = "ba-seg-thumb";
    seg.appendChild(thumb);
    options.forEach(function (opt, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ba-seg-opt";
      btn.innerHTML = opt.html;
      btn.setAttribute("aria-pressed", i === activeIndex ? "true" : "false");
      if (opt.label) {
        btn.title = opt.label;
        btn.setAttribute("aria-label", opt.label);
      }
      btn.addEventListener("click", function () { onSelect(opt.value, i); });
      seg.appendChild(btn);
    });
    return seg;
  }

  function setSegActive(seg, index) {
    if (!seg) {
      return;
    }
    seg.dataset.active = String(index);
    seg.querySelectorAll(".ba-seg-opt").forEach(function (opt, i) {
      opt.setAttribute("aria-pressed", i === index ? "true" : "false");
    });
  }

  function regionKey() {
    try {
      return (Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown") +
        "|" + (root.navigator && root.navigator.language || "");
    } catch (_) {
      return "unknown";
    }
  }

  function loadHistory() {
    try {
      const raw = root.localStorage.getItem(HISTORY_PREFIX + regionKey());
      const parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== "object" || !parsed.hosts || typeof parsed.hosts !== "object") {
        return { hosts: {} };
      }
      // Records of earlier test builds, under names nothing reads any more:
      // carried (builds 6 to 12, per session) and frag (build 13, which took
      // a failed fragment at what had arrived, and hover previews too).
      Object.keys(parsed.hosts).forEach(function (host) {
        if (parsed.hosts[host] && typeof parsed.hosts[host] === "object") {
          delete parsed.hosts[host].carried;
          delete parsed.hosts[host].frag;
        }
      });
      return parsed;
    } catch (_) {
      return { hosts: {} };
    }
  }

  function saveHistory() {
    try {
      engine.savedAt = nowMs();
      root.localStorage.setItem(HISTORY_PREFIX + regionKey(), JSON.stringify(engine.history));
    } catch (_) {
      // best effort; history only orders race contenders.
    }
  }

  function dropLegacyRankings() {
    try {
      const store = root.localStorage;
      const doomed = [];
      for (let i = 0; i < store.length; i += 1) {
        const key = store.key(i);
        if (key && key.indexOf(LEGACY_RANK_PREFIX) === 0) {
          doomed.push(key);
        }
      }
      doomed.forEach(function (key) { store.removeItem(key); });
    } catch (_) {}
  }

  // ---- rewrite plumbing ---------------------------------------------------

  const P2P_REASONS = ["pcdn-host", "mcdn-host", "mcdn-proxy", "szbdyd-source", "live-pcdn-filter", "pcdn-promote"];

  function record(rewrites, source) {
    if (!rewrites || rewrites.length === 0) {
      return;
    }
    state.lastSource = source;
    state.rewriteCount += rewrites.length;
    rewrites.forEach(function mapRewrite(item) {
      // Keep only bare host + reason — never the full media URL. Segment URLs
      // carry the viewer's mid, buvid, IP-derived oi and signed tokens, and the
      // diagnostics report is built to be pasted into public issues. Redacting
      // here (not just at display) means those tokens never persist in memory.
      const fromHost = core.hostOf(item.original);
      if (fromHost && P2P_REASONS.indexOf(item.reason) !== -1) {
        state.p2pAvoided[fromHost] = true;
      }
      const entry = {
        at: new Date().toISOString(),
        source,
        reason: item.reason,
        fromHost,
        toHost: core.hostOf(item.url)
      };
      // One playurl rewrites every representation the same way; a run of
      // identical entries is one line with a count, so the report shows what
      // happened instead of fifteen copies of it.
      const last = state.rewrites[state.rewrites.length - 1];
      if (last && last.source === entry.source && last.reason === entry.reason &&
          last.fromHost === entry.fromHost && last.toHost === entry.toHost) {
        last.count = (last.count || 1) + 1;
        last.at = entry.at;
      } else {
        state.rewrites.push(entry);
      }
    });
    state.rewrites = state.rewrites.slice(-50);
    if (state.status === "idle") {
      state.status = "smooth";
    }
    renderStatus();
  }

  // The config the per-URL rules run with. Fixed selection uses the settings as
  // saved. Auto selection only keeps P2P, PCDN and MCDN off playback: which
  // healthy host serves the video is the routing engine's call, made from
  // measurements, so force mode, the Akamai rewrite and a saved target host
  // don't apply there.
  function rewriteConfig() {
    if (config.selection !== "auto") {
      return config;
    }
    return Object.assign({}, config, {
      mode: config.mode === "off" ? "off" : "bad-only",
      rewriteAkamai: false,
      pcdnHost: core.DEFAULT_CONFIG.pcdnHost
    });
  }

  function isUsableUrl(value) {
    try {
      const url = new URL(value);
      const verdict = core.classify(url, config);
      return !verdict.isPcdn && !verdict.isMcdn && verdict.kind !== "scheduler";
    } catch (_) {
      return false;
    }
  }

  // When Bilibili hands out a PCDN node as a representation's base URL and a
  // proper CDN URL as its backup, use the backup: it is issued, signed for its
  // own host, and needs no host swap. The player's own filterPdn does the same
  // under some conditions.
  function promoteIssued(payload, tracker) {
    if (config.selection !== "auto" || !config.enabled || config.mode === "off") {
      return;
    }
    routing.dashContainers(payload).forEach(function (dash) {
      ["video", "audio"].forEach(function (kind) {
        (Array.isArray(dash[kind]) ? dash[kind] : []).forEach(function (entry) {
          if (!entry || typeof entry !== "object") {
            return;
          }
          const baseKey = typeof entry.baseUrl === "string" ? "baseUrl" : "base_url";
          const backupKey = baseKey === "baseUrl" ? "backupUrl" : "backup_url";
          const base = entry[baseKey];
          const backups = Array.isArray(entry[backupKey]) ? entry[backupKey] : [];
          if (typeof base !== "string" || isUsableUrl(base)) {
            return;
          }
          const index = backups.findIndex(function (u) { return typeof u === "string" && isUsableUrl(u); });
          if (index === -1) {
            return;
          }
          const promoted = backups[index];
          entry[baseKey] = promoted;
          entry[backupKey] = backups.slice(0, index).concat(backups.slice(index + 1));
          tracker.changed = true;
          tracker.rewrites.push({ changed: true, original: base, url: promoted, reason: "pcdn-promote" });
        });
      });
    });
  }

  // Every playurl goes through the same steps, in this order: the engine reads
  // the URLs as issued, a PCDN base gives way to an issued backup, and then the
  // per-URL rules run.
  function rewritePlayurl(payload, tracker) {
    ingestPlayurl(payload);
    promoteIssued(payload, tracker);
    return core.rewriteObject(payload, rewriteConfig(), tracker);
  }

  function rewritePayload(payload, source) {
    const tracker = { changed: false, rewrites: [] };
    try {
      const rewritten = rewritePlayurl(payload, tracker);
      record(tracker.rewrites, source);
      filterLivePcdn(rewritten, source);
      return rewritten;
    } catch (error) {
      console.warn("[BiliAccelerator] rewrite failed", error);
      return payload;
    }
  }

  // Live playurl payloads list candidate hosts (url_info) instead of full URLs;
  // drop the PCDN/MCDN entries so the live player only ever dials official CDN.
  function filterLivePcdn(payload, source) {
    try {
      const filtered = core.filterLiveUrlInfo(payload, config);
      if (filtered.changed) {
        record(filtered.rewrites, source);
      }
    } catch (_) {
      // never let live filtering break payload delivery.
    }
  }

  // Quick check on a response body: does it plausibly carry media URLs?
  // Broader than "bilivideo" so renamed PCDN payloads aren't skipped.
  function bodyHasSignal(text) {
    return typeof text === "string" &&
      (text.indexOf("bilivideo") !== -1 ||
        text.indexOf("mcdn") !== -1 ||
        text.indexOf("upgcxcode") !== -1 ||
        text.indexOf("os=mcdn") !== -1 ||
        text.indexOf("akamaized") !== -1);
  }

  // Where one outgoing media request goes: the per-URL rules first (P2P,
  // PCDN, MCDN; in fixed mode also the fixed host), then, in auto mode, the
  // routing engine once it has taken over this video.
  function routeRequestUrl(rawUrl) {
    if (!core.hasMediaSignal(rawUrl)) {
      return rawUrl;
    }
    let url = rawUrl;
    try {
      const detail = core.rewriteUrlDetail(rawUrl, rewriteConfig());
      if (detail.changed) {
        record([detail], "segment");
        url = detail.url;
      }
    } catch (_) {
      return rawUrl;
    }
    try {
      return engineRoute(url);
    } catch (_) {
      return url;
    }
  }

  // ---- interception -------------------------------------------------------

  function isInterestingFetch(input) {
    const url = requestUrlOf(input);
    return typeof url === "string" &&
      (url.includes("/x/player") ||
        url.includes("/pgc/player") ||
        url.includes("playurl") ||
        url.includes("getRoomPlayInfo") ||
        url.includes("bilivideo"));
  }

  function patchJsonParse() {
    JSON.parse = function patchedJsonParse(text) {
      const parsed = nativeJsonParse.apply(this, arguments);
      if (config.enabled && bodyHasSignal(text)) {
        return rewritePayload(parsed, "JSON.parse");
      }
      return parsed;
    };
  }

  function requestUrlOf(input) {
    if (typeof input === "string") {
      return input;
    }
    if (input && typeof input.href === "string") {
      return input.href; // URL instance
    }
    if (input && typeof input.url === "string") {
      return input.url; // Request instance
    }
    return null;
  }

  function patchFetch() {
    if (!nativeFetch) {
      return;
    }
    root.fetch = function patchedFetch(input, init) {
      let args = arguments;
      const reqUrl = requestUrlOf(input);
      const isMedia = !!reqUrl && core.hasMediaSignal(reqUrl);
      if (config.enabled && isMedia) {
        const swapped = routeRequestUrl(reqUrl);
        if (swapped !== reqUrl) {
          // string and URL inputs can be replaced by the string directly; only a
          // Request needs to be rebuilt to preserve its init options.
          input = (typeof input === "string" || typeof input.href === "string")
            ? swapped
            : new Request(swapped, input);
          args = [input, init];
        }
      }

      return nativeFetch.apply(this, args).then(function handleResponse(response) {
        if (!config.enabled) {
          return response;
        }
        const contentType = response.headers && response.headers.get("content-type");
        const isBinary = !contentType ||
          (!contentType.includes("json") && !contentType.includes("text"));

        // Never clone or consume media bodies here. In particular, Safari may
        // throttle the page-world reader after a tab is backgrounded; teeing the
        // player's response for the optional speed graph can then interfere with
        // MSE playback. XHR transfers are still measured below, and fetch-based
        // playback falls back to the buffer-ahead graph.
        if (isMedia && isBinary) {
          return response;
        }

        if (!isInterestingFetch(args[0]) || isBinary) {
          return response;
        }
        return response.clone().text().then(function rewriteText(text) {
          if (!bodyHasSignal(text)) {
            return response;
          }
          let parsed;
          const tracker = { changed: false, rewrites: [] };
          let live = { changed: false, rewrites: [] };
          try {
            parsed = nativeJsonParse(text);
            rewritePlayurl(parsed, tracker);
            live = core.filterLiveUrlInfo(parsed, config);
          } catch (_) {
            return response;
          }
          if (!tracker.changed && !live.changed) {
            return response;
          }
          record(tracker.rewrites, "fetch");
          record(live.rewrites, "fetch");
          const headers = new Headers(response.headers);
          headers.delete("content-length");
          return new Response(JSON.stringify(parsed), {
            status: response.status,
            statusText: response.statusText,
            headers
          });
        }).catch(function ignore() {
          return response;
        });
      });
    };
  }

  // XHR was the biggest coverage gap in v0.1.x: quality switches and some
  // playurl paths use it. Rewrite the request URL on open() and the JSON body
  // on load() via a responseText/response shim.
  function patchXHR() {
    if (!NativeXHR) {
      return;
    }
    const open = NativeXHR.prototype.open;
    const send = NativeXHR.prototype.send;
    const setRequestHeader = NativeXHR.prototype.setRequestHeader;

    NativeXHR.prototype.open = function patchedOpen(method, url) {
      // Reopening ends whatever the object was doing, a split included.
      if (this.__baSplit) {
        this.__baSplit.detach();
      }
      const urlStr = typeof url === "string"
        ? url
        : (url && typeof url.href === "string" ? url.href : "");
      let finalUrl = url;
      if (config.enabled && urlStr && core.hasMediaSignal(urlStr)) {
        finalUrl = routeRequestUrl(urlStr);
      }
      this.__baAccel = {
        url: urlStr,
        finalUrl: typeof finalUrl === "string" ? finalUrl : urlStr,
        range: null,
        method: String(method || "GET").toUpperCase(),
        async: arguments.length < 3 || arguments[2] !== false
      };
      return open.apply(this, [method, finalUrl].concat([].slice.call(arguments, 2)));
    };

    // The player sends its byte range as a header; the engine needs it to know
    // which fragment a request carries and how big it is.
    if (typeof setRequestHeader === "function") {
      NativeXHR.prototype.setRequestHeader = function patchedSetRequestHeader(name, value) {
        if (this.__baAccel && /^range$/i.test(String(name))) {
          this.__baAccel.range = String(value);
        }
        return setRequestHeader.apply(this, arguments);
      };
    }

    NativeXHR.prototype.send = function patchedSend() {
      const xhr = this;
      const meta = xhr.__baAccel || {};
      const isMedia = typeof meta.url === "string" && core.hasMediaSignal(meta.url);
      const interesting = typeof meta.url === "string" &&
        (meta.url.includes("playurl") || meta.url.includes("/x/player") ||
          meta.url.includes("/pgc/player") || meta.url.includes("getRoomPlayInfo") ||
          isMedia);

      // Count downloaded bytes for media segments (free via loadend.loaded) and
      // time send→loadend as the transfer duration for the throughput window.
      let req = null;
      if (config.enabled && isMedia) {
        const startTs = nowMs();
        xhr.addEventListener("loadend", function onLoadEnd(event) {
          if (event && typeof event.loaded === "number") {
            recordTransfer(startTs, nowMs(), event.loaded);
          }
        });
        // The same request, as the routing engine sees it. Listeners only:
        // the player's own handlers are properties and stay untouched.
        try {
          req = beginRequest(xhr, meta);
        } catch (_) {
          req = null;
        }
        if (req) {
          xhr.addEventListener("progress", function onProgress(event) {
            if (event && typeof event.loaded === "number") {
              noteProgress(req, event.loaded);
            }
          });
          xhr.addEventListener("abort", function onAbort() { req.aborted = true; });
          xhr.addEventListener("timeout", function onTimeout() { req.timedOut = true; });
          xhr.addEventListener("loadend", function onEnd(event) {
            endRequest(req, xhr.status, event && typeof event.loaded === "number" ? event.loaded : 0);
          });
        }
      }

      if (config.enabled && interesting) {
        xhr.addEventListener("load", function onLoad() {
          try {
            const ct = xhr.getResponseHeader && xhr.getResponseHeader("content-type");
            if (ct && !ct.includes("json") && !ct.includes("text")) {
              return;
            }
            const text = xhr.responseText;
            if (!bodyHasSignal(text)) {
              return;
            }
            const parsed = nativeJsonParse(text);
            const tracker = { changed: false, rewrites: [] };
            rewritePlayurl(parsed, tracker);
            const live = core.filterLiveUrlInfo(parsed, config);
            if (!tracker.changed && !live.changed) {
              return;
            }
            const rewrittenText = JSON.stringify(parsed);
            const shim = {
              configurable: true,
              get: function () { return rewrittenText; }
            };
            try { Object.defineProperty(xhr, "responseText", shim); } catch (_) {}
            try {
              Object.defineProperty(xhr, "response", {
                configurable: true,
                get: function () {
                  return xhr.responseType === "json" ? parsed : rewrittenText;
                }
              });
            } catch (_) {}
            record(tracker.rewrites, "xhr");
            record(live.rewrites, "xhr");
          } catch (_) {
            // leave the original response intact on any failure.
          }
        });
      }
      if (req && splitFragment(xhr, meta, req, send, arguments)) {
        return undefined;
      }
      return send.apply(this, arguments);
    };
  }

  // ---- parallel fragments ---------------------------------------------------
  //
  // A request's speed is capped per request, not by the line or the route.
  // Measured from Auckland at the evening peak in China, on ranges no cache
  // held: one request for 8 MB ran at 22 Mbps from Akamai and 14-29 from
  // mirrorali, while the two halves of the same 8 MB fetched at once ran at
  // 43-47 and 38-54, each half keeping the single-request rate. So a large
  // fragment goes out as two half-ranges to the URL the player's request was
  // going to anyway, and the player gets one response, as if its own request
  // had delivered it. Halves on two different hosts were slower: an even
  // split waits for the slower half.
  //
  // The player's own request goes out instead if nothing has answered 206
  // yet when a half fails. Once a half is delivering, one that breaks is
  // fetched again from where it stopped; a second failure is a network
  // error, which the player retries as it would its own.
  const SPLIT_MIN_BYTES = 1024 * 1024;
  const SPLIT_PARTS = 2;
  const SPLIT_PROGRESS_MS = 50;
  // The player asking again this soon for a fragment a split delivered, or a
  // half refused where a whole request works, says splitting isn't working
  // here. Twice, and the page stops splitting.
  const SPLIT_SUSPECT_MS = 10000;
  const SPLIT_SUSPECT_LIMIT = 2;
  const SPLIT_RECENT = 8;

  function canSplit(xhr, meta) {
    if (!config.enabled || !config.parallelFetch || engine.split.disabled ||
        typeof nativeFetch !== "function" || typeof AbortController !== "function" ||
        typeof xhr.dispatchEvent !== "function") {
      return false;
    }
    if (meta.method !== "GET" || meta.async === false || xhr.responseType !== "arraybuffer" || !isPlayerPage()) {
      return false;
    }
    let path = "";
    try {
      path = new URL(meta.finalUrl || meta.url, root.location.href).pathname;
    } catch (_) {
      return false;
    }
    const range = routing.parseRange(meta.range);
    return /\.m4s$/i.test(path) && !!range && range.length >= SPLIT_MIN_BYTES;
  }

  function noteSplitSuspect(reason) {
    engine.split.suspect += 1;
    if (engine.split.suspect >= SPLIT_SUSPECT_LIMIT && !engine.split.disabled) {
      engine.split.disabled = reason;
    }
  }

  function noteSplitRecent(entry) {
    entry.at = new Date().toISOString();
    engine.split.recent.push(entry);
    if (engine.split.recent.length > SPLIT_RECENT) {
      engine.split.recent.splice(0, engine.split.recent.length - SPLIT_RECENT);
    }
  }

  // Takes the player's request over and returns true, or leaves it alone.
  function splitFragment(xhr, meta, req, nativeSend, sendArgs) {
    const slot = req.key + "|" + req.start;
    const deliveredAt = engine.split.delivered[slot];
    if (deliveredAt !== undefined) {
      delete engine.split.delivered[slot];
      if (nowMs() - deliveredAt < SPLIT_SUSPECT_MS) {
        noteSplitSuspect("asked-again");
        return false;
      }
    }
    if (!canSplit(xhr, meta)) {
      return false;
    }
    const url = meta.finalUrl || meta.url;
    const range = routing.parseRange(meta.range);
    const total = range.length;
    const data = new Uint8Array(total);
    req.split = true;
    const size = Math.ceil(total / SPLIT_PARTS);
    const parts = [];
    for (let from = 0; from < total; from += size) {
      parts.push({
        from, to: Math.min(total, from + size) - 1, got: 0, ctl: null,
        startedAt: 0, firstByteAt: null, doneAt: null, answered: false, done: false, retried: false
      });
    }
    // waiting: nothing answered yet · streaming: the player sees a response
    // · closed: delivered, failed or aborted · native: handed back
    const em = {
      phase: "waiting", readyState: 1, status: 0, statusText: "", response: null, responseURL: "",
      headers: null, loaded: 0, progressAt: -Infinity, progressTimer: null, timeoutTimer: null,
      startedAt: nowMs()
    };
    const saved = {};

    function shadow(name, desc) {
      saved[name] = Object.getOwnPropertyDescriptor(xhr, name) || null;
      Object.defineProperty(xhr, name, Object.assign({ configurable: true }, desc));
    }
    function restore() {
      Object.keys(saved).forEach(function (name) {
        try {
          if (saved[name]) {
            Object.defineProperty(xhr, name, saved[name]);
          } else {
            delete xhr[name];
          }
        } catch (_) {}
      });
      if (xhr.__baSplit === handle) {
        xhr.__baSplit = null;
      }
    }
    function clearTimers() {
      if (em.progressTimer) {
        clearTimeout(em.progressTimer);
        em.progressTimer = null;
      }
      if (em.timeoutTimer) {
        clearTimeout(em.timeoutTimer);
        em.timeoutTimer = null;
      }
    }
    function stopParts() {
      parts.forEach(function (part) {
        if (part.ctl) {
          try { part.ctl.abort(); } catch (_) {}
        }
      });
    }
    function live() {
      return em.phase === "waiting" || em.phase === "streaming";
    }
    function fire(type, loaded, failed) {
      let event = null;
      try {
        event = type === "readystatechange"
          ? new Event(type)
          : new ProgressEvent(type, failed
            ? { lengthComputable: false, loaded: 0, total: 0 }
            : { lengthComputable: true, loaded: loaded, total: total });
      } catch (_) {
        event = null;
      }
      if (event) {
        try { xhr.dispatchEvent(event); } catch (_) {}
      }
    }
    // A request that ends without a response: error, abort or timeout.
    function endWithout(type) {
      em.phase = "closed";
      clearTimers();
      stopParts();
      em.status = 0;
      em.response = null;
      em.readyState = 4;
      fire("readystatechange");
      fire(type, 0, true);
      fire("loadend", 0, true);
    }
    function progress(force) {
      if (em.phase !== "streaming") {
        return;
      }
      const now = nowMs();
      if (!force && now - em.progressAt < SPLIT_PROGRESS_MS) {
        if (!em.progressTimer) {
          em.progressTimer = setTimeout(function () {
            em.progressTimer = null;
            progress(true);
          }, SPLIT_PROGRESS_MS);
        }
        return;
      }
      if (em.progressTimer) {
        clearTimeout(em.progressTimer);
        em.progressTimer = null;
      }
      em.progressAt = now;
      fire("progress", em.loaded);
      em.readyState = 3;
      fire("readystatechange");
    }
    function respond(response) {
      em.phase = "streaming";
      em.headers = response.headers;
      em.responseURL = response.url || url;
      em.statusText = response.statusText || "";
      em.status = 206;
      em.readyState = 2;
      fire("readystatechange");
      if (em.loaded > 0) {
        progress(true);
      }
    }
    function finish() {
      if (em.phase !== "streaming" || !parts.every(function (p) { return p.done; })) {
        return;
      }
      em.phase = "closed";
      clearTimers();
      em.response = data.buffer;
      fire("progress", total);
      em.readyState = 4;
      fire("readystatechange");
      fire("load", total);
      fire("loadend", total);
      const now = nowMs();
      engine.split.fragments += 1;
      engine.split.delivered[slot] = now;
      Object.keys(engine.split.delivered).forEach(function (key) {
        if (now - engine.split.delivered[key] >= SPLIT_SUSPECT_MS) {
          delete engine.split.delivered[key];
        }
      });
      noteSplitRecent({
        host: hostOfUrl(url),
        kb: Math.round(total / 1024),
        mbps: round1(total * 8 / Math.max(1, now - em.startedAt) / 1000),
        parts: parts.map(function (p) {
          return {
            mbps: round1((p.to - p.from + 1) * 8 / Math.max(1, p.doneAt - p.startedAt) / 1000),
            firstByteMs: p.firstByteAt ? Math.round(p.firstByteAt - p.startedAt) : null,
            retried: p.retried || undefined
          };
        })
      });
    }
    // Before anything answered, the player's own request goes out instead,
    // as if nothing had happened. A refusal it then gets past was ours.
    function handBack(reason, refused) {
      em.phase = "native";
      clearTimers();
      stopParts();
      restore();
      engine.split.fellBack += 1;
      noteSplitRecent({ host: hostOfUrl(url), handedBack: reason });
      if (refused) {
        xhr.addEventListener("loadend", function onWholeEnd() {
          xhr.removeEventListener("loadend", onWholeEnd);
          if (xhr.status === 206 || xhr.status === 200) {
            noteSplitSuspect("half-refused");
          }
        });
      }
      try { nativeSend.apply(xhr, sendArgs); } catch (_) {}
    }
    function partFailed(part, reason, refused) {
      if (!live()) {
        return;
      }
      if (part.ctl) {
        try { part.ctl.abort(); } catch (_) {}
      }
      if (em.phase === "waiting") {
        handBack(reason, refused);
        return;
      }
      if (!part.retried) {
        part.retried = true;
        engine.split.retries += 1;
        fetchPart(part);
        return;
      }
      // The other half answered 206 from the same URL.
      if (refused) {
        noteSplitSuspect("half-refused");
      }
      engine.split.failed += 1;
      noteSplitRecent({ host: hostOfUrl(url), failed: reason });
      endWithout("error");
    }
    function fetchPart(part) {
      const ctl = new AbortController();
      part.ctl = ctl;
      if (!part.startedAt) {
        part.startedAt = nowMs();
      }
      const start = range.start + part.from + part.got;
      const end = range.start + part.to;
      nativeFetch.call(root, url, {
        method: "GET",
        mode: "cors",
        credentials: xhr.withCredentials ? "include" : "same-origin",
        headers: { Range: "bytes=" + start + "-" + end },
        signal: ctl.signal
      }).then(function (response) {
        if (!live()) {
          try { ctl.abort(); } catch (_) {}
          return null;
        }
        const length = Number(response.headers && response.headers.get("content-length"));
        if (response.status !== 206 || (length > 0 && length !== end - start + 1) ||
            !response.body || typeof response.body.getReader !== "function") {
          partFailed(part, "status " + response.status, true);
          return null;
        }
        part.answered = true;
        if (em.phase === "waiting") {
          respond(response);
        }
        const reader = response.body.getReader();
        function pump() {
          return reader.read().then(function (chunk) {
            if (!live()) {
              try { reader.cancel(); } catch (_) {}
              return null;
            }
            if (chunk.done) {
              if (part.from + part.got !== part.to + 1) {
                partFailed(part, "short", false);
                return null;
              }
              part.done = true;
              part.doneAt = nowMs();
              finish();
              return null;
            }
            const bytes = chunk.value;
            if (bytes && bytes.length) {
              if (part.from + part.got + bytes.length > part.to + 1) {
                try { reader.cancel(); } catch (_) {}
                partFailed(part, "long", true);
                return null;
              }
              data.set(bytes, part.from + part.got);
              part.got += bytes.length;
              if (!part.firstByteAt) {
                part.firstByteAt = nowMs();
              }
              em.loaded += bytes.length;
              progress(false);
            }
            return pump();
          });
        }
        return pump();
      }).then(null, function (error) {
        partFailed(part, String((error && error.name) || "network"), false);
      });
    }
    function abort() {
      if (em.phase === "closed") {
        // A finished request reset by abort(): no events.
        em.readyState = 0;
        em.status = 0;
        em.response = null;
        return;
      }
      if (!live()) {
        return;
      }
      endWithout("abort");
      em.readyState = 0;
    }
    function getResponseHeader(name) {
      if (!em.headers || em.readyState < 2 || em.status === 0) {
        return null;
      }
      const key = String(name || "").toLowerCase();
      if (key === "content-length") {
        return String(total);
      }
      if (key === "content-range") {
        const value = em.headers.get("content-range");
        const size = /\/(\d+|\*)\s*$/.exec(value || "");
        return value ? "bytes " + range.start + "-" + range.end + "/" + (size ? size[1] : "*") : null;
      }
      return em.headers.get(key);
    }
    function getAllResponseHeaders() {
      if (!em.headers || em.readyState < 2 || em.status === 0) {
        return "";
      }
      const lines = [];
      try {
        em.headers.forEach(function (value, name) {
          const key = String(name).toLowerCase();
          if (key !== "content-length" && key !== "content-range") {
            lines.push(key + ": " + value);
          }
        });
      } catch (_) {}
      lines.push("content-length: " + total);
      const contentRange = getResponseHeader("content-range");
      if (contentRange) {
        lines.push("content-range: " + contentRange);
      }
      return lines.join("\r\n") + "\r\n";
    }
    const handle = {
      // open() again: the request ends without events.
      detach: function () {
        if (live()) {
          em.phase = "closed";
        }
        clearTimers();
        stopParts();
        restore();
      }
    };

    try {
      shadow("readyState", { get: function () { return em.readyState; } });
      shadow("status", { get: function () { return em.status; } });
      shadow("statusText", { get: function () { return em.statusText; } });
      shadow("response", { get: function () { return em.readyState === 4 ? em.response : null; } });
      shadow("responseURL", { get: function () { return em.responseURL; } });
      shadow("abort", { writable: true, value: abort });
      shadow("getResponseHeader", { writable: true, value: getResponseHeader });
      shadow("getAllResponseHeaders", { writable: true, value: getAllResponseHeaders });
    } catch (_) {
      restore();
      return false;
    }
    xhr.__baSplit = handle;
    const timeoutMs = Number(xhr.timeout) || 0;
    if (timeoutMs > 0) {
      em.timeoutTimer = setTimeout(function () {
        em.timeoutTimer = null;
        if (live()) {
          endWithout("timeout");
        }
      }, timeoutMs);
    }
    // A real send() fires loadstart before it returns. If the request is
    // handed back, the player's own send() fires a second one.
    fire("loadstart", 0);
    parts.forEach(fetchPart);
    return true;
  }

  function patchGlobalPlayInfo(name) {
    let currentValue;
    const existing = Object.getOwnPropertyDescriptor(root, name);
    if (existing && existing.configurable === false) {
      return;
    }
    if (existing && "value" in existing) {
      currentValue = rewritePayload(existing.value, name);
    }
    try {
      Object.defineProperty(root, name, {
        configurable: true,
        enumerable: true,
        get: function () { return currentValue; },
        set: function (value) { currentValue = rewritePayload(value, name); }
      });
    } catch (_) {
      if (root[name]) {
        root[name] = rewritePayload(root[name], name);
      }
    }
  }

  // ---- optional P2P / bandwidth guard ------------------------------------

  function installP2PGuard() {
    if (!config.p2pGuard) {
      return;
    }
    // Stub Bilibili's P2P SDK entry points so the player never boots the
    // PCDN/seeder mesh (same surface MBGTEB neutralizes). Instances only need
    // an `on` no-op to satisfy the player's wiring code.
    function NoopSdk() {}
    NoopSdk.prototype.on = function () {};
    ["PCDNLoader", "BPP2PSDK", "SeederSDK"].forEach(function (name) {
      try {
        Object.defineProperty(root, name, {
          configurable: false,
          writable: false,
          value: NoopSdk
        });
      } catch (_) {
        // already defined and frozen; ignore.
      }
    });
    ["RTCPeerConnection", "webkitRTCPeerConnection", "mozRTCPeerConnection"].forEach(function (name) {
      try {
        const Blocked = function BlockedRTCPeerConnection() {
          state.p2pBlocked += 1;
          renderStatus();
          throw new DOMException("Blocked by Bilibili Accelerator", "NotAllowedError");
        };
        Object.defineProperty(root, name, {
          configurable: false,
          writable: false,
          value: Blocked
        });
      } catch (_) {
        // some environments freeze these; ignore.
      }
    });
  }

  // ---- VOD routing --------------------------------------------------------
  //
  // docs/vod-routing.md has the measurements behind this. The player is a
  // dash.js fork that already fails over between the URLs it was issued, but
  // only on errors and timeouts. It can't see a host that answers at once and
  // then delivers below the stream's bitrate, which is what an overseas edge
  // does while it relays a file it hasn't cached. So the engine watches the
  // player's own fragment downloads; when the host can't keep up it races two
  // alternatives on the bytes the player needs next, routes the rest of the
  // video to the winner, and stays there. A single fragment that hangs on a
  // host that has been keeping up is retried on the winner, and the video
  // stays put.

  const engine = {
    sessions: new Map(),        // cid -> session, one per video on the page
    current: null,              // the session whose video fragments came last
    history: loadHistory(),
    savedAt: 0,
    synthetic: { used: 0, disabled: false, pending: null, noRetry: 0 },
    hiddenSince: null,
    hiddenSpans: [],
    stalling: false,
    timer: null,
    rendered: "",
    surveying: false,
    leaving: false,             // the page is being unloaded
    // Fragments fetched as two halves (see "parallel fragments").
    split: {
      fragments: 0, fellBack: 0, retries: 0, failed: 0, suspect: 0,
      disabled: null,           // why splitting stopped on this page, if it did
      delivered: {},            // "file|start" -> when a split delivered it
      recent: []
    }
  };

  // Whether a failed fetch says anything about the host. Leaving the page
  // cancels every request in flight, and a hidden tab is throttled; either
  // way the failure is the browser's. In an Auckland session, four mainland
  // mirrors that are slow from there, not dead, failed with no response within
  // 1.8 s of a reachability check, most likely cut off by the move to the next
  // video. They were set aside for a day, while the one that had answered
  // went on to carry that video at 39 Mbps.
  function failuresCount() {
    return !engine.leaving && !document.hidden;
  }

  function autoRouting() {
    return config.enabled && config.mode !== "off" && config.selection === "auto";
  }

  // Races need Auto-switch on and a real player page. Hover previews on the
  // home page load playurls too, and racing for a muted thumbnail would only
  // cost bandwidth.
  function switchingAllowed() {
    return autoRouting() && config.stallRecovery && isPlayerPage();
  }

  function isPlayerPage() {
    let path = "";
    try {
      path = root.location.pathname || new URL(root.location.href).pathname;
    } catch (_) {
      path = "";
    }
    return /^\/(?:video|bangumi\/play|list|medialist\/play|festival|cheese\/play)\//.test(path || "");
  }

  function newSession(cid) {
    return {
      cid,
      table: { cid, reps: {} },
      requiredBps: 0,
      assigned: null,        // the host the player used first
      started: null,         // { from, to, ... }: started off the player's host (routing.pickStart)
      startChecked: false,
      onPlayerPage: false,   // only these sessions go into the region's record
      firstVideoAt: null,    // when the player first asked for a video fragment
      lastHost: null,        // the host of the latest video request
      active: null,          // where the engine routes; null leaves the player's URLs alone
      fallback: null,
      avoid: null,
      detour: null,          // { host, until }: a stuck fragment's retry, while the video stays
      lastVideoKey: null,
      ends: {},              // file -> end of the last completed video range
      hosts: {},
      requested: {},         // "file|start" -> seen, to tell a retry from a first attempt
      inflight: [],
      racing: null,
      nextRaceAt: 0,
      cooldownMs: 0,
      manualAt: -Infinity,
      failed: {},            // host -> { count, at }: failed requests (routing.failedNow)
      lost: {},
      measured: {},
      errorLog: [],          // the latest failed requests, for the report
      trace: [],             // the latest video fragments, for the report (noteFragment)
      races: [],
      switches: [],
      stalls: 0,
      seekStalls: 0,
      verdict: null
    };
  }

  function sessionFor(cid) {
    let session = engine.sessions.get(cid);
    if (!session) {
      session = newSession(cid);
      engine.sessions.set(cid, session);
      if (engine.sessions.size > MAX_SESSIONS) {
        const oldest = engine.sessions.keys().next().value;
        if (engine.sessions.get(oldest) !== engine.current) {
          engine.sessions.delete(oldest);
        }
      }
    }
    return session;
  }

  // Every DASH playurl the page receives, before anything is rewritten: the
  // issued URLs are what reaches Akamai at all, and what a host swap borrows
  // its signature from.
  function ingestPlayurl(payload) {
    if (!config.enabled || !payload || typeof payload !== "object") {
      return;
    }
    let table = null;
    try {
      table = routing.buildTable(payload, isUsableUrl);
    } catch (_) {
      table = null;
    }
    if (!table || !table.cid) {
      return;
    }
    const session = sessionFor(table.cid);
    // A refresh of the same video brings fresh signatures; take them.
    Object.keys(table.reps).forEach(function (key) {
      session.table.reps[key] = table.reps[key];
    });
  }

  function hostStats(session, host) {
    if (!session.hosts[host]) {
      session.hosts[host] = {
        est: routing.createEstimator(), requests: 0, bytes: 0, errors: [], ttfbs: [],
        recorded: 0          // fragments in the region's record this session
      };
    }
    return session.hosts[host];
  }

  function hostOfUrl(value) {
    try {
      return new URL(value, root.location.href).host.toLowerCase();
    } catch (_) {
      return "";
    }
  }

  function beginRequest(xhr, meta) {
    const url = meta.finalUrl || meta.url;
    const key = routing.fileKey(url);
    const cid = routing.cidOf(key);
    if (!key || !cid || String(url).indexOf("/live-bvc/") !== -1) {
      return null;
    }
    const session = sessionFor(cid);
    const rep = session.table.reps[key];
    const kind = rep ? rep.kind : (routing.AUDIO_ID_RE.test(routing.repIdOf(key) || "") ? "audio" : "video");
    const range = routing.parseRange(meta.range);
    const start = range ? range.start : 0;
    const slot = key + "|" + start;
    const req = {
      xhr,
      session,
      key,
      kind,
      host: hostOfUrl(url),
      bps: rep ? rep.bandwidth : 0,
      start,
      end: range && !isNaN(range.end) ? range.end : NaN,
      total: range && range.length > 0 ? range.length : NaN,
      startedAt: nowMs(),
      firstByteAt: null,
      loaded: 0,
      samples: [],
      retry: !!session.requested[slot],
      handed: false,
      raced: false,
      aborted: false,
      ended: false
    };
    session.requested[slot] = true;
    const pending = engine.synthetic.pending;
    if (pending && pending.slot === slot) {
      engine.synthetic.pending = null;
    }
    if (kind === "video") {
      // Nothing to watch until a video fragment is actually requested.
      startEngine();
      engine.current = session;
      session.lastVideoKey = key;
      session.lastHost = req.host;
      if (!session.assigned) {
        session.assigned = req.host;
      }
      if (session.firstVideoAt === null) {
        session.firstVideoAt = req.startedAt;
        // A hover preview's small fragments measure the round trip more than
        // the host, so only a video page's sessions go into the region's record.
        session.onPlayerPage = isPlayerPage();
      }
      if (rep && rep.bandwidth > session.requiredBps) {
        session.requiredBps = rep.bandwidth;
      }
      session.inflight.push(req);
    }
    return req;
  }

  function noteProgress(req, loaded) {
    const now = nowMs();
    if (!req.firstByteAt && loaded > 0) {
      req.firstByteAt = now;
    }
    req.loaded = loaded;
    req.samples.push([now, loaded]);
    if (req.samples.length > 60) {
      req.samples.splice(0, req.samples.length - 60);
    }
  }

  function endRequest(req, status, loaded) {
    const session = req.session;
    req.ended = true;
    const index = session.inflight.indexOf(req);
    if (index !== -1) {
      session.inflight.splice(index, 1);
    }
    const now = nowMs();
    if (req.handed) {
      // Ended stuck by a race (handTimeout): it counts at what it delivered.
      noteFragment(req, now, req.loaded, "hung");
      return;
    }
    // The player cancels fragments it no longer needs (a seek, a quality
    // change), which says nothing about the host. It also aborts a request
    // that got no first byte within its ~2 s deadline, and that one does.
    const missedDeadline = req.aborted && !req.firstByteAt && now - req.startedAt >= 1800;
    if (req.aborted && !missedDeadline) {
      return;
    }
    const stats = hostStats(session, req.host);
    stats.requests += 1;
    if (missedDeadline || !((status === 200 || status === 206) && loaded > 0)) {
      stats.errors.push(now);
      // An error or a timeout reports 0 bytes in its events, whatever had
      // arrived; the request's own progress says how far it got.
      const got = Math.max(loaded || 0, req.loaded || 0);
      const what = missedDeadline ? "no-first-byte"
        : req.timedOut ? "timeout" : status ? "http-" + status : got > 0 ? "broken" : "network";
      noteFailed(session, req.host, now, what, {
        ms: Math.round(now - req.startedAt),
        kb: got > 0 ? Math.round(got / 1024) : undefined,
        split: req.split || undefined
      });
      noteFragment(req, now, got, what);
      engine.history = routing.recordFailure(engine.history, req.host, Date.now());
      if (session.active && req.host === session.active) {
        session.avoid = { host: req.host, until: now + AVOID_MS };
      }
      return;
    }
    stats.bytes += loaded;
    // An init or index segment is a few KB and says nothing about throughput.
    if (loaded >= 128 * 1024) {
      session.measured[req.host] = true;
    }
    if (req.firstByteAt) {
      stats.ttfbs.push(req.firstByteAt - req.startedAt);
      if (stats.ttfbs.length > 30) {
        stats.ttfbs.shift();
      }
    }
    noteFragment(req, now, loaded, "ok");
    if (req.kind === "video") {
      if (!overlapsHidden(req.startedAt, now)) {
        stats.est.sample(now - req.startedAt, loaded);
      }
      if (!isNaN(req.end)) {
        session.ends[req.key] = Math.max(session.ends[req.key] == null ? -1 : session.ends[req.key], req.end);
      }
    }
  }

  // One video fragment, finished, failed or ended stuck, into the session's
  // trace and the region's record (routing.recordFragment). The record takes
  // a finished fragment at the speed it was delivered and any other at 0. It
  // takes only the first fragments from each host in a session, and only from
  // videos the viewer watches, while visible: a hidden tab or a page being
  // left measures the browser, not the host. The player's cancellations (a
  // seek, a quality change) never get here.
  function noteFragment(req, now, bytes, what) {
    const session = req.session;
    const size = req.total > 0 ? req.total : bytes;
    if (req.kind !== "video" || !(size >= FRAGMENT_MIN_BYTES)) {
      return;
    }
    const ms = Math.max(1, now - req.startedAt);
    const stats = hostStats(session, req.host);
    const counted = session.onPlayerPage && hasAudio(session) && !engine.leaving &&
      !overlapsHidden(req.startedAt, now) && stats.recorded < routing.FRAGMENTS_PER_SESSION;
    session.trace.push({
      t: req.startedAt - session.firstVideoAt, host: req.host, kb: Math.round((bytes || 0) / 1024),
      ms: Math.round(ms), what, split: !!req.split, needBps: req.bps, counted
    });
    if (session.trace.length > TRACE_LENGTH) {
      session.trace.shift();
    }
    if (!counted) {
      return;
    }
    stats.recorded += 1;
    const mbps = what === "ok" ? (bytes || 0) * 8 / ms / 1000 : 0;
    engine.history = routing.recordFragment(engine.history, req.host, mbps, Date.now());
    if (now - engine.savedAt >= HISTORY_SAVE_MS) {
      saveHistory();
    }
  }

  // A hover preview is muted: its playurl has no audio. On a video page the
  // recommendations beside the player preview on hover too, with 360P
  // fragments of a few hundred KB, whose speed is mostly round trip. From
  // Auckland, one made mirrorcosov look too slow for a 7.7 Mbps video.
  function hasAudio(session) {
    const reps = session.table.reps;
    return Object.keys(reps).some(function (key) { return reps[key].kind === "audio"; });
  }

  // A transfer that overlapped a hidden period measured the browser's
  // background throttling, not the host.
  function overlapsHidden(from, to) {
    if (engine.hiddenSince !== null && to > engine.hiddenSince) {
      return true;
    }
    return engine.hiddenSpans.some(function (span) { return from < span[1] && to > span[0]; });
  }

  function engineRoute(url) {
    if (!autoRouting()) {
      return url;
    }
    const key = routing.fileKey(url);
    const session = key ? engine.sessions.get(routing.cidOf(key)) : null;
    const rep = session ? session.table.reps[key] : null;
    if (!rep) {
      return url;
    }
    // A stuck fragment is being retried on the host that won its race. The
    // player sends the retry to the next URL in its own list, so for these few
    // seconds everything goes there, whatever host the request names.
    if (session.detour && nowMs() < session.detour.until) {
      return routing.urlFor(rep, session.detour.host) || url;
    }
    if (!session.active && !session.startChecked && rep.kind === "video") {
      startOffAssigned(session, rep, url);
    }
    if (!session.active) {
      return url;
    }
    let target = session.active;
    // The active host just failed a request: its retry goes to the runner-up,
    // or where the player sends it, as the player's own failover would.
    if (session.avoid && session.avoid.host === target && nowMs() < session.avoid.until) {
      target = session.fallback;
    }
    return (target && routing.urlFor(rep, target)) || url;
  }

  // The first video request of a session: start it on another issued host
  // if the region's record says the player's is too often slow for this
  // video (routing.pickStart).
  function startOffAssigned(session, rep, url) {
    session.startChecked = true;
    const assigned = hostOfUrl(url);
    const pick = routing.pickStart({
      assigned,
      issued: rep.issued,
      requiredBps: rep.bandwidth,
      history: engine.history,
      now: Date.now()
    });
    if (!pick || !routing.urlFor(rep, pick.host)) {
      return;
    }
    session.assigned = assigned;
    session.active = pick.host;
    session.started = {
      from: assigned, to: pick.host, needMbps: round1(rep.bandwidth / 1e6),
      fromSlow: round2(pick.fromSlow), toSlow: round2(pick.toSlow)
    };
  }

  function bufferAhead() {
    try {
      const video = watchedVideo;
      if (!video || !video.buffered) {
        return 0;
      }
      const t = video.currentTime;
      for (let i = 0; i < video.buffered.length; i += 1) {
        if (video.buffered.start(i) <= t + 0.3 && video.buffered.end(i) > t) {
          return video.buffered.end(i) - t;
        }
      }
    } catch (_) {}
    return 0;
  }

  function startEngine() {
    if (!engine.timer && typeof setInterval === "function") {
      engine.timer = setInterval(engineTick, ENGINE_TICK_MS);
    }
  }

  function engineTick() {
    const now = nowMs();
    const pending = engine.synthetic.pending;
    if (pending && now > pending.deadline) {
      // The player didn't retry the range it was handed a timeout for. Stop
      // doing that on this page; switches still apply to later requests.
      engine.synthetic.pending = null;
      engine.synthetic.disabled = true;
      engine.synthetic.noRetry += 1;
    }
    const session = engine.current;
    if (session && !document.hidden && switchingAllowed() && !session.racing &&
        now >= session.nextRaceAt && session.switches.length < routing.MAX_SWITCHES) {
      const host = session.active || session.lastHost;
      if (host) {
        const stats = hostStats(session, host);
        const verdict = routing.evaluate({
          now,
          requiredBps: session.requiredBps,
          bufferAheadS: bufferAhead(),
          // Only requests on the host the video is on say anything about it. A
          // retry sent elsewhere for a moment is left to the player's own timeouts.
          inflight: session.inflight.filter(function (r) {
            return r.kind === "video" && !r.handed && !r.raced && r.host === host;
          })
            .map(function (r) {
              return {
                total: r.total, loaded: r.loaded, startedAt: r.startedAt, firstByteAt: r.firstByteAt,
                rateBps: routing.recentRate(r.samples, now, 1000), ref: r
              };
            }),
          estimateBps: stats.est.estimate(),
          measuredBytes: stats.est.bytes(),
          measuredMs: stats.est.ms(),
          recentErrors: recentErrors(stats, now)
        });
        if (verdict) {
          startRace(session, verdict.trigger, verdict.req ? verdict.req.ref : null);
        }
      }
    }
    if (session && !session.racing) {
      maybeSurvey(session, now);
    }
    refreshStatus();
  }

  // Which pool mirrors answer at all from this network differs by country
  // and provider: from one, a mirror doesn't resolve, refuses a swapped
  // signature with 403, or sends nothing within the race timeout. Races
  // learn that too, but only by spending a stall on it. So once a day per
  // region, after the video has played for a while with a healthy buffer,
  // fetch 64 KB of the current file from each pool mirror not already set
  // aside, all at once. Hosts that fail are set aside for the region
  // (routing.recordOutcome) and races stop trying them. 64 KB is mostly
  // round trip, so this says whether a host answers, never how fast it is:
  // no speed sample is kept, and races still decide between the hosts left.
  function maybeSurvey(session, now) {
    if (engine.surveying || !autoRouting() || !isPlayerPage() || document.hidden ||
        typeof nativeFetch !== "function" || session.firstVideoAt === null ||
        now - session.firstVideoAt < SURVEY_AFTER_MS) {
      return false;
    }
    const wall = Date.now();
    if (wall - (engine.history.surveyedAt || 0) < SURVEY_INTERVAL_MS || bufferAhead() < SURVEY_MIN_BUFFER_S) {
      return false;
    }
    const rep = session.lastVideoKey ? session.table.reps[session.lastVideoKey] : null;
    if (!rep) {
      return false;
    }
    const hosts = routing.surveyTargets(rep, config.candidatePool, engine.history, wall);
    const previousCheck = engine.history.surveyedAt || 0;
    engine.history.surveyedAt = wall;
    if (!hosts.length) {
      saveHistory();
      return false;
    }
    engine.surveying = true;
    const checks = hosts.map(function (host) {
      const r = { host, ok: false, status: 0, bytes: 0, ms: 0, timedOut: false, cut: false };
      const ctl = typeof AbortController === "function" ? new AbortController() : null;
      const t0 = nowMs();
      const timer = setTimeout(function () {
        r.timedOut = true;
        try { if (ctl) { ctl.abort(); } } catch (_) {}
      }, routing.RACE_TIMEOUT_MS);
      return fetchRange(routing.urlFor(rep, host), 0, SURVEY_BYTES - 1, ctl, function (bytes) {
        r.bytes = bytes;
      }).then(function (res) {
        r.status = res.status;
        r.bytes = res.bytes;
        r.ok = (res.status === 206 || res.status === 200) && res.bytes > 0;
      }, function () {}).then(function () {
        clearTimeout(timer);
        r.ms = nowMs() - t0;
        return r;
      });
    });
    Promise.all(checks).then(function (results) {
      const at = Date.now();
      // Interrupted by leaving or hiding the page: keep what answered, drop
      // the failures, and let the next page check again.
      const trusted = failuresCount();
      results.forEach(function (r) {
        const outcome = routing.fetchOutcome(r);
        if (outcome && (trusted || outcome === "ok" || outcome === "slow")) {
          engine.history = routing.recordOutcome(engine.history, r.host, outcome, at);
        }
      });
      if (!trusted) {
        engine.history.surveyedAt = previousCheck;
      }
      engine.history.lastCheck = {
        at,
        interrupted: !trusted,
        hosts: results.map(function (r) {
          return { host: r.host, outcome: routing.fetchOutcome(r), status: r.status, ms: Math.round(r.ms) };
        })
      };
      engine.surveying = false;
      saveHistory();
    });
    return true;
  }

  function noteFailed(session, host, now, what, detail) {
    const f = session.failed[host] || { count: 0, at: now };
    f.count += 1;
    f.at = now;
    session.failed[host] = f;
    logError(session, host, what, detail);
  }

  function logError(session, host, what, detail) {
    session.errorLog.push(Object.assign({ at: new Date().toISOString(), host, what }, detail || {}));
    if (session.errorLog.length > 12) {
      session.errorLog.shift();
    }
  }

  // Errors within the window, or only those before a given time.
  function recentErrors(stats, now, before) {
    return stats.errors.filter(function (t) {
      return now - t < routing.ERROR_WINDOW_MS && !(t >= before);
    }).length;
  }

  function startRace(session, trigger, stuckReq) {
    if (typeof nativeFetch !== "function") {
      return false;
    }
    const key = stuckReq ? stuckReq.key : session.lastVideoKey;
    const rep = key ? session.table.reps[key] : null;
    const current = session.active || session.lastHost;
    if (!rep || !current) {
      return false;
    }
    if (stuckReq && trigger === "stuck") {
      // Its bytes are raced once; after that the player's timeouts have it.
      stuckReq.raced = true;
    }
    const start = stuckReq ? stuckReq.start : (session.ends[key] != null ? session.ends[key] + 1 : NaN);
    if (!(start >= 0)) {
      return false;
    }
    let end = start + routing.RACE_BYTES - 1;
    if (stuckReq && stuckReq.end >= start) {
      end = Math.min(end, stuckReq.end);
    }
    const wall = Date.now();
    const now = nowMs();
    const challengers = routing.pickChallengers({
      candidates: routing.candidatesFor(rep, config.candidatePool),
      current,
      issued: rep.issued,
      measured: session.measured,
      failed: routing.failedNow(session.failed, now),
      lost: session.lost,
      history: engine.history,
      requiredBps: session.requiredBps,
      now: wall
    });
    let currentRate = 0;
    if (trigger !== "errors") {
      currentRate = stuckReq
        ? (stuckReq.loaded > 0 ? 8000 * stuckReq.loaded / Math.max(1, now - stuckReq.startedAt) : 0)
        : (hostStats(session, current).est.estimate() || 0);
    }
    const contenders = challengers.map(function (host) { return { host, url: routing.urlFor(rep, host) }; })
      .filter(function (c) { return c.url; });
    // A manual test with no measurement of the current host yet races it as
    // well, so every host is compared on the same bytes.
    const currentUrl = routing.urlFor(rep, current);
    if (trigger === "manual" && !(currentRate > 0) && currentUrl && contenders.length) {
      contenders.push({ host: current, url: currentUrl, incumbent: true });
    }
    if (!contenders.length) {
      concludeRace(session, trigger, [], currentRate, end - start + 1, current, null);
      return false;
    }
    session.racing = {
      trigger,
      compared: contenders.length + (contenders.some(function (c) { return c.incumbent; }) ? 0 : 1)
    };
    state.races += 1;
    renderStatus();
    runRace(contenders, start, end, function (late) {
      learnFromRace(session, late, true);
    }).then(function (results) {
      concludeRace(session, trigger, results, currentRate, end - start + 1, current, stuckReq);
    }, function () {
      session.racing = null;
    });
    return true;
  }

  // Fetch the same bytes from every contender at once and decide as soon as
  // the outcome is known: when the first challenger finishes, or, if the
  // current host is racing too, when it finishes or has taken SWITCH_GAIN
  // times the winner's time without finishing. Contenders still running then
  // get another second so their numbers reach history, and are cancelled.
  function runRace(contenders, start, end, onLate) {
    const expected = end - start + 1;
    return new Promise(function (resolve) {
      const t0 = nowMs();
      const results = contenders.map(function (c) {
        return { host: c.host, incumbent: !!c.incumbent, ok: false, status: 0, bytes: 0, ms: 0, cut: false, settled: false };
      });
      const incumbent = results.filter(function (r) { return r.incumbent; })[0] || null;
      const controllers = [];
      let left = results.length;
      let decided = false;
      let decideTimer = null;
      let cutTimer = null;
      let pendingAtDecision = [];
      const snapshot = function () { return results.map(function (r) { return Object.assign({}, r); }); };
      function decide() {
        if (decided) {
          return;
        }
        decided = true;
        if (decideTimer) {
          clearTimeout(decideTimer);
        }
        if (incumbent && !incumbent.settled) {
          incumbent.ms = nowMs() - t0;
        }
        pendingAtDecision = results.filter(function (r) { return !r.settled; }).map(function (r) { return r.host; });
        resolve(snapshot());
        cutTimer = setTimeout(function () {
          results.forEach(function (r, i) {
            if (!r.settled) {
              r.cut = true;
              try { if (controllers[i]) { controllers[i].abort(); } } catch (_) {}
            }
          });
        }, 1000);
      }
      function settle(i) {
        const r = results[i];
        r.settled = true;
        left -= 1;
        if (!decided) {
          if (r.incumbent || (r.ok && !incumbent)) {
            decide();
          } else if (r.ok && !decideTimer) {
            decideTimer = setTimeout(decide, Math.max(0, r.ms * routing.SWITCH_GAIN - (nowMs() - t0)));
          }
        }
        if (!left) {
          if (cutTimer) {
            clearTimeout(cutTimer);
          }
          if (!decided) {
            decide();
          } else if (onLate && pendingAtDecision.length) {
            // Only what was still running at the decision: the rest was
            // already learned from.
            onLate(snapshot().filter(function (x) { return pendingAtDecision.indexOf(x.host) !== -1; }));
          }
        }
      }
      contenders.forEach(function (c, i) {
        const ctl = typeof AbortController === "function" ? new AbortController() : null;
        controllers.push(ctl);
        const timer = setTimeout(function () {
          results[i].timedOut = true;
          try { if (ctl) { ctl.abort(); } } catch (_) {}
        }, routing.RACE_TIMEOUT_MS);
        fetchRange(c.url, start, end, ctl, function (bytes) {
          results[i].bytes = bytes;
          results[i].ms = nowMs() - t0;
        }).then(function (r) {
          results[i].status = r.status;
          results[i].bytes = r.bytes;
          results[i].ms = nowMs() - t0;
          results[i].ok = (r.status === 206 || r.status === 200) && r.bytes >= Math.min(expected, 64 * 1024);
        }, function () {
          results[i].ms = nowMs() - t0;
        }).then(function () {
          clearTimeout(timer);
          settle(i);
        });
      });
    });
  }

  function fetchRange(url, start, end, ctl, onBytes) {
    const init = {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      headers: { Range: "bytes=" + start + "-" + end }
    };
    if (ctl) {
      init.signal = ctl.signal;
    }
    return nativeFetch.call(root, url, init).then(function (response) {
      const status = response.status;
      const body = response.body;
      if (!body || typeof body.getReader !== "function") {
        return response.arrayBuffer().then(function (buf) { return { status, bytes: buf.byteLength }; });
      }
      const reader = body.getReader();
      let bytes = 0;
      function pump() {
        return reader.read().then(function (chunk) {
          if (chunk.done) {
            return { status, bytes };
          }
          bytes += chunk.value ? chunk.value.length : 0;
          onBytes(bytes);
          return pump();
        });
      }
      return pump();
    });
  }

  // What a race taught about each contender. At decision time only settled
  // contenders count; the rest are learned from when they finish or are cut.
  function learnFromRace(session, results, late) {
    const wall = Date.now();
    results.forEach(function (r) {
      if (!r.settled) {
        return;
      }
      const outcome = routing.fetchOutcome(r);
      if (!outcome) {
        return;
      }
      const delivered = outcome === "ok" || outcome === "slow";
      if (!delivered && !failuresCount()) {
        return;
      }
      // A contender that ran out of time having delivered something is slow,
      // not broken: its rate goes into history and sinks it from there.
      if (delivered) {
        engine.history = routing.recordSample(engine.history, r.host, r.bytes * 8 / 1000 / Math.max(1, r.ms), wall);
        session.measured[r.host] = true;
        if (late && r.ok && session.active && r.host !== session.active && !session.fallback) {
          session.fallback = r.host;
        }
      } else {
        noteFailed(session, r.host, nowMs(), "race-" + outcome, { ms: Math.round(r.ms), status: r.status || undefined });
      }
      engine.history = routing.recordOutcome(engine.history, r.host, outcome, wall);
    });
    if (late) {
      saveHistory();
    }
  }

  function concludeRace(session, trigger, results, currentRate, raceBytes, current, stuckReq) {
    session.racing = null;
    const wall = Date.now();
    const now = nowMs();
    learnFromRace(session, results, false);
    const challengers = results.filter(function (r) { return !r.incumbent; });
    const incumbent = results.filter(function (r) { return r.incumbent && r.ok; })[0];
    let baseRate = incumbent ? incumbent.bytes * 8000 / Math.max(1, incumbent.ms) : currentRate;
    let verdict;
    if (trigger === "stuck" && !incumbent) {
      // Errors from before the stuck request: if the player's own timeout
      // ended it during the race, that is this same hang, not an earlier one.
      const stats = hostStats(session, current);
      verdict = routing.stuckRaceVerdict(challengers, currentRate, stats.est.estimate(),
        recentErrors(stats, now, stuckReq ? stuckReq.startedAt : undefined), raceBytes);
      baseRate = verdict.hostRateBps;
    } else {
      verdict = routing.raceVerdict(challengers, baseRate, raceBytes);
    }
    const retryOn = verdict.retryOn || null;
    // Losers rest for a minute so the next race tries someone else. The
    // fastest contender lost to nobody, only to the margin a switch needs,
    // and stays in: an overseas edge is slow on its first request for a file
    // it hasn't cached and fast once it has, and resting it after that first
    // request left a region with no other usable host racing mirrors that
    // could never win.
    results.forEach(function (r) {
      if (!r.incumbent && r.host !== verdict.switchTo && r.host !== retryOn && r.host !== verdict.winner) {
        session.lost[r.host] = wall;
      }
    });
    session.races.push({
      at: new Date(wall).toISOString(),
      trigger,
      from: current,
      currentMbps: round1(baseRate / 1e6),
      stuckMbps: trigger === "stuck" ? round1(currentRate / 1e6) : undefined,
      contenders: results.map(function (r) {
        return {
          host: r.host, ok: r.ok, ms: Math.round(r.ms), kb: Math.round(r.bytes / 1024),
          status: r.status, incumbent: r.incumbent || undefined, cut: r.cut || undefined,
          // Still running when another host had already won: no verdict on it.
          unfinished: !r.settled || undefined
        };
      }),
      switchTo: verdict.switchTo,
      retryOn: retryOn || undefined
    });
    if (session.races.length > 10) {
      session.races.shift();
    }
    if (verdict.switchTo) {
      // The host being left was measured too, by the request that started the
      // race or by its traffic: it lost, so it rests like any other loser, and
      // what it delivered goes into history.
      if (current && current !== verdict.switchTo) {
        session.measured[current] = true;
        session.lost[current] = wall;
        if (baseRate > 0) {
          engine.history = routing.recordSample(engine.history, current, baseRate / 1e6, wall);
        }
      }
      session.active = verdict.switchTo;
      session.fallback = verdict.runnerUp && verdict.runnerUp !== verdict.switchTo ? verdict.runnerUp : null;
      session.avoid = null;
      session.detour = null;
      session.verdict = null;
      session.switches.push({
        at: new Date(wall).toISOString(), from: current, to: verdict.switchTo, trigger,
        beforeMbps: round1(baseRate / 1e6)
      });
      state.switches += 1;
      zapBadge();
      session.cooldownMs = 0;
      session.nextRaceAt = now + routing.nextCooldown("switch", session.switches.length);
      if (trigger === "stuck" && stuckReq) {
        handTimeout(stuckReq);
      }
    } else if (retryOn && stuckReq) {
      // The video stays and only this fragment moves. The next race may
      // start once the retry is under way, and by then the hang counts
      // against the host, whether our timeout or the player's ended it.
      retryStuck(session, current, retryOn, stuckReq);
      session.nextRaceAt = now + AVOID_MS;
    } else {
      session.cooldownMs = routing.nextCooldown("none", 0, session.cooldownMs);
      session.nextRaceAt = now + session.cooldownMs;
      session.verdict = {
        at: now, tested: results.length + (incumbent ? 0 : 1), rateBps: baseRate, manual: trigger === "manual"
      };
    }
    if (trigger === "manual") {
      session.manualAt = now;
    }
    saveHistory();
    renderStatus();
  }

  // End a stuck fragment request the way the player's own total timeout
  // would. Its handlers are properties set before send(): detach them, abort
  // the request natively so none of them hears it, then call its ontimeout
  // and onloadend. The player retries the range at once, and the retry is
  // routed to the host that just won. A native abort() alone won't do: the
  // loader takes an abort as deliberate and would run both its abort path and,
  // through onloadend, its retry path.
  function handTimeout(req) {
    const xhr = req.xhr;
    // A race can outlast the request: the player's own timeout may have ended
    // it already, and after abort() readyState reads 0, not 4.
    if (engine.synthetic.disabled || req.retry || req.handed || req.ended || !xhr || xhr.readyState === 4) {
      return false;
    }
    const onTimeout = xhr.ontimeout;
    const onEnd = xhr.onloadend;
    if (typeof onTimeout !== "function" || typeof onEnd !== "function") {
      return false;
    }
    req.handed = true;
    xhr.onload = null;
    xhr.onloadend = null;
    xhr.onerror = null;
    xhr.onprogress = null;
    xhr.onabort = null;
    xhr.ontimeout = null;
    xhr.onreadystatechange = null;
    try { xhr.abort(); } catch (_) {}
    engine.synthetic.used += 1;
    engine.synthetic.pending = { slot: req.key + "|" + req.start, deadline: nowMs() + RETRY_WINDOW_MS };
    try { onTimeout.call(xhr, progressEvent("timeout")); } catch (_) {}
    try { onEnd.call(xhr, progressEvent("loadend")); } catch (_) {}
    return true;
  }

  // Retry one stuck fragment on another host and leave the video where it is.
  // After a timeout, the player's own or ours, the player moves to the next
  // URL in its list for good, so leaving the video where it is means routing
  // it there from now on; a request that fails there retries on the winner.
  // The detour goes in before the timeout is handed over, because the player
  // may open its retry from inside the timeout handler. The hang counts
  // against its host like a failed request, so a second one within the error
  // window moves the video. When no timeout can be handed over (the player's
  // own timeout ended the request first, it is a retry, or synthetic timeouts
  // are off), the player's timeout does the retry and records the error.
  function retryStuck(session, current, host, req) {
    if (!session.active) {
      session.active = current;
    }
    session.fallback = host;
    session.detour = { host, until: nowMs() + AVOID_MS };
    if (!handTimeout(req)) {
      session.detour = null;
      return;
    }
    hostStats(session, req.host || current).errors.push(nowMs());
    logError(session, req.host || current, "hung", {
      ms: Math.round(nowMs() - req.startedAt),
      kb: req.loaded > 0 ? Math.round(req.loaded / 1024) : undefined,
      split: req.split || undefined
    });
  }

  function progressEvent(type) {
    try {
      return new ProgressEvent(type);
    } catch (_) {
      return { type };
    }
  }

  // "测试其他线路": a race now, for the fragment in flight or the bytes after
  // the last one. It follows the same rule as an automatic race and never
  // saves anything.
  function retest() {
    const session = engine.current;
    if (!session || session.racing || !autoRouting() || nowMs() - session.manualAt < MANUAL_SPACING_MS) {
      return false;
    }
    const inflight = session.inflight.filter(function (r) {
      return r.kind === "video" && !r.handed && r.total >= 128 * 1024;
    })[0];
    return startRace(session, "manual", inflight || null);
  }

  // ---- playback state -----------------------------------------------------

  function handleStall() {
    // Browsers throttle media/MSE work in background tabs, which can make the
    // player emit a transient waiting/stalled event. A stall is counted only
    // once the page is visible (see onVisibilityChange). Stalls are recorded
    // for the panel; the routing engine acts on what the downloads show.
    stallTimer = null;
    if (document.hidden || !watchedVideo || watchedVideo.paused || watchedVideo.ended) {
      return;
    }
    if (watchedVideo.readyState >= 3) {
      return;
    }
    if (!engine.stalling) {
      engine.stalling = true;
      // A wait that began just after the viewer moved the playhead is the
      // seek loading its new position, not playback running dry. It is
      // counted apart, so the stall count says how often playback stopped.
      const afterSeek = lastSeekAt !== null && waitingSince !== null &&
        waitingSince >= lastSeekAt && waitingSince - lastSeekAt <= SEEK_WAIT_MS;
      const key = afterSeek ? "seekStalls" : "stalls";
      state[key] += 1;
      if (engine.current) {
        engine.current[key] += 1;
      }
    }
    renderStatus();
  }

  function onWaiting() {
    if (stallTimer) {
      clearTimeout(stallTimer);
      stallTimer = null;
    }
    if (document.hidden) {
      return;
    }
    if (waitingSince === null) {
      waitingSince = nowMs();
    }
    stallTimer = setTimeout(handleStall, STALL_GRACE_MS);
  }

  function onSeeking() {
    lastSeekAt = nowMs();
  }

  function onPlaying() {
    waitingSince = null;
    if (stallTimer) {
      clearTimeout(stallTimer);
      stallTimer = null;
    }
    if (engine.stalling) {
      engine.stalling = false;
      renderStatus();
    }
  }

  function onVisibilityChange() {
    const now = nowMs();
    if (document.hidden) {
      if (engine.hiddenSince === null) {
        engine.hiddenSince = now;
      }
      if (stallTimer) {
        clearTimeout(stallTimer);
        stallTimer = null;
      }
      return;
    }
    if (engine.hiddenSince !== null) {
      engine.hiddenSpans.push([engine.hiddenSince, now]);
      if (engine.hiddenSpans.length > 20) {
        engine.hiddenSpans.shift();
      }
      engine.hiddenSince = null;
    }

    // A waiting event fired while hidden is deliberately ignored, and 'waiting'
    // does not re-fire for an element that is already waiting. Re-check once
    // foregrounded, so a stall that began hidden and is still unresolved gets
    // counted. The grace period keeps the brief readyState dip a tab switch
    // itself produces from counting: handleStall re-tests readyState first.
    if (watchedVideo && !watchedVideo.paused && !watchedVideo.ended &&
        watchedVideo.readyState < 3) {
      onWaiting();
    } else {
      onPlaying();
    }
  }

  function watchVideo() {
    const video = document.querySelector("video");
    if (!video || video === watchedVideo) {
      return;
    }
    watchedVideo = video;
    video.addEventListener("seeking", onSeeking, { passive: true });
    video.addEventListener("waiting", onWaiting, { passive: true });
    video.addEventListener("stalled", onWaiting, { passive: true });
    video.addEventListener("playing", onPlaying, { passive: true });
    video.addEventListener("canplay", onPlaying, { passive: true });
  }

  // ---- diagnostics --------------------------------------------------------

  function round2(value) {
    return Math.round(value * 100) / 100;
  }

  function round1(value) {
    return Math.round((Number(value) || 0) * 10) / 10;
  }

  function median(list) {
    if (!list || !list.length) {
      return null;
    }
    const sorted = list.slice().sort(function (a, b) { return a - b; });
    return Math.round(sorted[Math.floor(sorted.length / 2)]);
  }

  // No URL, query string or video id: hosts, sizes and timings only.
  function sessionReport(session) {
    const hosts = {};
    Object.keys(session.hosts).forEach(function (host) {
      const s = session.hosts[host];
      const est = s.est.estimate();
      hosts[host] = {
        requests: s.requests,
        mb: round1(s.bytes / 1e6),
        mbps: est === null ? null : round1(est / 1e6),
        firstByteMs: median(s.ttfbs),
        errors: s.errors.length
      };
    });
    const issued = {};
    Object.keys(session.table.reps).forEach(function (key) {
      const rep = session.table.reps[key];
      issued[rep.kind + " " + rep.id + " " + String(rep.codecs || "").split(".")[0]] = rep.issued.slice();
    });
    return {
      requiredMbps: round1(session.requiredBps / 1e6),
      assignedHost: session.assigned,
      activeHost: session.active,
      bufferS: round1(bufferAhead()),
      stalls: session.stalls,
      seekStalls: session.seekStalls,
      start: session.started || undefined,
      hosts,
      errorLog: session.errorLog.slice(),
      trace: traceReport(session),
      issued,
      races: session.races.slice(),
      switches: session.switches.slice()
    };
  }

  // The session's latest video fragments, one row each, for replaying rules
  // offline. host is an index into hosts.
  function traceReport(session) {
    const hosts = [];
    const rows = session.trace.map(function (f) {
      if (hosts.indexOf(f.host) === -1) {
        hosts.push(f.host);
      }
      return [round1(f.t / 1000), hosts.indexOf(f.host), f.kb, f.ms, f.what, f.split ? 1 : 0,
        round1((f.needBps || 0) / 1e6), f.counted ? 1 : 0];
    });
    return { fields: "s,host,kb,ms,what,split,needMbps,counted", hosts, fragments: rows };
  }

  function buildDiagnostics() {
    return {
      version: VERSION,
      installedAt: state.installedAt,
      region: regionKey().split("|")[0],   // timezone only — drop locale
      config,
      status: computeStatus().key,
      counters: {
        rewrites: state.rewriteCount,
        stalls: state.stalls,
        seekStalls: state.seekStalls,
        switches: state.switches,
        races: state.races,
        p2pAvoided: Object.keys(state.p2pAvoided).length,
        p2pBlocked: state.p2pBlocked
      },
      synthetic: {
        used: engine.synthetic.used,
        disabled: engine.synthetic.disabled,
        noRetry: engine.synthetic.noRetry
      },
      session: engine.current ? sessionReport(engine.current) : null,
      parallel: {
        enabled: !!config.parallelFetch,
        stoppedBecause: engine.split.disabled,
        fragments: engine.split.fragments,
        handedBack: engine.split.fellBack,
        halfRetries: engine.split.retries,
        failed: engine.split.failed,
        suspect: engine.split.suspect,
        recent: engine.split.recent.slice()
      },
      regionMemory: regionReport(),
      recentRewrites: state.rewrites.slice(-15)
    };
  }

  // What this region has learned about each host: hosts only, no URL.
  function regionReport() {
    const wall = Date.now();
    const history = engine.history || { hosts: {} };
    const needBps = engine.current ? engine.current.requiredBps : 0;
    const hosts = {};
    Object.keys(history.hosts || {}).forEach(function (host) {
      const rec = history.hosts[host] || {};
      const until = routing.setAsideUntil(history, host);
      const frag = routing.fragmentStats(history, host, needBps, wall);
      hosts[host] = {
        mbps: rec.n > 0 ? round1(rec.mbps) : null,
        samples: round1(rec.n || 0),
        fragments: frag ? round1(frag.weight) : 0,
        medianMbps: frag ? round1(frag.medianMbps) : null,
        slowShare: frag && frag.slowShare !== null ? round2(frag.slowShare) : null,
        setAsideUntil: until > wall ? new Date(until).toISOString() : null,
        failStreak: rec.streak || 0,
        // Any failed request; within the hour it puts the host last in races.
        failedAt: rec.lastFailAt ? new Date(rec.lastFailAt).toISOString() : null,
        lastFailure: rec.lastKind || null
      };
    });
    const check = history.lastCheck;
    return {
      // The rate slowShare is judged against: the current video's.
      slowForMbps: round1(needBps / 1e6),
      checkedAt: history.surveyedAt ? new Date(history.surveyedAt).toISOString() : null,
      lastCheck: check && typeof check === "object" ? {
        at: new Date(check.at).toISOString(),
        interrupted: !!check.interrupted,
        hosts: Array.isArray(check.hosts) ? check.hosts : []
      } : null,
      hosts
    };
  }

  // ---- speed visualization ------------------------------------------------

  const SPEED_SAMPLES = 60;       // ~60s of history at 1s resolution
  const SPEED_TICK_MS = 1000;
  const SPEED_WINDOW_MS = 3000;   // trailing window for active-throughput math
  const MIN_TRANSFER_MS = 8;      // ignore sub-8ms reads (cache hits) as rate noise
  const speed = {
    mode: "speed",                // "speed" (Mbps) | "buffer" (seconds ahead)
    mbpsSeries: [],
    bufSeries: [],
    transfers: [],                // recent { start, end, bytes } media transfers
    currentMbps: 0,               // displayed (eased) rate — mirrors dispMbps
    dispMbps: 0,                  // eased value driving the curve + big readout
    avgMbps: 0,                   // slow average, used as the idle anchor
    peakMbps: 0,
    bufferSec: 0,
    dispMax: 0,                   // eased y-axis maximum (smooth rescaling)
    maxAt: 0,                     // when dispMax was last eased
    sawBytes: false,
    activeTicks: 0,               // ticks where playback advanced
    lastTime: 0,
    playing: false,               // playback advanced during the last tick
    prevMbps: 0,                  // dispMbps one tick ago, for the readout tween
    tickAt: 0                     // when the last sample was pushed
  };
  let speedTimer = null;

  // Panel motion. While the panel is open the chart is redrawn every frame so
  // the curve glides between the one-second samples; `live` adds the chart
  // effects reserved for smooth playback (glint, endpoint pulse). The status
  // dot has its own animation per state, see syncMotion().
  const motion = { raf: 0, live: false };
  const GLINT_MS = 3200;
  const PULSE_MS = 2000;

  function nowMs() {
    return (root.performance && root.performance.now) ? root.performance.now() : Date.now();
  }

  // Record one completed media transfer for the active-throughput window. Bytes
  // are measured at the XHR layer rather than via Resource Timing, because
  // Bilibili's media CDN omits Timing-Allow-Origin and would report 0
  // transferSize. Fetch media bodies stay completely untouched; the graph falls
  // back to buffer health when the player uses fetch.
  function recordTransfer(start, end, bytes) {
    if (!(bytes > 0)) {
      return;
    }
    speed.sawBytes = true;
    // Near-instant reads are cache hits, not the network — counting them would
    // spike the rate to absurd values, so only their "bytes seen" flag matters.
    if (end - start >= MIN_TRANSFER_MS) {
      speed.transfers.push({ start: start, end: end, bytes: bytes });
    }
  }

  function installSpeedMeter() {
    if (!speedTimer && typeof setInterval === "function") {
      speedTimer = setInterval(tickSpeed, SPEED_TICK_MS);
    }
  }

  function tickSpeed() {
    const now = nowMs();
    // Active throughput: bytes per second of time actually spent transferring in
    // the trailing window, so the player's idle gaps between burst downloads
    // don't drag a fast link to zero.
    const sample = core.aggregateThroughput(speed.transfers, now, SPEED_WINDOW_MS);
    speed.transfers = speed.transfers.filter(function keep(tr) {
      return tr.end > now - SPEED_WINDOW_MS;
    });

    // Background tabs get throttled timers anyway; skip the series/UI work and
    // resume cleanly when the tab is visible again.
    if (document.hidden) {
      return;
    }

    let playing = false;
    try {
      if (watchedVideo) {
        if (watchedVideo.buffered && watchedVideo.buffered.length) {
          const end = watchedVideo.buffered.end(watchedVideo.buffered.length - 1);
          speed.bufferSec = Math.max(0, end - watchedVideo.currentTime);
        }
        playing = !watchedVideo.paused && !watchedVideo.ended &&
          watchedVideo.currentTime !== speed.lastTime;
        speed.lastTime = watchedVideo.currentTime;
      }
    } catch (_) {}

    if (sample > 0) {
      // Downloading: ease up toward the measured rate and keep a slow average
      // as the anchor to hold at once the burst ends.
      speed.avgMbps = speed.avgMbps > 0
        ? speed.avgMbps + (sample - speed.avgMbps) * 0.25
        : sample;
      speed.dispMbps += (sample - speed.dispMbps) * 0.45;
      if (sample > speed.peakMbps) {
        speed.peakMbps = sample;
      }
    } else if (playing) {
      // Buffer full, nothing in flight: the link is idle, not slow — drift
      // gently toward the recent average instead of dropping to 0.
      speed.dispMbps += (speed.avgMbps - speed.dispMbps) * 0.05;
    } else {
      // Genuinely idle (paused/ended): relax the reading toward 0.
      speed.dispMbps *= 0.8;
      speed.avgMbps *= 0.8;
    }
    if (speed.dispMbps < 0.05) {
      speed.dispMbps = 0;
    }
    speed.prevMbps = speed.currentMbps;
    speed.currentMbps = speed.dispMbps;
    speed.playing = playing;
    speed.tickAt = now;

    // One sample more than the chart shows: the oldest slides out on the left
    // while the newest slides in on the right.
    speed.mbpsSeries.push(speed.dispMbps);
    if (speed.mbpsSeries.length > SPEED_SAMPLES + 1) {
      speed.mbpsSeries.shift();
    }

    speed.bufSeries.push(speed.bufferSec);
    if (speed.bufSeries.length > SPEED_SAMPLES + 1) {
      speed.bufSeries.shift();
    }

    // If playback is clearly advancing but the CDN never exposes byte sizes
    // (opaque cross-origin), fall back to visualizing buffer health instead.
    if (playing) {
      speed.activeTicks += 1;
    }
    if (speed.mode === "speed" && !speed.sawBytes && speed.activeTicks >= 6) {
      speed.mode = "buffer";
    }

    if (panelIsOpen()) {
      syncMotion();
      drawSpeed();
      updateSpeedReadouts();
    }
  }

  function prefersReducedMotion() {
    try {
      return !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {
      return false;
    }
  }

  // How far the current one-second tick has run, 0..1. Without the frame loop
  // (panel closed, reduced motion) it is 1: the chart shows the newest sample
  // at the right edge and only moves once a second.
  function tickPhase() {
    if (!motion.raf) {
      return 1;
    }
    return Math.max(0, Math.min(1, (nowMs() - speed.tickAt) / SPEED_TICK_MS));
  }

  // Start or stop the frame loop and set the status dot's class. Called on
  // every tick and status render; the loop also ends itself once the panel
  // closes or the tab is hidden, and the next tick restarts it.
  function syncMotion(info) {
    const shadow = getShadow();
    if (!shadow) {
      return;
    }
    const status = info || computeStatus();
    const run = panelIsOpen() && !document.hidden &&
      typeof root.requestAnimationFrame === "function" && !prefersReducedMotion();
    motion.live = run && speed.playing && status.key === "smooth";
    // The dot moves only while something is in progress: playback, a race, or
    // the player waiting for data. Slow, idle and off are standing conditions
    // and stay still.
    const animate = motion.live || (run && (status.key === "testing" || status.key === "buffering"));
    const dot = shadow.getElementById("ba-dot");
    if (dot) {
      const name = "ba-dot ba-" + status.key + (animate ? " ba-live" : "");
      if (dot.className !== name) {
        dot.className = name;
      }
    }
    if (run && !motion.raf) {
      motion.raf = root.requestAnimationFrame(motionFrame);
    } else if (!run && motion.raf) {
      if (typeof root.cancelAnimationFrame === "function") {
        root.cancelAnimationFrame(motion.raf);
      }
      motion.raf = 0;
    }
  }

  function motionFrame() {
    motion.raf = 0;
    if (!panelIsOpen() || document.hidden) {
      return;
    }
    motion.raf = root.requestAnimationFrame(motionFrame);
    drawSpeed();
    const shadow = getShadow();
    const value = shadow && shadow.getElementById("ba-spd-now");
    if (value && speed.mode === "speed") {
      const text = shownMbps().toFixed(1);
      if (value.textContent !== text) {
        value.textContent = text;
      }
    }
  }

  // The readout counts up or down to the new sample over the first 0.6 s of a
  // tick instead of jumping.
  function shownMbps() {
    const k = Math.min(1, tickPhase() / 0.6);
    const eased = 1 - Math.pow(1 - k, 3);
    return speed.prevMbps + (speed.currentMbps - speed.prevMbps) * eased;
  }

  function speedSeries() {
    return speed.mode === "buffer" ? speed.bufSeries : speed.mbpsSeries;
  }

  // Round a value up to a "nice" axis maximum (1/2/5 × 10ⁿ) so the y-scale
  // lands on tidy numbers instead of arbitrary peaks.
  function niceCeil(v) {
    if (!(v > 0)) {
      return 1;
    }
    const pow = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
    const n = v / pow;
    const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return step * pow;
  }

  // Light 3-point moving average to calm per-second jitter before smoothing.
  function smoothSeries(arr) {
    if (arr.length < 3) {
      return arr.slice();
    }
    const out = arr.slice();
    for (let i = 1; i < arr.length - 1; i += 1) {
      out[i] = (arr[i - 1] + arr[i] * 2 + arr[i + 1]) / 4;
    }
    return out;
  }

  // Monotone cubic (Fritsch–Carlson) tangents — same family as d3.curveMonotoneX:
  // smooth through every point with no overshoot. Best fit for time series.
  function monotoneTangents(xs, ys) {
    const n = xs.length;
    const slopes = new Array(n - 1);
    const tan = new Array(n);
    for (let i = 0; i < n - 1; i += 1) {
      slopes[i] = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]);
    }
    tan[0] = slopes[0];
    tan[n - 1] = slopes[n - 2];
    for (let i = 1; i < n - 1; i += 1) {
      tan[i] = slopes[i - 1] * slopes[i] <= 0 ? 0 : (slopes[i - 1] + slopes[i]) / 2;
    }
    for (let i = 0; i < n - 1; i += 1) {
      if (slopes[i] === 0) {
        tan[i] = 0;
        tan[i + 1] = 0;
        continue;
      }
      const a = tan[i] / slopes[i];
      const b = tan[i + 1] / slopes[i];
      const s = a * a + b * b;
      if (s > 9) {
        const tau = 3 / Math.sqrt(s);
        tan[i] = tau * a * slopes[i];
        tan[i + 1] = tau * b * slopes[i];
      }
    }
    return tan;
  }

  function tracePath(ctx, xs, ys, tan) {
    ctx.moveTo(xs[0], ys[0]);
    if (xs.length < 2) {
      return;
    }
    for (let i = 0; i < xs.length - 1; i += 1) {
      const dx = (xs[i + 1] - xs[i]) / 3;
      ctx.bezierCurveTo(
        xs[i] + dx, ys[i] + tan[i] * dx,
        xs[i + 1] - dx, ys[i + 1] - tan[i + 1] * dx,
        xs[i + 1], ys[i + 1]
      );
    }
  }

  function drawSpeed() {
    const shadow = getShadow();
    const canvas = shadow && shadow.getElementById("ba-spd-canvas");
    if (!canvas || typeof canvas.getContext !== "function") {
      return;
    }
    const dpr = root.devicePixelRatio || 1;
    const w = canvas.clientWidth || 296;
    const h = canvas.clientHeight || 46;
    // Assigning a canvas size reallocates its buffer, so only do it on change.
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const raw = speedSeries();
    const series = smoothSeries(raw);
    if (!series.length) {
      return;
    }
    const n = series.length;
    const p = tickPhase();
    // A new sample turns the previous endpoint into an interior point, which
    // the moving average would shift at once. Blend that in over the tick so
    // the endpoint dot leaves from exactly where it was.
    if (n >= 3) {
      series[n - 2] = raw[n - 2] + (series[n - 2] - raw[n - 2]) * p;
    }

    const floor = speed.mode === "buffer" ? 30 : 1;
    let dataMax = floor;
    for (let i = 0; i < n; i += 1) {
      if (series[i] > dataMax) {
        dataMax = series[i];
      }
    }
    // Ease the displayed maximum toward a nice ceiling so rescaling glides.
    // The rate is per second, so it holds whatever the frame rate is.
    const target = niceCeil(dataMax);
    const now = nowMs();
    const dt = speed.maxAt ? Math.min(1, (now - speed.maxAt) / SPEED_TICK_MS) : 1;
    speed.maxAt = now;
    speed.dispMax = speed.dispMax > 0
      ? speed.dispMax + (target - speed.dispMax) * (1 - Math.pow(0.75, dt))
      : target;
    const max = Math.max(speed.dispMax, floor);

    const padTop = 5;
    const padBottom = 2;
    // Room on the right for the endpoint dot and its pulse.
    const plotW = w - 7;
    // The curve ends at a point that travels from the previous sample to the
    // newest one over the tick, so it advances continuously. While the series
    // is still filling, the x-axis is elastic and stretches across the full
    // width; once it holds SPEED_SAMPLES + 1 points the window slides instead.
    const left = n > SPEED_SAMPLES ? p : 0;
    const right = Math.max(n - 2 + p, 0);
    const step = plotW / Math.max(right - left, 0.05);
    const xs = [];
    const ys = [];
    for (let i = 0; i < n; i += 1) {
      xs.push((i - left) * step);
      ys.push(h - padBottom - (series[i] / max) * (h - padTop - padBottom));
    }
    const tan = n >= 2 ? monotoneTangents(xs, ys) : [0];

    // Where the curve crosses the right edge of the plot: the last segment
    // evaluated at p (x is linear in the Bézier parameter here).
    const lx = n >= 2 ? plotW : 0;
    let ly = ys[n - 1];
    if (n >= 2 && p < 1) {
      const dx = step / 3;
      const y0 = ys[n - 2];
      const c0 = y0 + tan[n - 2] * dx;
      const c1 = ys[n - 1] - tan[n - 1] * dx;
      const q = 1 - p;
      ly = q * q * q * y0 + 3 * q * q * p * c0 + 3 * q * p * p * c1 + p * p * p * ys[n - 1];
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, n >= 2 ? plotW : w, h);
    ctx.clip();

    // Gradient area fill.
    ctx.beginPath();
    tracePath(ctx, xs, ys, tan);
    ctx.lineTo(xs[n - 1], h);
    ctx.lineTo(xs[0], h);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(" + speedPaint.accentRgb + ",0.30)");
    grad.addColorStop(1, "rgba(" + speedPaint.accentRgb + ",0.02)");
    ctx.fillStyle = grad;
    ctx.fill();

    // Smooth line.
    ctx.beginPath();
    tracePath(ctx, xs, ys, tan);
    ctx.lineWidth = 2;
    ctx.strokeStyle = speedPaint.accent;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();

    // Smooth playback: a highlight runs along the line toward the endpoint.
    if (motion.live) {
      // A wide accent glow under a white core, so it reads on both themes.
      const band = 46;
      const gx = -band + ((now % GLINT_MS) / GLINT_MS) * (plotW + band * 2);
      const glow = ctx.createLinearGradient(gx - band, 0, gx + band, 0);
      glow.addColorStop(0, "rgba(" + speedPaint.accentRgb + ",0)");
      glow.addColorStop(0.5, "rgba(" + speedPaint.accentRgb + ",0.38)");
      glow.addColorStop(1, "rgba(" + speedPaint.accentRgb + ",0)");
      ctx.lineWidth = 6;
      ctx.strokeStyle = glow;
      ctx.stroke();
      const core = ctx.createLinearGradient(gx - band / 2, 0, gx + band / 2, 0);
      core.addColorStop(0, "rgba(255,255,255,0)");
      core.addColorStop(0.5, "rgba(255,255,255,0.6)");
      core.addColorStop(1, "rgba(255,255,255,0)");
      ctx.lineWidth = 2;
      ctx.strokeStyle = core;
      ctx.stroke();
    }
    ctx.restore();

    // Smooth playback: the endpoint sends out a fading ring.
    if (motion.live) {
      const k = (now % PULSE_MS) / PULSE_MS;
      const eased = 1 - Math.pow(1 - k, 3);
      ctx.beginPath();
      ctx.arc(lx, ly, 3.2 + eased * 3.6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + speedPaint.accentRgb + "," + (0.4 * (1 - eased)).toFixed(3) + ")";
      ctx.fill();
    }

    // Leading-edge dot at the current value.
    ctx.beginPath();
    ctx.arc(lx, ly, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = speedPaint.accent;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = speedPaint.card;
    ctx.stroke();
  }

  function updateSpeedReadouts() {
    const shadow = getShadow();
    if (!shadow) {
      return;
    }
    const card = shadow.getElementById("ba-speed");
    const label = shadow.getElementById("ba-spd-label");
    const value = shadow.getElementById("ba-spd-now");
    const unit = shadow.getElementById("ba-spd-unit");
    const foot = shadow.getElementById("ba-spd-foot");
    if (!card) {
      return;
    }
    const series = speedSeries();
    const empty = series.length === 0 || (!speed.sawBytes && speed.mode === "speed");
    card.className = empty ? "ba-speed empty" : "ba-speed";
    if (label) {
      label.textContent = t(speed.mode === "buffer" ? "bufTitle" : "spdTitle");
    }
    if (unit) {
      unit.textContent = speed.mode === "buffer" ? t("bufUnit") : t("spdUnit");
    }
    if (value) {
      value.textContent = speed.mode === "buffer"
        ? String(Math.round(speed.bufferSec))
        : shownMbps().toFixed(1);
    }
    if (foot) {
      foot.textContent = speed.mode === "buffer"
        ? t("spdBuffering")
        : t("spdPeak") + " " + speed.peakMbps.toFixed(1) + " " + t("spdUnit");
    }
  }

  // ---- immersive badge handling ------------------------------------------

  function setBadgeHidden(hidden) {
    const host = document.getElementById(BUTTON_ID);
    if (!host) {
      return;
    }
    host.classList.toggle(IMMERSED_CLASS, hidden);
  }

  function panelIsOpen() {
    const host = document.getElementById(BUTTON_ID);
    return !!(host && host.shadowRoot && host.shadowRoot.querySelector(".ba-panel.open"));
  }

  // The video just moved to another server: one ring leaves the badge and the
  // bolt flickers. The panel is usually closed at that moment, so this is the
  // only sign of it. Skipped where it would not be seen, or is not wanted.
  function zapBadge() {
    const host = document.getElementById(BUTTON_ID);
    const badge = host && host.shadowRoot && host.shadowRoot.querySelector(".ba-toggle");
    if (!badge || !badge.classList || document.hidden || prefersReducedMotion() ||
        host.classList.contains(IMMERSED_CLASS)) {
      return;
    }
    // Dropping the class and reading layout restarts a zap still in flight.
    badge.classList.remove("ba-zap");
    void badge.offsetWidth;
    badge.classList.add("ba-zap");
  }

  function revealBadge() {
    setBadgeHidden(false);
    if (revealTimer) {
      clearTimeout(revealTimer);
    }
    revealTimer = setTimeout(function () {
      if (immersive && !panelIsOpen()) {
        setBadgeHidden(true);
      }
    }, REVEAL_TIMEOUT);
  }

  function setImmersive(next) {
    if (next === immersive) {
      return;
    }
    immersive = next;
    if (revealTimer) {
      clearTimeout(revealTimer);
      revealTimer = null;
    }
    setBadgeHidden(immersive && !panelIsOpen());
  }

  // Live rooms run a different player: no .bpx-player-container, no data-screen,
  // nothing detectScreenMode() can read (checked against a real room — a live
  // page has zero bpx-* elements). Without this the badge sits permanently over
  // the chat column.
  //
  // Kept separate from detectScreenMode() on purpose. That function answers
  // "what screen mode is the player in", and answering "web" for a live page
  // would also satisfy the setLifted() test below, nudging the badge to
  // bottom:84px on every live page as a side effect.
  function isLivePage() {
    const host = root.location && typeof root.location.hostname === "string"
      ? root.location.hostname.toLowerCase()
      : "";
    return host === "live.bilibili.com" || host === "live.bilibili.tv";
  }

  function detectScreenMode() {
    const container = document.querySelector(".bpx-player-container");
    if (container) {
      const mode = container.getAttribute("data-screen");
      if (mode) {
        return mode;
      }
    }
    if (document.querySelector(".mode-webscreen")) {
      return "web";
    }
    return "normal";
  }

  function setLifted(lifted) {
    const host = document.getElementById(BUTTON_ID);
    if (host) {
      host.classList.toggle(LIFTED_CLASS, lifted);
    }
  }

  function refreshImmersive() {
    const mode = detectScreenMode();
    setLifted(mode === "web" || mode === "full" || mode === "wide");
    setImmersive(mode === "web" || mode === "full" || isLivePage());
  }

  function ensurePlayerObserver() {
    const container = document.querySelector(".bpx-player-container");
    if (container && container !== observedContainer) {
      if (playerObserver) {
        playerObserver.disconnect();
      }
      observedContainer = container;
      playerObserver = new MutationObserver(refreshImmersive);
      playerObserver.observe(container, {
        attributes: true,
        attributeFilter: ["data-screen", "class"]
      });
    }
    refreshImmersive();
    watchVideo();
  }

  function handlePointerMove(event) {
    if (!immersive) {
      return;
    }
    const nearRight = (root.innerWidth - event.clientX) < REVEAL_HOTZONE;
    const nearBottom = (root.innerHeight - event.clientY) < REVEAL_HOTZONE;
    if (nearRight && nearBottom) {
      revealBadge();
    }
  }

  function installImmersiveWatch() {
    document.addEventListener("mousemove", handlePointerMove, { passive: true });
    document.addEventListener("fullscreenchange", refreshImmersive);
    document.addEventListener("webkitfullscreenchange", refreshImmersive);
    document.addEventListener("visibilitychange", onVisibilityChange);
    if (typeof root.addEventListener === "function") {
      root.addEventListener("pagehide", function () {
        engine.leaving = true;
        saveHistory();
      });
    }
    ensurePlayerObserver();
    setInterval(ensurePlayerObserver, 1500);
  }

  // ---- UI -----------------------------------------------------------------

  const STRINGS = {
    en: {
      title: "Bilibili Accelerator",
      status: {
        off: ["Acceleration off", "Turn it on to move slow videos to faster servers"],
        idle: ["Ready", "Open a video and it'll kick in"],
        smooth: ["Playing smoothly", ""],
        testing: ["Testing other servers…", ""],
        buffering: ["Buffering", ""],
        slow: ["Slow network", ""]
      },
      notes: {
        native: function (server) { return "Native server · " + server; },
        switched: function (server) { return "Switched to " + server; },
        started: function (server) { return "Started on " + server + ", faster here"; },
        fixed: function (server) { return "Fixed server · " + server; },
        short: "The current server is too slow for this video",
        failing: "The current server is failing requests",
        stuck: "This part of the video is downloading too slowly",
        comparing: function (n) { return "Comparing " + n + " servers"; },
        keepingUp: "The server is keeping up; waiting for the player",
        measuring: "Measuring the current server",
        fastest: function (n) { return "Compared " + n + " servers; this one is fastest"; }
      },
      regions: { overseas: "Overseas", mainland: "Mainland" },
      vendors: { tencent: "Tencent Cloud", alibaba: "Alibaba Cloud", huawei: "Huawei Cloud", akamai: "Akamai" },
      switchCount: function (n) { return "Switched servers " + n + (n === 1 ? " time" : " times") + " on this video"; },
      p2pCount: function (n) { return "Kept " + n + " P2P node" + (n === 1 ? "" : "s") + " out of playback"; },
      spdTitle: "Download speed",
      spdUnit: "Mbps",
      spdPeak: "peak",
      spdBuffering: "seconds buffered ahead",
      bufTitle: "Buffer ahead",
      bufUnit: "s",
      spdWaiting: "Waiting for playback…",
      masterTitle: "Acceleration",
      masterNote: "Speed up slow videos automatically",
      retest: "Test other servers",
      advShow: "Advanced settings",
      advHide: "Hide advanced",
      fAccent: "Accent",
      themeLight: "Light theme", themeDark: "Dark theme",
      accents: {
        bili: "Bilibili Blue", teal: "Teal", emerald: "Emerald", violet: "Violet",
        pink: "Pink", sunset: "Sunset", graphite: "Graphite"
      },
      fServer: "Server", fWhen: "Apply to", fFixed: "Fixed server", fMcdn: "MCDN",
      selAuto: "Auto (by measurement)", selFixed: "Use a fixed server",
      hostCustom: "Custom…", fCustomHost: "Server address", hostPlaceholder: "Enter a server address",
      modeBad: "P2P/PCDN nodes only", modeForce: "All video requests",
      mcdnAll: "Proxy all MCDN", mcdnV1: "Proxy /v1 only", mcdnReplace: "Replace host",
      portTitle: "Catch hidden PCDN", portNote: "Treat odd ports as slow (recommended)",
      stallTitle: "Auto-switch servers", stallNote: "Switch when a server can't keep up",
      splitTitle: "Parallel download", splitNote: "Fetch each chunk in two parts at once",
      akamaiTitle: "Rewrite Akamai", akamaiNote: "Only if Akamai is slow on your network",
      p2pTitle: "Stop bandwidth sharing", p2pNote: "Block Bilibili's P2P upload (reload to apply)",
      diag: "Copy report", diagCopied: "Copied ✓", diagConsole: "See console",
      reload: "Reload"
    },
    zh: {
      title: "Bilibili Accelerator",
      status: {
        off: ["已关闭加速", "打开后自动为慢视频选择更快的线路"],
        idle: ["就绪", "打开视频后自动生效"],
        smooth: ["播放流畅", ""],
        testing: ["正在测试其他线路…", ""],
        buffering: ["缓冲中", ""],
        slow: ["网络较慢", ""]
      },
      notes: {
        native: function (server) { return "原生线路 · " + server; },
        switched: function (server) { return "已切换到 " + server; },
        started: function (server) { return "已选用以往更快的 " + server; },
        fixed: function (server) { return "固定线路 · " + server; },
        short: "当前线路速度不足",
        failing: "当前线路请求失败",
        stuck: "当前片段下载过慢",
        comparing: function (n) { return "正在比较 " + n + " 条线路"; },
        keepingUp: "线路速度正常，等待播放器缓冲",
        measuring: "正在测量当前线路",
        fastest: function (n) { return "已比较 " + n + " 条线路，当前线路最快"; }
      },
      regions: { overseas: "海外", mainland: "大陆" },
      vendors: { tencent: "腾讯云", alibaba: "阿里云", huawei: "华为云", akamai: "Akamai" },
      switchCount: function (n) { return "本视频切换了 " + n + " 次线路"; },
      p2pCount: function (n) { return "已避开 " + n + " 个 P2P 节点"; },
      spdTitle: "下载速度",
      spdUnit: "Mbps",
      spdPeak: "峰值",
      spdBuffering: "已缓冲秒数",
      bufTitle: "缓冲时长",
      bufUnit: "秒",
      spdWaiting: "等待播放…",
      masterTitle: "加速",
      masterNote: "自动为慢视频提速",
      retest: "测试其他线路",
      advShow: "高级设置",
      advHide: "收起高级设置",
      fAccent: "主题色",
      themeLight: "浅色", themeDark: "深色",
      accents: {
        bili: "哔哩蓝", teal: "青碧", emerald: "翠绿", violet: "星紫",
        pink: "少女粉", sunset: "落日橙", graphite: "石墨灰"
      },
      fServer: "服务器", fWhen: "适用范围", fFixed: "固定服务器", fMcdn: "MCDN",
      selAuto: "自动（按实测选择）", selFixed: "使用固定服务器",
      hostCustom: "自定义…", fCustomHost: "服务器地址", hostPlaceholder: "请输入服务器地址",
      modeBad: "仅 P2P/PCDN 节点", modeForce: "所有视频请求",
      mcdnAll: "代理所有 MCDN", mcdnV1: "仅代理 /v1", mcdnReplace: "替换域名",
      portTitle: "抓取隐藏 PCDN", portNote: "把奇怪端口的服务器当作慢节点（推荐）",
      stallTitle: "自动切换线路", stallNote: "线路速度不足时，自动切换到更快的线路",
      splitTitle: "分段并行下载", splitNote: "每个分片分两段同时下载，海外更快",
      akamaiTitle: "改写 Akamai", akamaiNote: "仅当 Akamai 在你的网络上很慢时使用",
      p2pTitle: "停止带宽共享", p2pNote: "阻止 B 站的 P2P 上传（刷新后生效）",
      diag: "复制诊断报告", diagCopied: "已复制 ✓", diagConsole: "见控制台",
      reload: "刷新"
    }
  };

  function lang() {
    return config.lang === "zh" ? "zh" : "en";
  }

  function t(key) {
    return STRINGS[lang()][key];
  }

  function getShadow() {
    const host = document.getElementById(BUTTON_ID);
    return host && host.shadowRoot;
  }

  // What the panel reports, from what the engine measured and did. Live pages
  // and pages without a video keep the simple states.
  function computeStatus() {
    if (!config.enabled) {
      return { key: "off", legacy: true };
    }
    const session = engine.current;
    if (!session || isLivePage()) {
      return { key: state.status === "smooth" ? "smooth" : "idle", legacy: true };
    }
    const host = session.active || session.lastHost;
    const stats = host ? session.hosts[host] : null;
    const rateBps = stats ? stats.est.estimate() : null;
    const info = {
      key: "smooth",
      session,
      host,
      rateBps,
      // Below what the stream needs, by the same margin a shortfall race uses.
      short: rateBps !== null && session.requiredBps > 0 &&
        rateBps < routing.SHORTFALL_RATE_FACTOR * session.requiredBps,
      // A retry can pin the video to the host it is on without switching it.
      switched: session.switches.length > 0 && !!session.active && session.active !== session.assigned,
      started: !!session.started && !session.switches.length && session.active === session.started.to
    };
    if (session.racing) {
      info.key = "testing";
    } else if (engine.stalling) {
      info.key = "buffering";
    } else if (session.verdict && info.short) {
      info.key = "slow";
    }
    if (session.verdict && (info.key === "slow" ||
        (session.verdict.manual && nowMs() - session.verdict.at < VERDICT_NOTE_MS))) {
      info.verdict = session.verdict;
    }
    return info;
  }

  // "海外 · 腾讯云" rather than upos-sz-mirrorcosov.bilivideo.com.
  function hostLabel(host) {
    const d = routing.describeHost(host);
    const s = STRINGS[lang()];
    const vendor = d.vendor ? s.vendors[d.vendor] : d.id;
    return d.region ? s.regions[d.region] + " · " + vendor : vendor;
  }

  // The status line says which server is in use and what happened, with no
  // rates: the speed card below it is the one place that shows one. The
  // engine's own estimate counts video fragments only, per request, and would
  // never match the card, which averages every media transfer over a few
  // seconds. Each note fits one line of the panel in both languages.
  function statusNote(info) {
    const s = STRINGS[lang()];
    if (info.legacy || !info.session) {
      return s.status[info.key] ? s.status[info.key][1] : s.status.idle[1];
    }
    const n = s.notes;
    const server = info.host ? hostLabel(info.host) : "";
    if (info.key === "testing") {
      const racing = info.session.racing;
      if (racing.trigger === "manual") {
        return n.comparing(racing.compared);
      }
      if (racing.trigger === "errors") {
        return n.failing;
      }
      return racing.trigger === "stuck" ? n.stuck : n.short;
    }
    if (info.key === "buffering") {
      if (info.rateBps === null) {
        return n.measuring;
      }
      return info.short ? n.short : n.keepingUp;
    }
    if (info.verdict) {
      return n.fastest(info.verdict.tested);
    }
    if (!server) {
      return n.measuring;
    }
    if (config.selection !== "auto") {
      return n.fixed(server);
    }
    return info.switched ? n.switched(server) : info.started ? n.started(server) : n.native(server);
  }

  function countText(info) {
    const s = STRINGS[lang()];
    const switches = info && info.session ? info.session.switches.length : 0;
    if (switches > 0) {
      return s.switchCount(switches);
    }
    const p2p = Object.keys(state.p2pAvoided).length;
    return p2p > 0 ? s.p2pCount(p2p) : "";
  }

  // Redraw when anything the panel shows would change: the state, the server,
  // the switch count, the verdict, or whether the server measures short (which
  // decides whether 测试其他线路 is offered).
  function refreshStatus() {
    const info = computeStatus();
    const signature = [info.key, info.host || "", info.session ? info.session.switches.length : 0,
      !!info.short, info.verdict ? info.verdict.at : 0].join("|");
    if (signature !== engine.rendered) {
      engine.rendered = signature;
      renderStatus();
    }
  }

  // Re-translate every tagged node + the dynamic bits, no reload needed.
  function applyLang() {
    const shadow = getShadow();
    if (!shadow) {
      return;
    }
    shadow.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    shadow.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    const adv = shadow.querySelector(".ba-adv");
    setAdvToggleLabel(adv && adv.classList.contains("open"));
    updateLangButtons();
    updateAppearanceControls();
    updateSpeedReadouts();
    renderStatus();
  }

  function updateLangButtons() {
    const shadow = getShadow();
    if (!shadow) {
      return;
    }
    setSegActive(shadow.getElementById("ba-lang-seg"), lang() === "zh" ? 1 : 0);
  }

  // Reflect the stored accent + theme back onto the picker controls, and keep
  // the swatch tooltips localized. Safe to call before the panel exists.
  function updateAppearanceControls() {
    const shadow = getShadow();
    if (!shadow) {
      return;
    }
    const names = STRINGS[lang()].accents || {};
    shadow.querySelectorAll(".ba-sw").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.accent === config.accent ? "true" : "false");
      const name = names[b.dataset.accent];
      if (name) {
        b.title = name;
        b.setAttribute("aria-label", name);
      }
    });
    const themeSeg = shadow.getElementById("ba-theme-seg");
    if (themeSeg) {
      // Slide the thumb to the resolved theme (also animates when the OS flips).
      setSegActive(themeSeg, resolveTheme() === "dark" ? 1 : 0);
      const opts = themeSeg.querySelectorAll(".ba-seg-opt");
      const labels = [t("themeLight"), t("themeDark")];
      opts.forEach(function (opt, i) {
        opt.title = labels[i];
        opt.setAttribute("aria-label", labels[i]);
      });
    }
  }

  function setAdvToggleLabel(open) {
    const shadow = getShadow();
    if (!shadow) {
      return;
    }
    const label = shadow.getElementById("ba-adv-label");
    const arrow = shadow.getElementById("ba-adv-arrow");
    if (label) {
      label.textContent = t(open ? "advHide" : "advShow");
    }
    if (arrow) {
      arrow.textContent = open ? "▴" : "▾";
    }
  }

  function makeOption(value, key, selectedValue) {
    const option = document.createElement("option");
    option.value = value;
    option.dataset.i18n = key;
    option.textContent = t(key);
    option.selected = value === selectedValue;
    return option;
  }

  function createSelect(options, value, onChange) {
    const select = document.createElement("select");
    select.className = "ba-control";
    select.addEventListener("change", function () { onChange(select.value); });
    options.forEach(function (option) {
      select.appendChild(makeOption(option.value, option.key, value));
    });
    return select;
  }

  function createField(key, control) {
    const label = document.createElement("label");
    label.className = "ba-field";
    const caption = document.createElement("span");
    caption.dataset.i18n = key;
    caption.textContent = t(key);
    label.appendChild(caption);
    label.appendChild(control);
    return label;
  }

  // Like createField but a plain <div> instead of <label>, so a row of buttons
  // (the accent swatches) doesn't forward stray clicks to the first button.
  function createSwatchField(key, control) {
    const row = document.createElement("div");
    row.className = "ba-field";
    const caption = document.createElement("span");
    caption.dataset.i18n = key;
    caption.textContent = t(key);
    row.appendChild(caption);
    row.appendChild(control);
    return row;
  }

  function createAccentPicker() {
    const wrap = document.createElement("div");
    wrap.className = "ba-swatches";
    core.ACCENT_KEYS.forEach(function (key) {
      const preset = ACCENT_PRESETS[key];
      if (!preset) {
        return;
      }
      const swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = "ba-sw";
      swatch.dataset.accent = key;
      swatch.style.background = preset.hex;
      swatch.setAttribute("aria-pressed", key === config.accent ? "true" : "false");
      swatch.addEventListener("click", function () {
        saveConfig(Object.assign({}, config, { accent: key }));
        applyTheme();
      });
      wrap.appendChild(swatch);
    });
    return wrap;
  }

  function createSwitchRow(titleKey, noteKey, checked, onChange) {
    const row = document.createElement("label");
    row.className = "ba-switch-row";
    const copy = document.createElement("span");
    copy.className = "ba-switch-text";
    const titleEl = document.createElement("span");
    titleEl.className = "ba-switch-title";
    titleEl.dataset.i18n = titleKey;
    titleEl.textContent = t(titleKey);
    const noteEl = document.createElement("span");
    noteEl.className = "ba-switch-note";
    noteEl.dataset.i18n = noteKey;
    noteEl.textContent = t(noteKey);
    copy.appendChild(titleEl);
    copy.appendChild(noteEl);
    const sw = document.createElement("span");
    sw.className = "ba-switch";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked;
    input.addEventListener("change", function () { onChange(input.checked); });
    const slider = document.createElement("span");
    slider.className = "ba-slider";
    sw.appendChild(input);
    sw.appendChild(slider);
    row.appendChild(copy);
    row.appendChild(sw);
    return row;
  }

  function renderStatus() {
    const host = document.getElementById(BUTTON_ID);
    const shadow = host && host.shadowRoot;
    if (!shadow) {
      return;
    }
    const info = computeStatus();
    const strings = STRINGS[lang()];
    const words = strings.status[info.key] || strings.status.idle;

    const word = shadow.getElementById("ba-word");
    const note = shadow.getElementById("ba-note");
    const count = shadow.getElementById("ba-count");
    const retestButton = shadow.getElementById("ba-retest");
    const master = shadow.getElementById("ba-master");

    syncMotion(info);
    if (word) {
      word.textContent = words[0];
    }
    if (note) {
      note.textContent = statusNote(info);
    }
    if (count) {
      count.textContent = countText(info);
    }
    if (master) {
      master.checked = config.enabled;
    }
    if (retestButton) {
      // Offered only when there is something to fix: this video stalled, or
      // the server measured below what the stream needs.
      const session = info.session;
      const relevant = !info.legacy && !!session && !session.racing && autoRouting() && isPlayerPage() &&
        (session.stalls > 0 || info.key === "buffering" || info.short);
      retestButton.style.display = relevant ? "block" : "none";
    }
  }

  function installUi() {
    if (!document.documentElement || document.getElementById(BUTTON_ID)) {
      return;
    }

    const host = document.createElement("div");
    host.id = BUTTON_ID;
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = [
      // Appearance tokens (light + Bilibili-blue baseline). applyTheme() layers
      // the resolved accent + dark/light surface over these via inline vars on
      // the host, which inherit across the shadow boundary.
      ":host{--ba-accent:#00aeec;--ba-accent-strong:#0091cc;--ba-grad-a:#00b5f5;--ba-grad-b:#0091cc;--ba-accent-shadow:rgba(0,174,236,.42);--ba-surface:rgba(255,255,255,.97);--ba-card:#fff;--ba-border:#e5eaf0;--ba-border-in:#d5dde5;--ba-ink:#17202a;--ba-ink-strong:#111827;--ba-ink-mid:#46515c;--ba-ink-soft:#6b7785;--ba-ink-faint:#8a95a1;--ba-dot-bg:#eef2f6;--ba-dot:#9aa6b2;--ba-good-bg:#e6f8ee;--ba-good:#19a974;--ba-warn-bg:#fff4e0;--ba-warn:#e8910c;--ba-slider-off:#c9d3dd;--ba-panel-shadow:rgba(21,32,43,.24);--ba-chevron:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%236b7785' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")}",
      ":host{position:fixed;right:18px;bottom:18px;z-index:2147483647;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:var(--ba-ink);transition:opacity .25s ease}",
      ":host(.ba-immersed){opacity:0;pointer-events:none}",
      ":host(.ba-lifted){bottom:84px}",
      "*{box-sizing:border-box}",
      "button,input,select{font:inherit}",
      // The rim is an inset shadow of one width all the way round. It used to
      // be a translucent border plus a highlight along the top edge only, which
      // left the ring bright and thick on top and faint at the bottom.
      ".ba-toggle{position:relative;display:grid;place-items:center;width:40px;height:40px;border:none;border-radius:50%;background:linear-gradient(135deg,var(--ba-grad-a),var(--ba-grad-b));color:#fff;box-shadow:0 8px 22px var(--ba-accent-shadow),0 0 0 1px rgba(255,255,255,.34) inset;cursor:pointer;padding:0;transition:transform .16s ease,box-shadow .16s ease}",
      ".ba-toggle:hover{transform:translateY(-1px);box-shadow:0 10px 28px var(--ba-accent-shadow),0 0 0 1px rgba(255,255,255,.34) inset}",
      ".ba-toggle:active{transform:scale(.93)}",
      ".ba-toggle svg{width:20px;height:20px;display:block}",
      // The badge sits beside the video on every page, so it never loops. The
      // bolt flickers once on hover, and once with a ring when zapBadge() marks
      // a server switch.
      ".ba-toggle:hover svg,.ba-toggle.ba-zap svg{animation:ba-strike .5s ease-out}",
      ".ba-toggle.ba-zap:after{content:'';position:absolute;inset:0;border-radius:50%;border:2px solid var(--ba-accent);opacity:0;pointer-events:none;animation:ba-burst .8s cubic-bezier(.2,.6,.35,1)}",
      "@keyframes ba-strike{0%,100%{transform:scale(1);opacity:1}18%{transform:scale(1.22) rotate(-6deg);opacity:.5}32%{opacity:1}46%{transform:scale(1.12) rotate(3deg);opacity:.65}62%{opacity:1}}",
      // 1.8 keeps the ring inside the 18px between the badge and the viewport edge.
      "@keyframes ba-burst{0%{opacity:.75;transform:scale(1)}100%{opacity:0;transform:scale(1.8)}}",
      ".ba-panel{display:none;flex-direction:column;position:absolute;right:0;bottom:48px;width:min(340px,calc(100vw - 36px));max-height:calc(100vh - 96px);padding:16px;border:1px solid var(--ba-border);border-radius:14px;background:var(--ba-surface);box-shadow:0 18px 46px var(--ba-panel-shadow);backdrop-filter:saturate(180%) blur(18px);-webkit-backdrop-filter:saturate(180%) blur(18px)}",
      ".ba-panel.open{display:flex}",
      ".ba-body{overflow-y:auto;min-height:0}",
      ".ba-head{display:flex;align-items:center;gap:8px;margin-bottom:14px}",
      ".ba-head>svg{width:18px;height:18px;color:var(--ba-accent);flex:0 0 auto}",
      ".ba-seg{position:relative;display:inline-grid;grid-template-columns:32px 32px;height:24px;border:1px solid var(--ba-border-in);border-radius:8px;background:var(--ba-dot-bg);overflow:hidden;flex:0 0 auto}",
      ".ba-seg-end{margin-left:auto}",
      ".ba-seg-thumb{position:absolute;z-index:0;top:0;bottom:0;left:0;width:50%;background:var(--ba-accent);border-radius:7px;transition:transform .2s cubic-bezier(.4,0,.2,1)}",
      ".ba-seg[data-active=\"1\"] .ba-seg-thumb{transform:translateX(100%)}",
      ".ba-seg-opt{position:relative;z-index:1;display:grid;place-items:center;border:none;background:none;padding:0;cursor:pointer;color:var(--ba-ink-soft);font-size:11px;font-weight:700;line-height:1;transition:color .18s ease}",
      ".ba-seg-opt svg{width:15px;height:15px;display:block}",
      ".ba-seg-opt[aria-pressed=\"true\"]{color:#fff}",
      "@media (prefers-reduced-motion:reduce){.ba-seg-thumb{transition:none}.ba-toggle:hover svg{animation:none}}",
      ".ba-hero{display:flex;flex-direction:column;align-items:center;text-align:center;padding:4px 0 14px}",
      ".ba-dot{position:relative;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;margin-bottom:8px;background:var(--ba-dot-bg);transition:background-color .3s ease}",
      ".ba-dot:after{content:'';position:relative;width:14px;height:14px;border-radius:50%;background:var(--ba-dot);transition:background-color .3s ease}",
      // syncMotion() sets ba-live while the state is in progress, and never
      // under prefers-reduced-motion. Smooth: two rings leave the dot half a
      // cycle apart while the dot breathes.
      ".ba-ring{position:absolute;inset:0;border-radius:50%;background:var(--ba-good);opacity:0;pointer-events:none}",
      ".ba-smooth.ba-live .ba-ring{animation:ba-ripple 2.8s cubic-bezier(.2,.6,.35,1) infinite}",
      ".ba-smooth.ba-live .ba-ring+.ba-ring{animation-delay:1.4s}",
      ".ba-smooth.ba-live:after{animation:ba-breathe 2.8s ease-in-out infinite}",
      "@keyframes ba-ripple{0%{opacity:.42;transform:scale(.3)}75%,100%{opacity:0;transform:scale(1.3)}}",
      "@keyframes ba-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}",
      // Testing: an arc circles the dot, as a spinner would.
      ".ba-testing.ba-live .ba-ring:first-child{inset:-4px;opacity:1;background:conic-gradient(transparent 25%,var(--ba-warn));-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2.5px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 2.5px),#000 calc(100% - 2px));animation:ba-spin 1s linear infinite}",
      "@keyframes ba-spin{to{transform:rotate(360deg)}}",
      // Buffering: a ring closes in on the dot, the smooth ripple in reverse,
      // and the dot dims until it arrives.
      ".ba-buffering.ba-live .ba-ring:first-child{background:var(--ba-warn);animation:ba-gather 1.5s cubic-bezier(.45,0,.85,.6) infinite}",
      ".ba-buffering.ba-live:after{animation:ba-dim 1.5s ease-in-out infinite}",
      "@keyframes ba-gather{0%{opacity:0;transform:scale(1.2)}25%{opacity:.34}100%{opacity:.12;transform:scale(.3)}}",
      "@keyframes ba-dim{0%,100%{opacity:1}55%{opacity:.5}}",
      ".ba-dot.ba-smooth{background:var(--ba-good-bg)}.ba-dot.ba-smooth:after{background:var(--ba-good)}",
      ".ba-dot.ba-testing,.ba-dot.ba-buffering,.ba-dot.ba-slow{background:var(--ba-warn-bg)}.ba-dot.ba-testing:after,.ba-dot.ba-buffering:after,.ba-dot.ba-slow:after{background:var(--ba-warn)}",
      ".ba-dot.ba-off:after{background:var(--ba-dot)}",
      ".ba-word{font-size:15px;font-weight:800;color:var(--ba-ink)}",
      // Notes are written to fit one line. When one can't (a custom host name,
      // a narrow window), balance the two lines rather than leave a stub.
      ".ba-subnote{font-size:11px;color:var(--ba-ink-soft);margin-top:2px;line-height:1.4;text-wrap:balance}",
      ".ba-count{font-size:11px;color:var(--ba-ink-faint);margin-top:6px;text-wrap:balance}",
      ".ba-speed{margin:0 0 10px;padding:10px 12px;border:1px solid var(--ba-border);border-radius:10px;background:var(--ba-card)}",
      ".ba-speed-top{display:flex;align-items:baseline;justify-content:space-between;gap:8px}",
      ".ba-speed-label{font-size:12px;font-weight:700;color:var(--ba-ink-mid)}",
      ".ba-speed-val{font-size:11px;color:var(--ba-ink-faint);white-space:nowrap}",
      ".ba-speed-val b{font-size:17px;color:var(--ba-accent);font-weight:800;margin-right:3px}",
      ".ba-spd-canvas{display:block;width:100%;height:46px;margin-top:6px}",
      ".ba-spd-foot{font-size:10px;color:var(--ba-ink-faint);margin-top:4px}",
      ".ba-spd-empty{display:none;font-size:11px;color:var(--ba-ink-faint);padding:8px 0 4px;text-align:center}",
      ".ba-speed.empty .ba-spd-canvas,.ba-speed.empty .ba-spd-foot,.ba-speed.empty .ba-speed-val{display:none}",
      ".ba-speed.empty .ba-spd-empty{display:block}",
      ".ba-switch-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 0;padding:10px 12px;border:1px solid var(--ba-border);border-radius:10px;background:var(--ba-card)}",
      ".ba-switch-row[hidden]{display:none}",
      ".ba-switch-text{display:grid;gap:2px}",
      ".ba-switch-title{font-size:13px;font-weight:750;color:var(--ba-ink)}",
      ".ba-switch-note{font-size:11px;color:var(--ba-ink-soft);line-height:1.3;text-wrap:balance}",
      ".ba-switch{position:relative;display:inline-flex;width:42px;height:24px;flex:0 0 auto}",
      ".ba-switch input{position:absolute;opacity:0;width:1px;height:1px}",
      ".ba-slider{position:absolute;inset:0;border-radius:999px;background:var(--ba-slider-off);cursor:pointer;transition:background .16s ease}",
      ".ba-slider:before{content:'';position:absolute;width:20px;height:20px;left:2px;top:2px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.22);transition:transform .16s ease}",
      ".ba-switch input:checked+.ba-slider{background:var(--ba-accent)}",
      ".ba-switch input:checked+.ba-slider:before{transform:translateX(18px)}",
      ".ba-retest{display:none;width:100%;height:38px;margin-top:4px;border:1px solid var(--ba-accent);border-radius:10px;background:var(--ba-accent);color:#fff;font-size:13px;font-weight:700;cursor:pointer}",
      ".ba-retest:hover{background:var(--ba-accent-strong);border-color:var(--ba-accent-strong)}",
      ".ba-adv-toggle{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;flex:0 0 auto;margin-top:10px;padding-top:11px;border:none;border-top:1px solid var(--ba-border);background:none;color:var(--ba-ink-soft);font-size:11px;font-weight:650;cursor:pointer}",
      ".ba-adv-toggle:hover{color:var(--ba-accent)}",
      ".ba-adv{display:none;margin-top:8px}",
      ".ba-adv.open{display:block}",
      ".ba-field{display:grid;grid-template-columns:96px 1fr;align-items:center;gap:9px;margin:9px 0;font-size:12px}",
      ".ba-field[hidden]{display:none}",
      ".ba-field span{color:var(--ba-ink-mid);font-weight:650}",
      ".ba-control,.ba-field input[type=text],.ba-field select{width:100%;min-width:0;height:32px;border:1px solid var(--ba-border-in);border-radius:8px;padding:0 9px;background:var(--ba-card);color:var(--ba-ink);outline:none;font-size:11px}",
      // Native <select> adds its own start inset on top of our padding (4px in
      // Chromium, 8px in WebKit), so its text never lined up with a text input.
      // Dropping the native appearance removes the inset; the chevron is ours.
      ".ba-field select{-webkit-appearance:none;appearance:none;padding-right:26px;background-image:var(--ba-chevron);background-repeat:no-repeat;background-position:right 8px center;background-size:8px 5px}",
      ".ba-swatches{display:flex;align-items:center;gap:7px;min-height:32px;flex-wrap:wrap}",
      ".ba-sw{width:22px;height:22px;border-radius:50%;padding:0;border:none;cursor:pointer;box-shadow:0 0 0 1px var(--ba-border-in) inset;transition:transform .12s ease}",
      ".ba-sw:hover{transform:scale(1.12)}",
      ".ba-sw[aria-pressed=\"true\"]{box-shadow:0 0 0 2px var(--ba-card),0 0 0 4px var(--ba-accent)}",
      ".ba-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}",
      ".ba-actions button{height:32px;border:1px solid var(--ba-border-in);border-radius:8px;background:var(--ba-card);color:var(--ba-ink);padding:0 11px;cursor:pointer;font-size:12px;font-weight:700}",
      ".ba-actions button.primary{border-color:var(--ba-accent);background:var(--ba-accent);color:#fff}",
      ".ba-mini{font-size:11px;color:var(--ba-ink-soft);margin:8px 0 0;line-height:1.4}"
    ].join("");

    const toggle = document.createElement("button");
    toggle.className = "ba-toggle";
    toggle.type = "button";
    toggle.title = "Bilibili Accelerator";
    toggle.setAttribute("aria-label", "Bilibili Accelerator");
    toggle.innerHTML = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M13 2 4 14h7l-1 8 10-13h-7l1-7Z\"/></svg>";
    toggle.addEventListener("mouseenter", function () { if (immersive) { revealBadge(); } });
    toggle.addEventListener("animationend", function (event) {
      if (event.animationName === "ba-burst") {
        toggle.classList.remove("ba-zap");
      }
    });

    const panel = document.createElement("section");
    panel.className = "ba-panel";
    panel.id = PANEL_ID;

    // Header: ⚡ mark + theme toggle (left), language toggle (right). The product
    // name is dropped — the mark carries identity and frees room for the toggle.
    const head = document.createElement("div");
    head.className = "ba-head";
    head.innerHTML = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M13 2 4 14h7l-1 8 10-13h-7l1-7Z\"/></svg>";

    // Theme toggle (sun | moon). Tapping a side picks it explicitly; the thumb
    // sits on the resolved side until then. Default stays "system".
    const themeSeg = createSegToggle("ba-theme-seg", [
      { html: SUN_SVG, value: "light", label: t("themeLight") },
      { html: MOON_SVG, value: "dark", label: t("themeDark") }
    ], resolveTheme() === "dark" ? 1 : 0, function (value) {
      saveConfig(Object.assign({}, config, { theme: value }));
      applyTheme();
    });
    head.appendChild(themeSeg);

    // Language toggle (EN | 中), pushed to the right edge of the header.
    const langSeg = createSegToggle("ba-lang-seg", [
      { html: "EN", value: "en" },
      { html: "中", value: "zh" }
    ], lang() === "zh" ? 1 : 0, function (value) {
      if (config.lang === value) {
        return;
      }
      saveConfig(Object.assign({}, config, { lang: value }));
      applyLang();
    });
    langSeg.classList.add("ba-seg-end");
    head.appendChild(langSeg);

    // Hero status
    const hero = document.createElement("div");
    hero.className = "ba-hero";
    const dot = document.createElement("div");
    dot.id = "ba-dot";
    dot.className = "ba-dot";
    for (let i = 0; i < 2; i += 1) {
      const ring = document.createElement("span");
      ring.className = "ba-ring";
      dot.appendChild(ring);
    }
    const word = document.createElement("div");
    word.id = "ba-word";
    word.className = "ba-word";
    const subnote = document.createElement("div");
    subnote.id = "ba-note";
    subnote.className = "ba-subnote";
    const count = document.createElement("div");
    count.id = "ba-count";
    count.className = "ba-count";
    hero.appendChild(dot);
    hero.appendChild(word);
    hero.appendChild(subnote);
    hero.appendChild(count);

    // Live speed card
    const speedCard = document.createElement("div");
    speedCard.id = "ba-speed";
    speedCard.className = "ba-speed empty";
    const speedTop = document.createElement("div");
    speedTop.className = "ba-speed-top";
    const speedLabel = document.createElement("span");
    speedLabel.className = "ba-speed-label";
    speedLabel.id = "ba-spd-label";
    speedLabel.textContent = t("spdTitle");
    const speedVal = document.createElement("span");
    speedVal.className = "ba-speed-val";
    const speedNow = document.createElement("b");
    speedNow.id = "ba-spd-now";
    speedNow.textContent = "0.0";
    const speedUnit = document.createElement("span");
    speedUnit.id = "ba-spd-unit";
    speedUnit.textContent = t("spdUnit");
    speedVal.appendChild(speedNow);
    speedVal.appendChild(speedUnit);
    speedTop.appendChild(speedLabel);
    speedTop.appendChild(speedVal);
    const speedCanvas = document.createElement("canvas");
    speedCanvas.id = "ba-spd-canvas";
    speedCanvas.className = "ba-spd-canvas";
    const speedFoot = document.createElement("div");
    speedFoot.className = "ba-spd-foot";
    speedFoot.id = "ba-spd-foot";
    const speedEmpty = document.createElement("div");
    speedEmpty.className = "ba-spd-empty";
    speedEmpty.dataset.i18n = "spdWaiting";
    speedEmpty.textContent = t("spdWaiting");
    speedCard.appendChild(speedTop);
    speedCard.appendChild(speedCanvas);
    speedCard.appendChild(speedFoot);
    speedCard.appendChild(speedEmpty);

    // Master switch
    const master = createSwitchRow("masterTitle", "masterNote",
      config.enabled, function (checked) {
        saveConfig(Object.assign({}, config, { enabled: checked }));
        if (!checked) {
          state.status = "off";
        } else if (state.status === "off") {
          state.status = "idle";
        }
        renderStatus();
      });
    master.querySelector("input").id = "ba-master";

    // Contextual action: one race now, for the fragment the player is on. It
    // follows the same rule as an automatic race and never saves anything.
    const retestButton = document.createElement("button");
    retestButton.id = "ba-retest";
    retestButton.className = "ba-retest";
    retestButton.type = "button";
    retestButton.dataset.i18n = "retest";
    retestButton.textContent = t("retest");
    retestButton.addEventListener("click", function () { retest(); });

    // Advanced toggle (pinned at panel bottom) + section. Keeping the toggle as
    // the bottom-most element means expanding grows the panel upward while the
    // toggle stays under the cursor — click to expand, click again to collapse.
    const adv = document.createElement("div");
    adv.className = "ba-adv";
    const advToggle = document.createElement("button");
    advToggle.className = "ba-adv-toggle";
    advToggle.id = "ba-adv-toggle";
    advToggle.type = "button";
    advToggle.innerHTML = "<span id=\"ba-adv-label\"></span><span id=\"ba-adv-arrow\">▾</span>";
    advToggle.addEventListener("click", function () {
      const open = adv.classList.toggle("open");
      setAdvToggleLabel(open);
    });

    const selection = createSelect([
      { value: "auto", key: "selAuto" },
      { value: "fixed", key: "selFixed" }
    ], config.selection, function (value) {
      saveConfig(Object.assign({}, config, { selection: value }));
      syncHostControls();
      renderStatus();
    });

    // What the fixed server is used for. In auto mode the routing engine picks
    // healthy hosts from measurements, so neither this nor the Akamai rewrite
    // applies there and both rows are hidden.
    const mode = createSelect([
      { value: "bad-only", key: "modeBad" },
      { value: "force", key: "modeForce" }
    ], config.mode, function (value) {
      saveConfig(Object.assign({}, config, { mode: value }));
      renderStatus();
    });
    const modeField = createField("fWhen", mode);
    const akamaiRow = createSwitchRow("akamaiTitle", "akamaiNote",
      config.rewriteAkamai, function (checked) {
        saveConfig(Object.assign({}, config, { rewriteAkamai: checked }));
      });

    const hostInput = document.createElement("input");
    hostInput.type = "text";
    hostInput.id = "ba-custom-host";
    hostInput.className = "ba-control";
    hostInput.dataset.i18nPlaceholder = "hostPlaceholder";
    hostInput.placeholder = t("hostPlaceholder");
    const customHostField = createField("fCustomHost", hostInput);
    const hostSelect = document.createElement("select");
    hostSelect.id = "ba-fixed-host";
    hostSelect.className = "ba-control";
    core.CANDIDATE_POOL.forEach(function (h) {
      const option = document.createElement("option");
      option.value = h;
      option.textContent = h;
      hostSelect.appendChild(option);
    });
    // This sentinel belongs only to the UI; never persist it as a host.
    hostSelect.appendChild(makeOption("custom", "hostCustom", ""));
    const fixedHostField = createField("fFixed", hostSelect);

    // Show the host in use. Only fixed mode displays these rows, and in fixed
    // mode nothing but these two controls changes pcdnHost.
    function syncHostControls() {
      const fixed = config.selection === "fixed";
      const listed = core.CANDIDATE_POOL.indexOf(config.pcdnHost) !== -1;
      hostSelect.value = listed ? config.pcdnHost : "custom";
      hostInput.value = config.pcdnHost;
      fixedHostField.hidden = !fixed;
      customHostField.hidden = !fixed || listed;
      modeField.hidden = !fixed;
      akamaiRow.hidden = !fixed;
    }
    syncHostControls();

    hostInput.addEventListener("change", function () {
      const value = hostInput.value.trim();
      if (value) {
        saveConfig(Object.assign({}, config, { pcdnHost: value }));
      }
      // An empty address is never saved: this puts the host in use back.
      syncHostControls();
    });
    hostSelect.addEventListener("change", function () {
      if (hostSelect.value === "custom") {
        customHostField.hidden = false;
        hostInput.focus();
        hostInput.select();
        return;
      }
      saveConfig(Object.assign({}, config, { pcdnHost: hostSelect.value }));
      syncHostControls();
    });

    const mcdn = createSelect([
      { value: "proxy-all", key: "mcdnAll" },
      { value: "proxy-v1", key: "mcdnV1" },
      { value: "replace", key: "mcdnReplace" }
    ], config.mcdnStrategy, function (value) {
      saveConfig(Object.assign({}, config, { mcdnStrategy: value }));
    });

    const portRow = createSwitchRow("portTitle", "portNote",
      config.portHeuristic, function (checked) {
        saveConfig(Object.assign({}, config, { portHeuristic: checked }));
      });

    const stallRow = createSwitchRow("stallTitle", "stallNote",
      config.stallRecovery, function (checked) {
        saveConfig(Object.assign({}, config, { stallRecovery: checked }));
      });

    const splitRow = createSwitchRow("splitTitle", "splitNote",
      config.parallelFetch, function (checked) {
        saveConfig(Object.assign({}, config, { parallelFetch: checked }));
      });

    const p2pRow = createSwitchRow("p2pTitle", "p2pNote",
      config.p2pGuard, function (checked) {
        saveConfig(Object.assign({}, config, { p2pGuard: checked }));
      });

    const diag = document.createElement("button");
    diag.type = "button";
    diag.dataset.i18n = "diag";
    diag.textContent = t("diag");
    diag.addEventListener("click", function () {
      const text = JSON.stringify(buildDiagnostics(), null, 2);
      try {
        root.navigator.clipboard.writeText(text);
        diag.textContent = t("diagCopied");
        setTimeout(function () { diag.textContent = t("diag"); }, 1500);
      } catch (_) {
        console.info("[BiliAccelerator] diagnostics", text);
        diag.textContent = t("diagConsole");
      }
    });

    const reload = document.createElement("button");
    reload.type = "button";
    reload.className = "primary";
    reload.dataset.i18n = "reload";
    reload.textContent = t("reload");
    reload.addEventListener("click", function () { root.location.reload(); });

    const actions = document.createElement("div");
    actions.className = "ba-actions";
    actions.appendChild(diag);
    actions.appendChild(reload);

    adv.appendChild(createSwatchField("fAccent", createAccentPicker()));
    adv.appendChild(createField("fServer", selection));
    adv.appendChild(fixedHostField);
    adv.appendChild(customHostField);
    adv.appendChild(modeField);
    adv.appendChild(createField("fMcdn", mcdn));
    adv.appendChild(portRow);
    adv.appendChild(stallRow);
    adv.appendChild(splitRow);
    adv.appendChild(akamaiRow);
    adv.appendChild(p2pRow);
    adv.appendChild(actions);

    // Scrollable body holds everything; the advanced toggle is pinned below it
    // as a footer so it never moves when the section expands.
    const body = document.createElement("div");
    body.className = "ba-body";
    body.appendChild(head);
    body.appendChild(hero);
    body.appendChild(speedCard);
    body.appendChild(master);
    body.appendChild(retestButton);
    body.appendChild(adv);

    panel.appendChild(body);
    panel.appendChild(advToggle);

    function closePanel() {
      if (!panel.classList.contains("open")) {
        return;
      }
      panel.classList.remove("open");
      if (immersive) {
        revealBadge();
      }
    }

    toggle.addEventListener("click", function () {
      panel.classList.toggle("open");
      renderStatus();
      if (panel.classList.contains("open")) {
        drawSpeed();
        updateSpeedReadouts();
      }
      if (!immersive) {
        return;
      }
      if (panel.classList.contains("open")) {
        if (revealTimer) {
          clearTimeout(revealTimer);
          revealTimer = null;
        }
        setBadgeHidden(false);
      } else {
        revealBadge();
      }
    });

    document.addEventListener("click", function (event) {
      if (!panel.classList.contains("open")) {
        return;
      }
      const path = typeof event.composedPath === "function" ? event.composedPath() : [];
      if (path.indexOf(host) !== -1 || event.target === host) {
        return;
      }
      closePanel();
    });

    shadow.appendChild(style);
    shadow.appendChild(panel);
    shadow.appendChild(toggle);
    document.documentElement.appendChild(host);
    applyLang();
    applyTheme();
    watchSystemTheme();
  }

  // ---- external config bridge (extension popup → page) -------------------

  function installConfigBridge() {
    if (typeof root.addEventListener !== "function") {
      return;
    }
    root.addEventListener("message", function (event) {
      if (event.source !== root) {
        return;
      }
      const data = event.data;
      if (data && data.__biliAccel === "config" && data.config) {
        saveConfig(Object.assign({}, config, data.config));
        applyLang();
        applyTheme();
      }
    });
  }

  root.BiliAccelerator = {
    getConfig: function () { return Object.assign({}, config); },
    setConfig: function (next) { saveConfig(Object.assign({}, config, next || {})); renderStatus(); applyTheme(); return this.getConfig(); },
    getStats: function () { return JSON.parse(JSON.stringify(state)); },
    getDiagnostics: function () { return buildDiagnostics(); },
    rewriteUrl: function (url) { return core.rewriteUrl(url, rewriteConfig()); },
    retest: function () { return retest(); }
  };

  dropLegacyRankings();
  patchJsonParse();
  patchFetch();
  patchXHR();
  patchGlobalPlayInfo("__playinfo__");
  patchGlobalPlayInfo("__INITIAL_STATE__");
  patchGlobalPlayInfo("__NEPTUNE_IS_MY_WAIFU__"); // live room initial state
  installP2PGuard();
  installConfigBridge();

  function bootstrapUi() {
    installUi();
    installImmersiveWatch();
    installSpeedMeter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrapUi, { once: true });
  } else {
    bootstrapUi();
  }

  console.info("[BiliAccelerator] installed", root.BiliAccelerator.getConfig());
})(typeof globalThis !== "undefined" ? globalThis : window);

