/* Yalancılar Kahvesi: çevrim içi masada sesli konuşma. Bu dosya ancak masada biri mikrofonunu açınca iner; kimse kullanmazsa hiçbir yük getirmez.
   Ses telefondan telefona doğrudan gider (WebRTC, yalnızca ses, tek kanal, en çok 24 kbit/sn). İki ağ buna izin vermiyorsa Cloudflare'in aracısından (TURN) şifreli geçer; oyun sunucusu yalnızca iki tarafı tanıştırır, ses kaydedilmez.
   Konuşan her dinleyene ayrı tek yönlü bağlantı açar; dinleyen mikrofon izni vermez. */
const IST = { video: false, audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } };
const ICE = [{ urls: "stun:stun.cloudflare.com:3478" }], BIT = 24000;
export const varMi = () => !!(window.RTCPeerConnection && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
/* yalnızca opus, sessizlikte veri göndermez */
const kisalt = s => s.replace(/(a=fmtp:(\d+) [^\r\n]*useinbandfec=1)[^\r\n]*/g, "$1;stereo=0;sprop-stereo=0;usedtx=1;maxaveragebitrate=" + BIT);
const opus = t => { try { const l = RTCRtpReceiver.getCapabilities("audio").codecs.filter(c => /opus/i.test(c.mimeType)); if (l.length && t.setCodecPreferences) t.setCodecPreferences(l); } catch (e) { } };
/* adresler toplanınca tek ileti gider: sunucuya az yük */
const topla = pc => new Promise(r => { if (pc.iceGatheringState === "complete") return r(); const z = setTimeout(r, 1800); pc.addEventListener("icegatheringstatechange", () => { if (pc.iceGatheringState === "complete") { clearTimeout(z); r(); } }); });

export function kur({ yolla, degisti, engelMi, kapandi, kurulamadi }) {
  let akis = null, tamam = false, haberZ = 0, aygitZ = -1e9, sonD = [], seviyeSes = 1, isteniyor = false, no = Math.floor(Math.random() * 1e6), kapNo = 0; const giden = new Map(), gelen = new Map(), acik = new Set(), kopan = new Map(), alNo = new Map();
  /* aracının geçici anahtarı bir kez istenir, 50 dakika kullanılır; 2,5 saniyede gelmezse doğrudan bağlantı denenir */
  let ice = null, iceZ = 0, iceBek = null, iceGel = null; const iceAl = () => ice && performance.now() - iceZ < 3e6 ? Promise.resolve(ice) : iceBek || (iceBek = new Promise(r => { const z = setTimeout(() => iceGel && iceGel([]), 2500); iceGel = l => { clearTimeout(z); iceBek = iceGel = null; if (l.length) { ice = l; iceZ = performance.now(); } r(l.length ? l : ICE); }; yolla({ t: "aktar" }); }));
  const kapat1 = (m, y) => { const p = m.get(y); if (!p) return; m.delete(y); try { p.pc.onconnectionstatechange = p.pc.ontrack = null; p.pc.close(); } catch (e) { } if (p.el) { p.el.pause(); p.el.srcObject = null; } };
  async function sun(y) {
    if (!akis || engelMi(y)) return; const sv = await iceAl(); if (!akis || engelMi(y)) return; kapat1(giden, y); const pc = new RTCPeerConnection({ iceServers: sv, bundlePolicy: "max-bundle" }), p = { pc, n: ++no }; giden.set(y, p);
    try {
      const t = pc.addTransceiver(akis.getAudioTracks()[0], { direction: "sendonly", streams: [akis] }); opus(t);
      pc.onconnectionstatechange = () => { if (giden.get(y) !== p) return; if (pc.connectionState === "connected") { kopan.delete(y); const a = t.sender.getParameters(); if (a.encodings && a.encodings[0]) { a.encodings[0].maxBitrate = BIT; t.sender.setParameters(a).catch(() => { }); } } else if (pc.connectionState === "failed") olmadi(y, p); };
      await pc.setLocalDescription(await pc.createOffer()); await topla(pc); if (giden.get(y) === p) { yolla({ t: "rtc", kime: y, d: { o: kisalt(pc.localDescription.sdp), n: p.n } }); setTimeout(() => { if (pc.connectionState !== "connected") olmadi(y, p); }, 12000); }   // karşı taraftan cevap hiç gelmediyse tarayıcı "failed" demez
    } catch (e) { if (giden.get(y) === p) kapat1(giden, y); }
  }
  function olmadi(y, p) { if (giden.get(y) !== p) return; kapat1(giden, y); const k = (kopan.get(y) || 0) + 1; kopan.set(y, k); if (k === 3) kurulamadi(y); yine(y, k < 3 ? 1500 * k : 20000); }
  /* bağlantı kurulamadıysa ya da koptuysa yeniden denenir: önce sık, sonra 20 saniyede bir. İnternet yokken beklenir, gelince hemen denenir (cevrimici) */
  function yine(y, ms) { setTimeout(() => { if (akis && !giden.has(y) && sonD.includes(y) && navigator.onLine !== false) sun(y); }, ms); }
  const cevrimici = () => { if (akis) sonD.forEach(y => { const p = giden.get(y); if (!p || !/^(connected|connecting|new)$/.test(p.pc.connectionState)) { kopan.delete(y); sun(y); } }); }; addEventListener("online", cevrimici);
  /* sunucuya "mikrofonum açık" haberi: cevap gelmezse yinelenir */
  function haber(n = 0) { clearTimeout(haberZ); if (!akis || tamam || n > 5) return; yolla({ t: "mik", v: true }); haberZ = setTimeout(() => haber(n + 1), 2500); }
  /* telefon araması mikrofonu susturur: 2,5 saniye sürerse mikrofon kapanır ve arama bitince kendiliğinden açılmaz. Kulaklık takılıp çıkarılınca yalnızca aygıt değişir, konuşma sürer */
  try { navigator.mediaDevices.addEventListener("devicechange", () => { aygitZ = performance.now(); }); } catch (e) { }
  function izle(t) {
    let z = 0; t.onmute = () => { clearTimeout(z); z = setTimeout(() => { if (akis && akis.getAudioTracks()[0] === t && t.muted) bosalt(); }, 2500); }; t.onunmute = () => clearTimeout(z);
    t.onended = () => { clearTimeout(z); setTimeout(async () => {
      if (!akis || akis.getAudioTracks()[0] !== t) return; if (performance.now() - aygitZ > 3000 || document.hidden) return bosalt();
      try { const a = await navigator.mediaDevices.getUserMedia(IST), y = a.getAudioTracks()[0]; if (!akis || akis.getAudioTracks()[0] !== t || document.hidden) return a.getTracks().forEach(q => q.stop()); akis = a; try { y.contentHint = "speech"; } catch (e) { } izle(y); giden.forEach(p => p.pc.getSenders().forEach(s => s.replaceTrack(y).catch(() => { }))); } catch (e) { bosalt(); }
    }, 700); };
  }
  const bosalt = () => { if (!akis) return; birak(); yolla({ t: "mik", v: false }); kapandi(); };
  async function al(y, d) {
    kapat1(gelen, y); const ist = (alNo.get(y) || 0) + 1; alNo.set(y, ist); const sv = await iceAl(); if (engelMi(y) || !acik.has(y) || alNo.get(y) !== ist) return; const pc = new RTCPeerConnection({ iceServers: sv, bundlePolicy: "max-bundle" }), p = { pc, el: null, rx: null, ts: 0, z: 0, v: 0 }; gelen.set(y, p);
    pc.ontrack = e => { if (e.track.kind !== "audio" || p.el) return; p.rx = e.receiver; const a = p.el = new Audio(); a.autoplay = true; a.srcObject = new MediaStream([e.track]); duzey(p, y); a.play().catch(() => { }); };
    pc.onconnectionstatechange = () => { if (gelen.get(y) === p && pc.connectionState === "failed") kapat1(gelen, y); };
    try { await pc.setRemoteDescription({ type: "offer", sdp: d.o }); await pc.setLocalDescription(await pc.createAnswer()); await topla(pc); if (gelen.get(y) === p) yolla({ t: "rtc", kime: y, d: { c: kisalt(pc.localDescription.sdp), n: d.n } }); } catch (e) { if (gelen.get(y) === p) kapat1(gelen, y); }
  }
  const duzey = (p, y) => { if (!p.el) return; const k = engelMi(y); p.el.muted = k || seviyeSes < .02; try { p.el.volume = seviyeSes; } catch (e) { } };
  function birak() { kapNo++; clearTimeout(haberZ); tamam = false; sonD = []; if (akis) { akis.getTracks().forEach(t => { t.onended = t.onmute = t.onunmute = null; t.stop(); }); akis = null; } [...giden.keys()].forEach(y => kapat1(giden, y)); kopan.clear(); }
  return {
    acik: () => !!akis, acikMi: y => acik.has(y),
    /* düğmeye basınca: izin yalnızca burada istenir */
    async ac() {
      if (akis || isteniyor) return "bekle"; isteniyor = true; const k = kapNo; let a = null;
      try { a = await navigator.mediaDevices.getUserMedia(IST); } catch (e) { return e && (e.name === "NotFoundError" || e.name === "NotReadableError") ? "yok" : "izin"; } finally { isteniyor = false; }
      if (k !== kapNo || document.hidden) { a.getTracks().forEach(t => t.stop()); return "bekle"; }   // izin penceresi açıkken oyundan çıkıldı
      akis = a; const t = a.getAudioTracks()[0]; try { t.contentHint = "speech"; } catch (e) { } izle(t); tamam = false; haber(); return "ok";
    },
    kapa() { const v = !!akis; birak(); if (v) yolla({ t: "mik", v: false }); return v; },
    /* masa sunucusuyla bağlantı kısa süre koptu: mikrofon açık kalır, sesli bağlantılar masaya dönünce (yenidenBagla) yeniden kurulur */
    kop() { clearTimeout(haberZ); tamam = false; [...giden.keys()].forEach(y => kapat1(giden, y)); [...gelen.keys()].forEach(y => kapat1(gelen, y)); acik.clear(); kopan.clear(); },
    yenidenBagla() { if (akis && !tamam) haber(); },
    /* maçtan çıkış, arka plan: her şey kapanır */
    bitir() { const v = !!akis; birak(); if (v) yolla({ t: "mik", v: false }); [...gelen.keys()].forEach(y => kapat1(gelen, y)); acik.clear(); return v; },
    gel(m) {
      if (m.t === "mik") { m.v ? acik.add(m.kim) : acik.delete(m.kim); if (!m.v) kapat1(gelen, m.kim); degisti(); }
      else if (m.t === "mikTamam") { clearTimeout(haberZ); if (akis) { tamam = true; sonD = m.d.slice(); m.d.forEach(sun); } }
      else if (m.t === "aktar") { if (iceGel) iceGel(Array.isArray(m.ice) ? m.ice : []); }
      else if (m.t === "dinle") { kopan.delete(m.kim); if (akis && !sonD.includes(m.kim)) sonD.push(m.kim); sun(m.kim); }
      else if (m.t === "rtc" && m.d) { if (typeof m.d.o === "string") al(m.kim, m.d); else if (typeof m.d.c === "string") { const p = giden.get(m.kim); if (p && p.n === m.d.n && p.pc.signalingState === "have-local-offer") p.pc.setRemoteDescription({ type: "answer", sdp: m.d.c }).catch(() => kapat1(giden, m.kim)); } }
    },
    sesDuzey(v) { seviyeSes = v; gelen.forEach(duzey); },
    /* engel ya da sessize alma değişti */
    yenile() { gelen.forEach(duzey); giden.forEach((p, y) => { if (engelMi(y)) kapat1(giden, y); }); degisti(); },
    /* konuşanın o anki ses düzeyi 0…1; saniyede en çok 20 kez okunur */
    seviye(y) { const p = gelen.get(y); if (!p || !p.rx || engelMi(y)) return 0; const z = performance.now(); if (z - p.z > 48) { p.z = z; const s = p.rx.getSynchronizationSources()[0]; if (s && s.timestamp !== p.ts) { p.ts = s.timestamp; p.sz = z; const h = Math.min(1, Math.max(0, (s.audioLevel || 0) - .008) * 5.5); p.v += (h - p.v) * (h > p.v ? .75 : .4); } else if (z - (p.sz || 0) > 220) p.v = 0; } return p.v; },
    /* ölçüm: bağlantı sayısı, durum, giden ve gelen bayt */
    async olcum() { const L = { giden: giden.size, gelen: gelen.size, bagli: 0, tx: 0, rx: 0 }; for (const m of [giden, gelen]) for (const p of m.values()) { if (p.pc.connectionState === "connected") L.bagli++; (await p.pc.getStats()).forEach(s => { if (s.type === "transport") { L.tx += s.bytesSent || 0; L.rx += s.bytesReceived || 0; } }); } return L; }
  };
}
