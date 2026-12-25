const CONFIG = {
  letterMessage:
    "Feliz Navidad, mi querida Anieerx. Quería regalarte algo hecho con mis propias manos y código para recordarte lo especial que eres para mí en estas fechas...\n\n" +
    "Desde que llegaste a mi vida, incluso los días más grises tienen un brillo distinto. Te has convertido en mi lugar favorito, en la calma que abraza mis pensamientos y en la luna que ilumina mis noches.\n\n" +
    "Admiro tu forma de ser, tu risa sincera y la magia silenciosa con la que haces que todo a tu alrededor sea más bonito. Si pudiera elegir de nuevo entre mil caminos, te volvería a elegir a ti una y mil veces más.\n\n" +
    "Deseo que esta Navidad te regale paz, abrazos eternos y sueños cumplidos... y que me permitas seguir escribiendo contigo muchos inviernos más.",
  highlights: [
    { phrase: "lo especial que eres para mí", className: "ink-underline" },
    { phrase: "mi lugar favorito", className: "ink-circle" },
    { phrase: "te volvería a elegir a ti una y mil veces más", className: "ink-underline" }
  ],
  hiddenNotes: [
    "Admiro tu autenticidad, la dulzura en tus pequeños gestos y cómo logras alegrarme el día con tan solo existir.",
    "Cuando todo afuera hace ruido, pensar en ti es ese refugio tibio donde siempre quiero quedarme.",
    "Prometo estar contigo en los días luminosos y también en las tormentas, cuidando siempre tu sonrisa."
  ],
  albumQuote:
    "No necesito mil palabras para explicar lo que siento; basta mirar estos instantes contigo para recordar que mi lugar favorito siempre es a tu lado.",
  tvQuoteTop: "“You know where to find me, and I know where to look.”",
  spotifyNote:
    "Hasta la música sabe que encajamos, Daniela. Cada canción que compartimos se vuelve un pedacito nuestro.",
  secretWishMessage:
    "Si esta noche sonara Lovers Rock en la oscuridad, me recordaría exactamente a lo que siento contigo, Daniela: ese instante donde el mundo se apaga, el ruido desaparece y solo importa quedarme cerca de ti.\n\n" +
    "Porque amar de verdad no necesita promesas exageradas; basta con saber que cuando las luces bajan y el frío llega, tú eres el lugar al que siempre quiero volver. Si yo fuera la luna, solo te pediría que brilles conmigo para siempre.\n\n" +
    "Feliz Navidad, mi querida Daniela. Gracias por ser mi melodía favorita.",
  trackNames: {
    track1: "Pista I · Invierno",
    track2: "Side B · Lovers Rock"
  },
  targetVolume: 0.6,
  fadeInSeconds: 2,
  crossfadeSeconds: 2.2
};

const els = {
  asciiCanvas: document.getElementById("ascii-canvas"),
  snowCanvas: document.getElementById("snow-canvas"),
  fireCanvas: document.getElementById("fire-canvas"),
  fxCanvas: document.getElementById("fx-canvas"),
  digitizeCanvas: document.getElementById("digitize-canvas"),
  codeTerminal: document.getElementById("code-terminal"),
  terminalBody: document.getElementById("terminal-body"),
  envelopeScene: document.getElementById("envelope-scene"),
  envelopeHint: document.getElementById("envelope-hint"),
  envelopeWrapper: document.getElementById("envelope-wrapper"),
  envelope: document.getElementById("envelope"),
  envelopeFlap: document.getElementById("envelope-flap"),
  letterPreview: document.getElementById("letter-preview"),
  waxSeal: document.getElementById("wax-seal"),
  sealHalfLeft: document.getElementById("seal-half-left"),
  sealHalfRight: document.getElementById("seal-half-right"),
  sealCrackPath: document.getElementById("seal-crack-path"),
  letterShell: document.getElementById("letter-shell"),
  letterCard: document.getElementById("letter-card"),
  letterSheen: document.getElementById("letter-sheen"),
  foldTop: document.getElementById("fold-top"),
  foldBottom: document.getElementById("fold-bottom"),
  creaseTop: document.getElementById("crease-top"),
  creaseBottom: document.getElementById("crease-bottom"),
  typewriterOutput: document.getElementById("typewriter-output"),
  hiddenNotes: document.getElementById("hidden-notes"),
  noteRevealBox: document.getElementById("note-reveal-box"),
  tactileStamps: document.getElementById("tactile-stamps"),
  signatureBlock: document.getElementById("signature-block"),
  noxSvg: document.getElementById("nox-signature"),
  wishCtaWrap: document.getElementById("wish-cta-wrap"),
  albumBtn: document.getElementById("album-btn"),
  wishBtn: document.getElementById("wish-btn"),
  albumModal: document.getElementById("album-modal"),
  albumBackdrop: document.getElementById("album-backdrop"),
  albumScrollWrap: document.getElementById("album-scroll-wrap"),
  albumCard: document.getElementById("album-card"),
  albumClose: document.getElementById("album-close"),
  albumQuote: document.getElementById("album-quote"),
  secretModal: document.getElementById("secret-modal"),
  secretScrollWrap: document.getElementById("secret-scroll-wrap"),
  secretCard: document.getElementById("secret-card"),
  secretSheen: document.getElementById("secret-sheen"),
  secretBackdrop: document.getElementById("secret-backdrop"),
  secretClose: document.getElementById("secret-close"),
  tvQuoteTop: document.getElementById("tv-quote-top"),
  spotifyNote: document.getElementById("spotify-note"),
  secretMessage: document.getElementById("secret-message"),
  tvFooterNote: document.getElementById("tv-footer-note"),
  robloxPolaroid: document.getElementById("roblox-polaroid"),
  vinylDisc: document.getElementById("vinyl-disc"),
  playerProgress: document.querySelector(".player-progress"),
  playerTimes: document.querySelectorAll(".player-times span"),
  photoLightbox: document.getElementById("photo-lightbox"),
  lightboxBackdrop: document.getElementById("lightbox-backdrop"),
  lightboxFrame: document.getElementById("lightbox-frame"),
  lightboxClose: document.getElementById("lightbox-close"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxCaption: document.getElementById("lightbox-caption"),
  musicToggle: document.getElementById("music-toggle"),
  npTrack: document.getElementById("np-track"),
  audioCarta: document.getElementById("audio-carta"),
  audioDeseo: document.getElementById("audio-deseo"),
  sparkleLayer: document.getElementById("sparkle-layer")
};

const state = {
  opened: false,
  sealReady: false,
  isPaused: false,
  activeAudio: els.audioCarta,
  wishTriggered: false,
  snowActive: false,
  pointerX: window.innerWidth * 0.5,
  pointerY: window.innerHeight * 0.4,
  fireParticles: [],
  fireLoopRunning: false,
  wireframes: [],
  trailParticles: [],
  fxLoopRunning: false,
  lastTrailTime: 0,
  audioCtx: null,
  analyser: null,
  freqData: null,
  audioEnergy: 0,
  tiltX: 0,
  tiltY: 0,
  gyroEnabled: false,
  signatureDone: false,
  ripples: [],
  shootingStars: [],
  nextStarAt: 3500,
  activeAsciiTimers: new Map()
};

const ASCII_GLYPHS = [".", ":", "+", "*", "0", "1", "✦", "#"];

/* =========================================================
   0. HÁPTICA + SONIDOS SINTETIZADOS (WEB AUDIO)
   ========================================================= */
function haptic(pattern) {
  try {
    if (navigator && typeof navigator.vibrate === "function") navigator.vibrate(pattern);
  } catch (_) {}
}

function getSfxContext() {
  if (state.isPaused) return null;
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try { state.audioCtx = new AudioCtx(); } catch (_) { return null; }
  }
  if (state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {});
  return state.audioCtx;
}

const SFX = {
  waxCrack() {
    const ctx = getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufLen = Math.floor(ctx.sampleRate * 0.14);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.22));
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass"; filter.frequency.setValueAtTime(1650, now); filter.Q.setValueAtTime(1.6, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    noise.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    noise.start(now);
  },

  paperUnfold() {
    const ctx = getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufLen = Math.floor(ctx.sampleRate * 0.55);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufLen) * Math.PI);
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass"; filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(1200, now + 0.35); filter.Q.setValueAtTime(0.9, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now); gain.gain.linearRampToValueAtTime(0.09, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    noise.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    noise.start(now);
  },

  fireCrackle(durationSec = 0.7) {
    const ctx = getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufLen = Math.floor(ctx.sampleRate * durationSec);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const spark = Math.random() < 0.0035 ? (Math.random() * 2 - 1) * 1.4 : (Math.random() * 2 - 1) * 0.12;
      data[i] = spark * Math.sin((i / bufLen) * Math.PI);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass"; filter.frequency.setValueAtTime(2200, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, now); gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    noise.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    noise.start(now);
  },

  chime(freq = 660) {
    const ctx = getSfxContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now); osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.18);
    gain.gain.setValueAtTime(0.001, now); gain.gain.linearRampToValueAtTime(0.045, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.3);
  }
};

/* =========================================================
   1. ANIMACIÓN DE LETRAS ESTILO DIGITALIZACIÓN ASCII (IGUAL QUE EL SOBRE)
   Un frente vivo de caracteres ASCII (.,:+*01✦#) recorre y forma
   cada letra hasta cristalizar en el mensaje real.
   ========================================================= */
function cancelAsciiText(container) {
  const prev = state.activeAsciiTimers.get(container);
  if (prev) {
    cancelAnimationFrame(prev);
    state.activeAsciiTimers.delete(container);
  }
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function animateAsciiTextFormation(container, fullText, options = {}) {
  const {
    charsPerSecond = 58,
    scrambleTail = 14,
    isTv = false,
    highlights = [],
    onComplete = null
  } = options;

  cancelAsciiText(container);
  container.innerHTML = "";

  const total = fullText.length;
  const startTime = performance.now();
  const glyphClass = isTv ? "ascii-glyph-live is-tv" : "ascii-glyph-live";

  function frame(now) {
    const elapsedSec = (now - startTime) / 1000;
    const lockedCount = Math.min(total, Math.floor(elapsedSec * charsPerSecond));
    const headCount = Math.min(total, lockedCount + scrambleTail);

    const lockedPart = escapeHtml(fullText.slice(0, lockedCount));

    let scramblePart = "";
    for (let i = lockedCount; i < headCount; i++) {
      const ch = fullText[i];
      if (ch === "\n" || ch === " ") {
        scramblePart += ch;
      } else {
        scramblePart += ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
      }
    }

    if (lockedCount < total) {
      container.innerHTML =
        lockedPart + (scramblePart ? `<span class="${glyphClass}">${escapeHtml(scramblePart)}</span>` : "");
      const rafId = requestAnimationFrame(frame);
      state.activeAsciiTimers.set(container, rafId);
    } else {
      state.activeAsciiTimers.delete(container);
      let finalHtml = escapeHtml(fullText);
      highlights.forEach((h) => {
        finalHtml = finalHtml.replace(h.phrase, `<span class="${h.className}">${h.phrase}</span>`);
      });
      container.innerHTML = finalHtml;

      if (highlights.length) {
        container.querySelectorAll(".ink-underline, .ink-circle").forEach((el, idx) => {
          setTimeout(() => el.classList.add("is-drawn"), 200 + idx * 360);
        });
      }
      if (typeof onComplete === "function") onComplete();
    }
  }

  const rafId = requestAnimationFrame(frame);
  state.activeAsciiTimers.set(container, rafId);
}

/* =========================================================
   2. MOTOR UNIVERSAL DE EMPALME CONTINUO ASCII -> SÓLIDO
   ========================================================= */
function resizeFxCanvases() {
  els.fireCanvas.width = window.innerWidth;
  els.fireCanvas.height = window.innerHeight;
  els.fxCanvas.width = window.innerWidth;
  els.fxCanvas.height = window.innerHeight;
}

function ensureFxLoop() {
  if (!state.fxLoopRunning) {
    state.fxLoopRunning = true;
    runFxLoop();
  }
}

function materializeElementSeamless(el, options = {}) {
  const {
    palette = ["#ebcc75", "#e6d2ad", "#c83b4e"],
    density = 18,
    formDuration = 0.72,
    dissolveDuration = 0.55,
    includeCross = false,
    onSolidify = null,
    onDone = null
  } = options;

  const rect = el.getBoundingClientRect();
  const clampedTop = Math.max(8, rect.top);
  const clampedBottom = Math.min(window.innerHeight - 8, rect.bottom);
  const visibleHeight = clampedBottom - clampedTop;

  if (rect.width < 4 || visibleHeight < 12) {
    gsap.to(el, { opacity: 1, duration: 0.45, onComplete: onDone });
    if (onSolidify) onSolidify();
    return;
  }

  const pts = [];
  const addLine = (x1, y1, x2, y2, steps) => {
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      pts.push({ tx: x1 + (x2 - x1) * f + (Math.random() - 0.5) * 2.5, ty: y1 + (y2 - y1) * f + (Math.random() - 0.5) * 2.5 });
    }
  };

  const wSteps = Math.max(6, Math.round(density));
  const hSteps = Math.max(5, Math.round((visibleHeight / Math.max(1, rect.width)) * density));
  addLine(rect.left, clampedTop, rect.right, clampedTop, wSteps);
  addLine(rect.right, clampedTop, rect.right, clampedBottom, hSteps);
  addLine(rect.right, clampedBottom, rect.left, clampedBottom, wSteps);
  addLine(rect.left, clampedBottom, rect.left, clampedTop, hSteps);

  if (includeCross) {
    addLine(rect.left, clampedTop, rect.right, clampedBottom, Math.max(6, Math.round(density * 0.7)));
    addLine(rect.right, clampedTop, rect.left, clampedBottom, Math.max(6, Math.round(density * 0.7)));
  }

  const particles = pts.map((pt) => {
    const angle = Math.random() * Math.PI * 2;
    const spread = 22 + Math.random() * 52;
    return {
      sx: pt.tx + Math.cos(angle) * spread, sy: pt.ty + Math.sin(angle) * spread,
      tx: pt.tx, ty: pt.ty, vx: (Math.random() - 0.5) * 3.6, vy: (Math.random() - 0.5) * 3.6 - 0.6,
      char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)],
      color: palette[Math.floor(Math.random() * palette.length)]
    };
  });

  const wf = {
    particles,
    rect: { left: rect.left, right: rect.right, width: rect.width, top: clampedTop, bottom: clampedBottom },
    t: 0, dissolve: 0, scanY: clampedTop, scanColor: palette[0], done: false
  };

  state.wireframes.push(wf);
  ensureFxLoop();

  const tl = gsap.timeline({
    onComplete: () => { wf.done = true; if (onDone) onDone(); }
  });

  tl.to(wf, { t: 1, duration: formDuration, ease: "power2.inOut" })
    .to(wf, { scanY: clampedBottom, duration: formDuration * 0.85, ease: "sine.inOut" }, formDuration * 0.15)
    .call(() => { if (onSolidify) onSolidify(); }, null, `-=${formDuration * 0.25}`)
    .to(el, { opacity: 1, duration: dissolveDuration, ease: "power2.out" }, `<`)
    .to(wf, { dissolve: 1, duration: dissolveDuration, ease: "power2.out" }, `<0.06`);
}

function spawnMagicTrail(x, y) {
  const now = performance.now();
  if (now - state.lastTrailTime < 34) return;
  state.lastTrailTime = now;

  const isSecret = els.secretModal.classList.contains("is-open");
  const palette = isSecret ? ["#e84393", "#f58ec0", "#7aa2ff", "#ffffff"] : ["#ebcc75", "#f6d98c", "#fff6d6", "#d89a42"];

  for (let i = 0; i < 2; i++) {
    state.trailParticles.push({
      x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 0.7, vy: -0.4 - Math.random() * 0.8,
      r: 1.3 + Math.random() * 2.2, life: 1, decay: 0.026 + Math.random() * 0.02,
      color: palette[Math.floor(Math.random() * palette.length)], isStar: Math.random() < 0.35
    });
  }
  ensureFxLoop();
}

function runFxLoop() {
  const ctx = els.fxCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.fxCanvas.width, els.fxCanvas.height);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '11px "JetBrains Mono", monospace';

  for (let w = state.wireframes.length - 1; w >= 0; w--) {
    const wf = state.wireframes[w];
    if (wf.done) { state.wireframes.splice(w, 1); continue; }

    const ease = 1 - Math.pow(1 - wf.t, 3);
    for (let i = 0; i < wf.particles.length; i++) {
      const p = wf.particles[i];
      let cx = p.sx + (p.tx - p.sx) * ease;
      let cy = p.sy + (p.ty - p.sy) * ease;
      if (wf.dissolve > 0) { cx += p.vx * wf.dissolve * 16; cy += p.vy * wf.dissolve * 16; }
      if (Math.random() < 0.1 && wf.t < 0.9) p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, (0.35 + ease * 0.65) * (1 - wf.dissolve));
      ctx.fillText(p.char, cx, cy);
    }

    if (wf.t > 0.15 && wf.dissolve < 0.35) {
      const g = ctx.createLinearGradient(wf.rect.left, wf.scanY, wf.rect.right, wf.scanY);
      g.addColorStop(0, "rgba(235, 204, 117, 0)");
      g.addColorStop(0.5, wf.scanColor);
      g.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.globalAlpha = Math.max(0, 0.72 * (1 - wf.dissolve * 2.8));
      ctx.fillStyle = g;
      ctx.fillRect(wf.rect.left, wf.scanY, wf.rect.width, 2);
    }
  }

  for (let i = state.trailParticles.length - 1; i >= 0; i--) {
    const t = state.trailParticles[i];
    t.x += t.vx; t.y += t.vy; t.life -= t.decay;
    if (t.life <= 0) { state.trailParticles.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = t.life * 0.85;
    ctx.fillStyle = t.color; ctx.shadowColor = t.color; ctx.shadowBlur = 8;
    if (t.isStar) {
      ctx.font = `${Math.round(8 + t.r * 2)}px "JetBrains Mono", monospace`;
      ctx.fillText("✦", t.x, t.y);
    } else {
      ctx.beginPath(); ctx.arc(t.x, t.y, t.r * t.life, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  ctx.globalAlpha = 1;
  if (state.wireframes.length > 0 || state.trailParticles.length > 0) requestAnimationFrame(runFxLoop);
  else state.fxLoopRunning = false;
}

/* =========================================================
   3. WEB AUDIO API (AUDIO-REACTIVE) + SONANDO AHORA
   ========================================================= */
function initAudioAnalyser() {
  if (state.audioCtx) {
    if (state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {});
    return;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.82;
    const src1 = ctx.createMediaElementSource(els.audioCarta);
    const src2 = ctx.createMediaElementSource(els.audioDeseo);
    src1.connect(analyser); src2.connect(analyser); analyser.connect(ctx.destination);
    state.audioCtx = ctx; state.analyser = analyser;
    state.freqData = new Uint8Array(analyser.frequencyBinCount);
  } catch (_) {
    state.analyser = null;
  }
}

function sampleAudioEnergy(timeMs) {
  let raw = 0;
  if (state.analyser && state.freqData && !state.isPaused && state.opened) {
    state.analyser.getByteFrequencyData(state.freqData);
    let sum = 0;
    const bins = Math.min(18, state.freqData.length);
    for (let i = 0; i < bins; i++) sum += state.freqData[i];
    raw = sum / (bins * 255);
  }
  if (raw < 0.01 && !state.isPaused && state.opened) {
    raw = 0.14 + Math.sin(timeMs * 0.0032) * 0.08 + Math.sin(timeMs * 0.0071) * 0.05;
  }
  state.audioEnergy += (raw - state.audioEnergy) * 0.16;
  document.documentElement.style.setProperty("--beat", state.audioEnergy.toFixed(3));
  return state.audioEnergy;
}

function updateNowPlayingLabel(newLabel, isSideB = false) {
  els.musicToggle.classList.toggle("is-side-b", isSideB);
  gsap.to(els.npTrack, {
    opacity: 0, y: -4, duration: 0.25,
    onComplete: () => {
      els.npTrack.textContent = newLabel;
      gsap.fromTo(els.npTrack, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    }
  });
}

/* =========================================================
   4. GIROSCOPIO SUAVE SOLO EN EL BRILLO
   ========================================================= */
function enableGyroTilt() {
  if (state.gyroEnabled) return;
  const attach = () => {
    state.gyroEnabled = true;
    window.addEventListener("deviceorientation", (evt) => {
      if (evt.gamma == null || evt.beta == null) return;
      applySheenOnly(Math.max(-25, Math.min(25, evt.gamma)) / 25, Math.max(-25, Math.min(25, evt.beta - 42)) / 25);
    }, { passive: true });
  };
  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
    DeviceOrientationEvent.requestPermission().then((res) => { if (res === "granted") attach(); }).catch(() => {});
  } else if (typeof DeviceOrientationEvent !== "undefined") {
    attach();
  }
}

function applySheenOnly(nx, ny) {
  state.tiltX += (nx - state.tiltX) * 0.14;
  state.tiltY += (ny - state.tiltY) * 0.14;
  const sx = `${(50 + state.tiltX * 26).toFixed(1)}%`;
  const sy = `${(50 + state.tiltY * 26).toFixed(1)}%`;
  if (els.letterSheen && !els.letterShell.hidden) {
    els.letterSheen.style.setProperty("--sx", sx);
    els.letterSheen.style.setProperty("--sy", sy);
  }
  if (els.secretSheen && els.secretModal.classList.contains("is-open")) {
    els.secretSheen.style.setProperty("--sx", sx);
    els.secretSheen.style.setProperty("--sy", sy);
  }
}

/* =========================================================
   5. FONDO ASCII + ONDAS EXPANSIVAS + ESTRELLAS FUGACES
   ========================================================= */
function startAsciiBackground() {
  const canvas = els.asciiCanvas;
  const ctx = canvas.getContext("2d");
  const chars = [".", "·", ":", "+", "*", "°", "✦"];
  let w = 0, h = 0, drops = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(130, Math.max(65, Math.floor((w * h) / 14000)));
    drops = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vy: 0.16 + Math.random() * 0.35, vx: (Math.random() - 0.5) * 0.18,
      char: chars[Math.floor(Math.random() * chars.length)], size: 10 + Math.random() * 6,
      phase: Math.random() * Math.PI * 2, baseAlpha: 0.1 + Math.random() * 0.24
    }));
  }

  resize();
  window.addEventListener("resize", resize);

  const handlePointer = (x, y) => {
    state.pointerX = x; state.pointerY = y;
    spawnMagicTrail(x, y);
    if (!state.gyroEnabled) applySheenOnly((x / window.innerWidth - 0.5) * 1.4, (y / window.innerHeight - 0.5) * 1.4);
  };
  window.addEventListener("mousemove", (e) => handlePointer(e.clientX, e.clientY));
  window.addEventListener("touchmove", (e) => { if (e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    state.ripples.push({
      x: e.clientX, y: e.clientY, r: 8, maxR: Math.min(260, Math.max(150, w * 0.34)),
      alpha: 0.72, isTv: els.secretModal.classList.contains("is-open")
    });
  }, { passive: true });

  function spawnShootingStar() {
    const startX = Math.random() * w * 0.75 + w * 0.1;
    const startY = Math.random() * h * 0.38;
    const speed = 7.5 + Math.random() * 4.5;
    const angle = Math.PI * (0.16 + Math.random() * 0.12);
    state.shootingStars.push({ x: startX, y: startY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, len: 75 + Math.random() * 60, life: 1, decay: 0.018 + Math.random() * 0.01 });
  }

  function loop(now) {
    const tNow = now || 0;
    const beat = sampleAudioEnergy(tNow);
    ctx.clearRect(0, 0, w, h);

    const lanternRadius = Math.min(w, h) * (0.4 + beat * 0.14);
    const lantern = ctx.createRadialGradient(state.pointerX, state.pointerY, 10, state.pointerX, state.pointerY, lanternRadius);
    lantern.addColorStop(0, `rgba(235, 190, 115, ${(0.1 + beat * 0.1).toFixed(3)})`);
    lantern.addColorStop(0.5, `rgba(170, 95, 45, ${(0.045 + beat * 0.04).toFixed(3)})`);
    lantern.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lantern; ctx.fillRect(0, 0, w, h);

    if (tNow > state.nextStarAt) { spawnShootingStar(); state.nextStarAt = tNow + 6500 + Math.random() * 4500; }

    for (let s = state.shootingStars.length - 1; s >= 0; s--) {
      const st = state.shootingStars[s];
      st.x += st.vx; st.y += st.vy; st.life -= st.decay;
      if (st.life <= 0) { state.shootingStars.splice(s, 1); continue; }
      const tailX = st.x - (st.vx / 9) * st.len;
      const tailY = st.y - (st.vy / 9) * st.len;
      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 248, 224, ${st.life})`);
      grad.addColorStop(0.35, `rgba(235, 204, 117, ${st.life * 0.65})`);
      grad.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.save();
      ctx.strokeStyle = grad; ctx.lineWidth = 1.8; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(tailX, tailY); ctx.stroke();
      ctx.fillStyle = `rgba(255, 252, 238, ${st.life})`; ctx.shadowColor = "rgba(235, 204, 117, 0.9)"; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(st.x, st.y, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    for (let r = state.ripples.length - 1; r >= 0; r--) {
      const rp = state.ripples[r];
      rp.r += 4.2; rp.alpha = Math.max(0, 0.72 * (1 - rp.r / rp.maxR));
      if (rp.r >= rp.maxR) { state.ripples.splice(r, 1); continue; }
      ctx.save();
      ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = rp.isTv ? `rgba(232, 67, 147, ${rp.alpha * 0.55})` : `rgba(235, 204, 117, ${rp.alpha * 0.48})`;
      ctx.lineWidth = 1.3; ctx.stroke();
      ctx.restore();
    }

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.phase += 0.02 + beat * 0.015; d.y += d.vy; d.x += d.vx + Math.sin(d.phase) * 0.14;
      let rippleBoost = 0;
      for (let r = 0; r < state.ripples.length; r++) {
        const rp = state.ripples[r];
        const dx = d.x - rp.x, dy = d.y - rp.y, distR = Math.hypot(dx, dy);
        if (Math.abs(distR - rp.r) < 28 && distR > 1) {
          const force = (1 - Math.abs(distR - rp.r) / 28) * rp.alpha;
          d.x += (dx / distR) * force * 2.4; d.y += (dy / distR) * force * 2.4;
          rippleBoost = Math.max(rippleBoost, force);
        }
      }
      if (d.y > h + 16) { d.y = -14; d.x = Math.random() * w; }
      if (d.x < -16) d.x = w + 14; if (d.x > w + 16) d.x = -14;
      const dist = Math.hypot(d.x - state.pointerX, d.y - state.pointerY);
      const boost = Math.max(0, 1 - dist / 240);
      const twinkle = 0.65 + Math.sin(d.phase * 1.8) * 0.35;
      const alpha = Math.min(0.95, (d.baseAlpha + boost * 0.45 + beat * 0.25 + rippleBoost * 0.6) * twinkle);
      ctx.font = `${d.size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = boost > 0.22 || beat > 0.32 || rippleBoost > 0.15 ? `rgba(242, 208, 128, ${alpha})` : `rgba(222, 203, 172, ${alpha})`;
      ctx.fillText(d.char, d.x, d.y);
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* =========================================================
   6. DIGITALIZACIÓN CONTINUA -> SOBRE + ESTAMPADO DE LACRE
   ========================================================= */
function runSeamlessDigitization() {
  const canvas = els.digitizeCanvas;
  const rect = canvas.getBoundingClientRect();
  const W = (canvas.width = Math.max(320, Math.round(rect.width)));
  const H = (canvas.height = Math.max(220, Math.round(rect.height)));
  const ctx = canvas.getContext("2d");

  const pad = 16, left = pad, right = W - pad, top = pad, bottom = H - pad;
  const midX = W / 2, midY = top + (bottom - top) * 0.54;

  const targets = [];
  function sampleSegment(x1, y1, x2, y2, steps, color) {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      targets.push({ tx: x1 + (x2 - x1) * t + (Math.random() - 0.5) * 2.5, ty: y1 + (y2 - y1) * t + (Math.random() - 0.5) * 2.5, color });
    }
  }

  sampleSegment(left, top, right, top, 36, "#e6d2ad");
  sampleSegment(right, top, right, bottom, 26, "#d9be92");
  sampleSegment(right, bottom, left, bottom, 36, "#c9aa78");
  sampleSegment(left, bottom, left, top, 26, "#d9be92");
  sampleSegment(left, top, midX, midY, 24, "#ebcc75");
  sampleSegment(right, top, midX, midY, 24, "#ebcc75");
  sampleSegment(left, bottom, midX - 24, midY - 10, 18, "#b89b6e");
  sampleSegment(right, bottom, midX + 24, midY - 10, 18, "#b89b6e");

  const particles = targets.map((t) => ({
    sx: Math.random() * W, sy: Math.random() * H, tx: t.tx, ty: t.ty,
    vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4,
    color: t.color, char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)]
  }));

  const codeLines = [
    `<span class="code-comment">// 25.12 · compilando recuerdos...</span>`,
    `<span class="code-key">const</span> para = <span class="code-str">"Anieerx ♡"</span>;`,
    `<span class="code-key">const</span> esencia = <span class="code-str">"tinta + fuego + código"</span>;`,
    `<span class="code-fn">sellarCarta</span>(para, esencia);`
  ];

  els.terminalBody.innerHTML = "";
  codeLines.forEach((line, idx) => { setTimeout(() => { els.terminalBody.innerHTML += (idx > 0 ? "\n" : "") + line; }, idx * 480); });

  const anim = { t: 0, dissolve: 0, scanY: top - 10 };
  let active = true;

  function render() {
    if (!active) return;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textAlign = "center"; ctx.textBaseline = "middle";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const ease = 1 - Math.pow(1 - anim.t, 3);
      let cx = p.sx + (p.tx - p.sx) * ease;
      let cy = p.sy + (p.ty - p.sy) * ease;
      if (anim.dissolve > 0) { cx += p.vx * anim.dissolve * 18; cy += p.vy * anim.dissolve * 18 - anim.dissolve * 10; }
      if (Math.random() < 0.08 && anim.t < 0.88) p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, (0.35 + ease * 0.65) * (1 - anim.dissolve));
      ctx.fillText(p.char, cx, cy);
    }

    if (anim.t > 0.2 && anim.dissolve < 0.25) {
      const grad = ctx.createLinearGradient(left, anim.scanY, right, anim.scanY);
      grad.addColorStop(0, "rgba(235, 204, 117, 0)"); grad.addColorStop(0.5, "rgba(235, 204, 117, 0.7)"); grad.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.globalAlpha = 1 - anim.dissolve * 4;
      ctx.fillStyle = grad; ctx.fillRect(left - 6, anim.scanY, right - left + 12, 2.5);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(render);
  }

  render();

  const crackLen = els.sealCrackPath.getTotalLength();
  els.sealCrackPath.style.strokeDasharray = `${crackLen}`;
  els.sealCrackPath.style.strokeDashoffset = `${crackLen}`;

  const tl = gsap.timeline();
  tl.to(anim, { t: 1, duration: 2.2, ease: "power2.inOut" })
    .to(anim, { scanY: bottom + 8, duration: 1.45, ease: "sine.inOut" }, 0.55)
    .to(els.envelope, { opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.35")
    .to(anim, { dissolve: 1, duration: 0.75, ease: "power2.out", onComplete: () => { active = false; els.digitizeCanvas.style.display = "none"; } }, "<0.15")
    .fromTo(els.waxSeal, { opacity: 0, scale: 2.35, y: -14 }, {
      opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power4.in",
      onComplete: () => {
        const r = els.waxSeal.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        spawnFireAt(cx, cy, 10); emitGoldSparkles(cx, cy, 18); haptic([24, 30, 14]);
        gsap.fromTo(els.envelope, { scale: 0.985 }, { scale: 1, duration: 0.4, ease: "elastic.out(1.2, 0.5)" });
      }
    }, "-=0.35")
    .to(els.codeTerminal, { opacity: 0, y: 16, height: 0, marginTop: 0, duration: 0.55, ease: "power2.inOut", onComplete: () => { els.codeTerminal.style.display = "none"; } }, "+=0.1")
    .to(els.envelopeHint, {
      opacity: 1, y: 0, duration: 0.65, ease: "power2.out",
      onComplete: () => {
        state.sealReady = true; els.waxSeal.disabled = false;
        gsap.to(els.waxSeal, { scale: 1.05, duration: 1.45, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(els.envelopeWrapper, { y: -6, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
    }, "-=0.25");
}

/* =========================================================
   7. MOTOR DE FUEGO + HUMO + BRASA VIVA EN FIRMA NOX
   ========================================================= */
function spawnFireAt(x, y, intensity = 5) {
  state.fireParticles.push({ type: "glow", x, y, vx: 0, vy: 0, size: 24 + Math.random() * 12, life: 1, decay: 0.08 });
  if (Math.random() < 0.65) {
    state.fireParticles.push({ type: "smoke", x: x + (Math.random() - 0.5) * 6, y: y - 4, vx: (Math.random() - 0.5) * 0.55, vy: -(0.7 + Math.random() * 0.9), size: 6 + Math.random() * 6, life: 1, decay: 0.014 + Math.random() * 0.01 });
  }
  for (let i = 0; i < intensity; i++) {
    const isEmber = Math.random() < 0.36;
    state.fireParticles.push({
      type: isEmber ? "ember" : "flame", x: x + (Math.random() - 0.5) * 6, y: y + (Math.random() - 0.5) * 4,
      vx: (Math.random() - 0.5) * (isEmber ? 2.0 : 0.95), vy: -(isEmber ? 1.5 + Math.random() * 2.4 : 1.0 + Math.random() * 1.7),
      size: isEmber ? 1.5 + Math.random() * 2.3 : 3.8 + Math.random() * 5.8, life: 1,
      decay: isEmber ? 0.017 + Math.random() * 0.02 : 0.036 + Math.random() * 0.03
    });
  }
  if (!state.fireLoopRunning) { state.fireLoopRunning = true; runFireLoop(); }
}

function runFireLoop() {
  const ctx = els.fireCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.fireCanvas.width, els.fireCanvas.height);

  for (let i = state.fireParticles.length - 1; i >= 0; i--) {
    const p = state.fireParticles[i];
    if (p.type !== "smoke" && p.type !== "glow") continue;
    p.x += p.vx + Math.sin(p.life * 8) * 0.25; p.y += p.vy; p.life -= p.decay;
    if (p.life <= 0) { state.fireParticles.splice(i, 1); continue; }
    if (p.type === "smoke") {
      const r = p.size * (1.8 - p.life * 0.8);
      const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, r);
      grad.addColorStop(0, `rgba(65, 48, 38, ${p.life * 0.22})`); grad.addColorStop(1, "rgba(45, 34, 28, 0)");
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    } else {
      const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.size);
      grad.addColorStop(0, `rgba(255, 145, 35, ${p.life * 0.24})`); grad.addColorStop(1, "rgba(255, 90, 10, 0)");
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
  }

  for (let i = state.fireParticles.length - 1; i >= 0; i--) {
    const p = state.fireParticles[i];
    if (p.type !== "flame" && p.type !== "ember") continue;
    p.x += p.vx + Math.sin(p.life * 14) * 0.25; p.y += p.vy; p.life -= p.decay;
    if (p.life <= 0) { state.fireParticles.splice(i, 1); continue; }
    ctx.save(); ctx.globalCompositeOperation = "lighter";
    if (p.type === "ember") {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, ${Math.floor(130 + p.life * 115)}, 42, ${p.life})`;
      ctx.shadowColor = "rgba(255, 110, 20, 0.92)"; ctx.shadowBlur = 9; ctx.fill();
    } else {
      const r = p.size * (0.5 + p.life * 0.72);
      const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, r);
      grad.addColorStop(0, `rgba(255, 252, 220, ${p.life})`); grad.addColorStop(0.35, `rgba(255, 178, 36, ${p.life * 0.92})`);
      grad.addColorStop(0.7, `rgba(232, 78, 12, ${p.life * 0.55})`); grad.addColorStop(1, "rgba(130, 10, 0, 0)");
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  if (state.fireParticles.length > 0) requestAnimationFrame(runFireLoop);
  else state.fireLoopRunning = false;
}

function getSvgPointInViewport(pathEl, distance) {
  const pt = pathEl.getPointAtLength(distance);
  const ctm = pathEl.getScreenCTM();
  if (!ctm) return null;
  return { x: ctm.a * pt.x + ctm.c * pt.y + ctm.e, y: ctm.b * pt.x + ctm.d * pt.y + ctm.f };
}

function animateFireSignature(onComplete) {
  if (els.signatureBlock && typeof els.signatureBlock.scrollIntoView === "function") {
    els.signatureBlock.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const inkPaths = els.noxSvg.querySelectorAll(".sig-path");
  const emberPaths = els.noxSvg.querySelectorAll(".sig-ember");
  const sheenPaths = els.noxSvg.querySelectorAll(".sig-sheen");

  inkPaths.forEach((p, idx) => {
    const len = p.getTotalLength();
    [p, emberPaths[idx], sheenPaths[idx]].forEach((el) => {
      el.style.strokeDasharray = `${len}`;
      el.style.strokeDashoffset = `${len}`;
    });
    emberPaths[idx].style.opacity = "0.95";
  });

  const durations = [0.95, 0.72, 1.2];
  const tl = gsap.timeline({ onComplete });
  tl.to(els.signatureBlock, { opacity: 1, duration: 0.45, ease: "power2.out" });

  inkPaths.forEach((inkPath, idx) => {
    const emberPath = emberPaths[idx], sheenPath = sheenPaths[idx], len = inkPath.getTotalLength(), proxy = { p: 0 };
    tl.to(proxy, {
      p: 1, duration: durations[idx], ease: idx === 2 ? "power2.inOut" : "power1.inOut",
      onStart: () => { haptic(12); SFX.fireCrackle(durations[idx]); },
      onUpdate: () => {
        const offset = len * (1 - proxy.p);
        inkPath.style.strokeDashoffset = `${offset}`;
        emberPath.style.strokeDashoffset = `${offset}`;
        sheenPath.style.strokeDashoffset = `${offset}`;
        const screenPt = getSvgPointInViewport(inkPath, len * proxy.p);
        if (screenPt) spawnFireAt(screenPt.x, screenPt.y, 5);
      }
    }, idx === 0 ? "+=0.05" : "-=0.08");
  });

  tl.to(emberPaths, { opacity: 0.14, duration: 1.5, ease: "power2.out", onComplete: () => { state.signatureDone = true; } });
}

function reigniteNoxEmbers() {
  if (!state.signatureDone) return;
  const inkPaths = els.noxSvg.querySelectorAll(".sig-path");
  const emberPaths = els.noxSvg.querySelectorAll(".sig-ember");
  haptic([14, 24, 14]); SFX.fireCrackle(1.25);
  gsap.killTweensOf(emberPaths);
  gsap.fromTo(emberPaths, { opacity: 0.95 }, { opacity: 0.14, duration: 2.0, ease: "power2.out" });
  let bursts = 0;
  const timer = setInterval(() => {
    bursts++;
    inkPaths.forEach((p) => { const pt = getSvgPointInViewport(p, Math.random() * p.getTotalLength()); if (pt) spawnFireAt(pt.x, pt.y, 4); });
    if (bursts >= 12) clearInterval(timer);
  }, 110);
}

/* =========================================================
   8. AUDIO + CROSSFADE + SONANDO AHORA
   ========================================================= */
function startInitialAudio() {
  initAudioAnalyser();
  els.musicToggle.hidden = false;
  els.npTrack.textContent = CONFIG.trackNames.track1;
  gsap.fromTo(els.musicToggle, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });

  els.audioCarta.volume = 0;
  const playPromise = els.audioCarta.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise.then(() => {
      state.isPaused = false; updateMusicButtonUI();
      gsap.to(els.audioCarta, { volume: CONFIG.targetVolume, duration: CONFIG.fadeInSeconds, ease: "power2.out" });
    }).catch(() => { state.isPaused = true; updateMusicButtonUI(); });
  }
}

function crossfadeToWishAudio() {
  if (state.activeAudio === els.audioDeseo) return;
  const outgoing = els.audioCarta, incoming = els.audioDeseo;
  state.activeAudio = incoming;
  updateNowPlayingLabel(CONFIG.trackNames.track2, true);

  if (state.isPaused) { outgoing.pause(); incoming.volume = CONFIG.targetVolume; return; }
  incoming.volume = 0;
  const playPromise = incoming.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise.then(() => {
      gsap.to(outgoing, { volume: 0, duration: CONFIG.crossfadeSeconds, ease: "power2.inOut", onComplete: () => outgoing.pause() });
      gsap.to(incoming, { volume: CONFIG.targetVolume, duration: CONFIG.crossfadeSeconds, ease: "power2.inOut" });
    }).catch(() => {});
  }
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updateMusicButtonUI() {
  els.musicToggle.classList.toggle("is-playing", !state.isPaused);
  els.musicToggle.classList.toggle("is-paused", state.isPaused);
  els.musicToggle.setAttribute("aria-pressed", String(state.isPaused));
  if (els.vinylDisc) els.vinylDisc.classList.toggle("is-paused", state.isPaused);
}

function toggleMusic() {
  if (!state.activeAudio) return;
  if (state.isPaused) {
    state.isPaused = false;
    if (state.audioCtx && state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {});
    state.activeAudio.play().catch(() => {});
    gsap.to(state.activeAudio, { volume: CONFIG.targetVolume, duration: 0.6, ease: "power2.out" });
  } else {
    state.isPaused = true;
    gsap.to(state.activeAudio, { volume: 0, duration: 0.45, ease: "power2.in", onComplete: () => state.activeAudio.pause() });
  }
  updateMusicButtonUI();
}

/* =========================================================
   9. SPARKLES, ESTAMPILLAS, STICKERS, NOTAS Y LIGHTBOX
   ========================================================= */
function emitGoldSparkles(x, y, count = 14) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle-particle";
    const size = 4 + Math.random() * 6;
    dot.style.width = `${size}px`; dot.style.height = `${size}px`;
    dot.style.left = `${x}px`; dot.style.top = `${y}px`;
    els.sparkleLayer.appendChild(dot);
    const angle = Math.random() * Math.PI * 2, distance = 26 + Math.random() * 64;
    gsap.fromTo(dot, { scale: 0.2, opacity: 1 }, {
      x: Math.cos(angle) * distance, y: Math.sin(angle) * distance - 16,
      scale: 0, opacity: 0, duration: 0.72 + Math.random() * 0.5, ease: "power2.out",
      onComplete: () => dot.remove()
    });
  }
}

function spawnFloatingPhrase(x, y, text, isTv = false) {
  const pill = document.createElement("span");
  pill.className = isTv ? "floating-phrase is-tv" : "floating-phrase";
  pill.textContent = text;
  pill.style.left = `${x}px`; pill.style.top = `${y - 12}px`;
  els.sparkleLayer.appendChild(pill);
  gsap.fromTo(pill, { opacity: 0, y: 6, scale: 0.85 }, {
    opacity: 1, y: -36, scale: 1, duration: 0.65, ease: "power2.out",
    onComplete: () => {
      gsap.to(pill, { opacity: 0, y: -62, duration: 0.9, delay: 0.55, ease: "power1.in", onComplete: () => pill.remove() });
    }
  });
}

function setupSvgDrawPaths(selector) {
  const paths = document.querySelectorAll(selector);
  paths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
  });
  return paths;
}

function animateStickerCreation() {
  document.querySelectorAll(".sticker-cat-top, .sticker-cat-music").forEach((st, idx) => {
    setTimeout(() => {
      materializeElementSeamless(st, {
        palette: ["#ebcc75", "#e84393", "#e6d2ad"], density: 9, formDuration: 0.58, dissolveDuration: 0.45,
        onDone: () => st.classList.add("is-alive")
      });
    }, idx * 320);
  });
}

function bindInteractiveDecorations() {
  document.querySelectorAll(".botanical, .sticker").forEach((el) => {
    const react = (evt) => {
      gsap.killTweensOf(el, "scale");
      gsap.fromTo(el, { scale: 1 }, { scale: 1.15, duration: 0.22, yoyo: true, repeat: 1, ease: "back.out(2.4)" });
      const rect = el.getBoundingClientRect();
      const x = evt && evt.clientX ? evt.clientX : rect.left + rect.width / 2;
      const y = evt && evt.clientY ? evt.clientY : rect.top + rect.height / 2;
      emitGoldSparkles(x, y, 14);
      if (evt && evt.type === "click") { haptic(10); SFX.chime(720 + Math.random() * 180); }
    };
    el.addEventListener("click", react);
    el.addEventListener("mouseenter", react);
  });

  document.querySelectorAll(".tactile-stamp, .tactile-stamp-tv").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      const rect = btn.getBoundingClientRect();
      const x = evt.clientX || rect.left + rect.width / 2, y = evt.clientY || rect.top + rect.height / 2;
      const isTv = btn.classList.contains("tactile-stamp-tv");
      gsap.fromTo(btn, { scale: 0.86 }, { scale: 1, duration: 0.4, ease: "elastic.out(1.2, 0.45)" });
      spawnFloatingPhrase(x, y, btn.dataset.phrase || "siempre tú ♡", isTv);
      emitGoldSparkles(x, y, 12); haptic(10); SFX.chime(isTv ? 840 : 680);
    });
  });

  document.querySelectorAll(".note-seal").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      const idx = Number(btn.dataset.note);
      document.querySelectorAll(".note-seal").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      gsap.fromTo(btn, { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(2.5)" });

      els.noteRevealBox.hidden = false;
      els.noteRevealBox.style.opacity = "0";
      els.noteRevealBox.innerHTML = "";

      materializeElementSeamless(els.noteRevealBox, {
        palette: ["#ebcc75", "#c83b4e", "#e6d2ad"], density: 16, formDuration: 0.4, dissolveDuration: 0.38,
        onSolidify: () => {
          animateAsciiTextFormation(els.noteRevealBox, `“${CONFIG.hiddenNotes[idx]}”`, {
            charsPerSecond: 68, scrambleTail: 12, isTv: false
          });
        }
      });

      emitGoldSparkles(evt.clientX || btn.getBoundingClientRect().left + 30, evt.clientY || btn.getBoundingClientRect().top, 12);
      haptic(12); SFX.chime(600 + idx * 90);
    });
  });

  const togglePolaroid = (evt) => {
    const flipped = els.robloxPolaroid.classList.toggle("is-flipped");
    els.robloxPolaroid.setAttribute("aria-pressed", String(flipped));
    const rect = els.robloxPolaroid.getBoundingClientRect();
    emitGoldSparkles(evt && evt.clientX ? evt.clientX : rect.left + rect.width / 2, evt && evt.clientY ? evt.clientY : rect.top + rect.height / 2, 14);
    haptic(12); SFX.paperUnfold();
  };
  els.robloxPolaroid.addEventListener("click", togglePolaroid);
  els.robloxPolaroid.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); togglePolaroid(); } });

  function openLightbox(src, caption) {
    els.lightboxImg.src = src;
    els.lightboxCaption.textContent = caption || "";
    els.photoLightbox.classList.add("is-open");
    els.photoLightbox.setAttribute("aria-hidden", "false");
    haptic(10); SFX.paperUnfold();
    gsap.to(els.photoLightbox, { opacity: 1, duration: 0.35, ease: "power2.out" });
    gsap.fromTo(els.lightboxFrame, { scale: 0.86, y: 18 }, { scale: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" });
  }

  function closeLightbox() {
    gsap.to(els.lightboxFrame, { scale: 0.9, y: 12, duration: 0.25, ease: "power2.in" });
    gsap.to(els.photoLightbox, {
      opacity: 0, duration: 0.28, ease: "power2.in",
      onComplete: () => { els.photoLightbox.classList.remove("is-open"); els.photoLightbox.setAttribute("aria-hidden", "true"); }
    });
  }

  document.querySelectorAll(".collage-polaroid, .spotify-match-btn").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn.dataset.img, btn.dataset.caption));
  });

  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightboxBackdrop.addEventListener("click", closeLightbox);
  els.noxSvg.addEventListener("click", reigniteNoxEmbers);

  if (els.vinylDisc) els.vinylDisc.addEventListener("click", () => { haptic(10); toggleMusic(); });

  els.audioDeseo.addEventListener("timeupdate", () => {
    if (!els.audioDeseo.duration || !els.playerProgress) return;
    const pct = (els.audioDeseo.currentTime / els.audioDeseo.duration) * 100;
    els.playerProgress.style.width = `${pct.toFixed(1)}%`;
    if (els.playerTimes.length >= 2) {
      els.playerTimes[0].textContent = formatTime(els.audioDeseo.currentTime);
      els.playerTimes[1].textContent = formatTime(els.audioDeseo.duration);
    }
  });
}

function animateAnieerxTitle(onComplete) {
  const paths = setupSvgDrawPaths("#anieerx-title .anieerx-path");
  const tl = gsap.timeline({ onComplete });
  paths.forEach((p, idx) => {
    const len = p.getTotalLength(), proxy = { t: 0 }, dur = idx === 1 ? 1.55 : idx === 0 ? 0.85 : 0.35;
    tl.to(proxy, {
      t: 1, duration: dur, ease: "power1.inOut",
      onUpdate: () => {
        p.style.strokeDashoffset = `${len * (1 - proxy.t)}`;
        if (Math.random() < 0.25) { const pt = getSvgPointInViewport(p, len * proxy.t); if (pt) emitGoldSparkles(pt.x, pt.y, 1); }
      }
    }, idx === 0 ? 0 : "-=0.06");
  });
}

function revealExtrasAndWish() {
  gsap.to(els.hiddenNotes, { opacity: 1, duration: 0.4 });
  document.querySelectorAll(".note-seal").forEach((seal, idx) => {
    setTimeout(() => {
      materializeElementSeamless(seal, { palette: ["#ebcc75", "#c83b4e"], density: 8, formDuration: 0.4, dissolveDuration: 0.35 });
    }, idx * 160);
  });

  gsap.to(els.tactileStamps, {
    opacity: 1, duration: 0.6, delay: 0.45, ease: "power2.out",
    onStart: () => {
      const midCat = document.querySelector(".sticker-cat-mid");
      if (midCat) {
        materializeElementSeamless(midCat, {
          palette: ["#ebcc75", "#e84393", "#e6d2ad"], density: 9, formDuration: 0.5, dissolveDuration: 0.42,
          onDone: () => midCat.classList.add("is-alive")
        });
      }
    }
  });

  els.wishCtaWrap.classList.add("is-visible");
  gsap.to(els.wishCtaWrap, { opacity: 1, y: 0, duration: 0.9, delay: 0.65, ease: "power3.out" });
}

/* =========================================================
   10. APERTURA DE LA CARTA PRINCIPAL CON DIGITALIZACIÓN DE LETRAS ASCII
   ========================================================= */
function openEnvelopeSequence() {
  if (state.opened || !state.sealReady) return;
  state.opened = true;

  enableGyroTilt();
  gsap.killTweensOf(els.waxSeal);
  gsap.killTweensOf(els.envelopeWrapper);
  gsap.set(els.envelopeWrapper, { y: 0 });
  const sealRect = els.waxSeal.getBoundingClientRect();
  const cx = sealRect.left + sealRect.width / 2, cy = sealRect.top + sealRect.height / 2;

  startInitialAudio();

  const tl = gsap.timeline();
  tl.to(els.envelopeHint, { opacity: 0, y: -10, duration: 0.3, ease: "power2.in" })
    .to(els.sealCrackPath, {
      strokeDashoffset: 0, duration: 0.24, ease: "power2.out",
      onComplete: () => { haptic([18, 25, 35]); SFX.waxCrack(); spawnFireAt(cx, cy, 8); emitGoldSparkles(cx, cy, 22); }
    }, "<")
    .to(els.sealHalfLeft, { x: -28, y: 14, rotation: -22, opacity: 0, duration: 0.48, ease: "power2.in" })
    .to(els.sealHalfRight, { x: 28, y: 14, rotation: 22, opacity: 0, duration: 0.48, ease: "power2.in" }, "<")
    .to(els.sealCrackPath, { opacity: 0, duration: 0.25 }, "<")
    .to(els.envelopeFlap, { rotateX: 180, duration: 0.9, ease: "power2.inOut" }, "-=0.2")
    .set(els.envelopeFlap, { zIndex: 1 })
    .to(els.letterPreview, { y: "-58%", duration: 0.85, ease: "power3.out" }, "-=0.2")
    .set(els.letterPreview, { zIndex: 9 })
    .to(els.letterPreview, { y: "-8%", scale: 1.06, duration: 0.55, ease: "power2.inOut" })
    .to(els.envelopeScene, {
      opacity: 0, scale: 0.92, y: 28, duration: 0.5, ease: "power2.in",
      onComplete: () => {
        els.envelopeScene.style.display = "none";
        els.letterShell.hidden = false;
        els.letterShell.style.opacity = "0";
        els.typewriterOutput.innerHTML = "";

        gsap.set(els.foldTop, { y: 14, opacity: 0.4 });
        gsap.set(els.foldBottom, { y: -14, opacity: 0.4 });

        const botanicalPaths = setupSvgDrawPaths(".botanical .draw-path, .doodle-path");
        setupSvgDrawPaths("#anieerx-title .anieerx-path");
        setupSvgDrawPaths("#nox-signature .sig-path, #nox-signature .sig-ember, #nox-signature .sig-sheen");

        materializeElementSeamless(els.letterShell, {
          palette: ["#ebcc75", "#e6d2ad", "#c83b4e"],
          density: 24, formDuration: 0.9, dissolveDuration: 0.65, includeCross: true,
          onSolidify: () => {
            haptic(14); SFX.paperUnfold();
            const unfoldTl = gsap.timeline();
            unfoldTl
              .to(els.foldTop, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", clearProps: "transform" }, 0.08)
              .to(els.foldBottom, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", clearProps: "transform" }, 0.16)
              .to([els.creaseTop, els.creaseBottom], { opacity: 0.22, duration: 1.0, ease: "power2.out" }, 0.3)
              .to(botanicalPaths, { strokeDashoffset: 0, duration: 1.3, stagger: 0.035, ease: "power2.out" }, "-=0.5")
              .call(animateStickerCreation, null, "-=0.7")
              .call(() => {
                animateAnieerxTitle(() => {
                  // Letras formándose desde caracteres ASCII igual que la intro
                  animateAsciiTextFormation(els.typewriterOutput, CONFIG.letterMessage, {
                    charsPerSecond: 62,
                    scrambleTail: 16,
                    isTv: false,
                    highlights: CONFIG.highlights,
                    onComplete: () => {
                      setTimeout(() => { animateFireSignature(revealExtrasAndWish); }, 420);
                    }
                  });
                });
              });
          }
        });
      }
    });
}

/* =========================================================
   11. REGALO ESCONDIDO #1: ÁLBUM SECRETO DE RECUERDOS (4 FOTOS)
   ========================================================= */
function openAlbumModal() {
  const btnRect = els.albumBtn.getBoundingClientRect();
  emitGoldSparkles(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 18);
  haptic([12, 20, 14]); SFX.paperUnfold();

  els.albumQuote.innerHTML = "";
  gsap.set("#album-modal .collage-polaroid", { opacity: 0 });

  els.albumModal.classList.add("is-open");
  els.albumModal.setAttribute("aria-hidden", "false");
  els.albumScrollWrap.scrollTop = 0;
  els.albumCard.style.opacity = "0";
  document.body.style.overflow = "hidden";

  gsap.to(els.albumModal, { opacity: 1, duration: 0.38, ease: "power2.out" });

  materializeElementSeamless(els.albumCard, {
    palette: ["#ebcc75", "#e6d2ad", "#c83b4e"],
    density: 20, formDuration: 0.72, dissolveDuration: 0.55, includeCross: true,
    onSolidify: () => {
      animateAsciiTextFormation(els.albumQuote, CONFIG.albumQuote, {
        charsPerSecond: 65, scrambleTail: 12, isTv: false
      });
      document.querySelectorAll("#album-modal .collage-polaroid").forEach((card, idx) => {
        setTimeout(() => {
          materializeElementSeamless(card, {
            palette: ["#ebcc75", "#e6d2ad", "#c83b4e"],
            density: 11, formDuration: 0.45, dissolveDuration: 0.38
          });
        }, 200 + idx * 170);
      });
    }
  });
}

function closeAlbumModal() {
  cancelAsciiText(els.albumQuote);
  gsap.to(els.albumCard, { opacity: 0, y: 12, duration: 0.25, ease: "power2.in" });
  gsap.to(els.albumModal, {
    opacity: 0, duration: 0.3, ease: "power2.in",
    onComplete: () => {
      els.albumModal.classList.remove("is-open");
      els.albumModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      gsap.set(els.albumCard, { y: 0 });
    }
  });
}

/* =========================================================
   12. NIEVE + REGALO SECRETO #2: LOVERS ROCK (CON DIGITALIZACIÓN DE LETRAS)
   ========================================================= */
function startSnowAndGoldDust() {
  if (state.snowActive) return;
  state.snowActive = true;
  const canvas = els.snowCanvas, ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth), height = (canvas.height = window.innerHeight);

  const particleCount = Math.min(95, Math.max(55, Math.floor(width / 14)));
  const particles = Array.from({ length: particleCount }, () => createParticle(width, height, true));

  function createParticle(w, h, randomY) {
    const isGold = Math.random() < 0.36;
    return {
      x: Math.random() * w, y: randomY ? Math.random() * h : -12,
      r: isGold ? 1.4 + Math.random() * 2.2 : 1.6 + Math.random() * 2.8,
      vy: isGold ? 0.45 + Math.random() * 0.75 : 0.65 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.55, drift: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55, isGold
    };
  }

  window.addEventListener("resize", () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; });

  function render() {
    ctx.clearRect(0, 0, width, height);
    const beatBoost = 1 + state.audioEnergy * 0.45;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.drift += 0.015; p.x += p.vx + Math.sin(p.drift) * 0.35; p.y += p.vy;
      if (p.y > height + 12) { particles[i] = createParticle(width, height, false); continue; }
      if (p.x < -10) p.x = width + 10; if (p.x > width + 10) p.x = -10;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * beatBoost, 0, Math.PI * 2);
      if (p.isGold) {
        const twinkle = 0.55 + Math.sin(p.drift * 3) * 0.45;
        ctx.fillStyle = `rgba(235, 204, 117, ${Math.min(1, p.alpha * twinkle * beatBoost)})`;
        ctx.shadowColor = "rgba(197, 155, 39, 0.85)"; ctx.shadowBlur = 8;
      } else {
        ctx.fillStyle = `rgba(253, 250, 244, ${p.alpha})`;
        ctx.shadowColor = "rgba(255, 255, 255, 0.4)"; ctx.shadowBlur = 4;
      }
      ctx.fill(); ctx.shadowBlur = 0;
    }
    requestAnimationFrame(render);
  }
  render();
}

function openSecretWish() {
  if (!state.wishTriggered) {
    state.wishTriggered = true;
    startSnowAndGoldDust();
    crossfadeToWishAudio();
  }

  const btnRect = els.wishBtn.getBoundingClientRect();
  emitGoldSparkles(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 24);
  haptic([16, 24, 22]); SFX.chime(784);

  // Limpiar todo texto antes de abrir para que SIEMPRE se digitalice desde cero
  cancelAsciiText(els.tvQuoteTop);
  cancelAsciiText(els.spotifyNote);
  cancelAsciiText(els.secretMessage);
  els.tvQuoteTop.innerHTML = "";
  els.spotifyNote.innerHTML = "";
  els.secretMessage.innerHTML = "";

  gsap.set(els.tvFooterNote, { opacity: 0, y: 10 });
  gsap.set(".polaroid-flip-scene, .mini-player, .spotify-match-card", { opacity: 0, y: 14 });

  els.secretModal.classList.add("is-open");
  els.secretModal.setAttribute("aria-hidden", "false");
  els.secretScrollWrap.scrollTop = 0;
  els.secretCard.style.opacity = "0";
  document.body.style.overflow = "hidden";

  gsap.to(els.secretModal, { opacity: 1, duration: 0.4, ease: "power2.out" });

  materializeElementSeamless(els.secretCard, {
    palette: ["#e84393", "#7aa2ff", "#ebcc75"],
    density: 22, formDuration: 0.8, dissolveDuration: 0.6, includeCross: true,
    onSolidify: () => {
      // Digitalizar subtítulo superior
      animateAsciiTextFormation(els.tvQuoteTop, CONFIG.tvQuoteTop, {
        charsPerSecond: 60, scrambleTail: 10, isTv: true
      });

      gsap.to(".polaroid-flip-scene, .mini-player, .spotify-match-card", {
        opacity: 1, y: 0, duration: 0.65, stagger: 0.14, ease: "power3.out", clearProps: "transform"
      });

      // Digitalizar nota de Spotify y luego el mensaje completo de Lovers Rock para Daniela
      setTimeout(() => {
        animateAsciiTextFormation(els.spotifyNote, CONFIG.spotifyNote, {
          charsPerSecond: 70, scrambleTail: 10, isTv: true
        });
      }, 320);

      setTimeout(() => {
        animateAsciiTextFormation(els.secretMessage, CONFIG.secretWishMessage, {
          charsPerSecond: 58,
          scrambleTail: 16,
          isTv: true,
          onComplete: () => {
            gsap.to(els.tvFooterNote, { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" });
          }
        });
      }, 520);
    }
  });
}

function closeSecretWish() {
  cancelAsciiText(els.tvQuoteTop);
  cancelAsciiText(els.spotifyNote);
  cancelAsciiText(els.secretMessage);
  gsap.to(els.secretCard, { opacity: 0, y: 14, duration: 0.28, ease: "power2.in" });
  gsap.to(els.secretModal, {
    opacity: 0, duration: 0.32, ease: "power2.in",
    onComplete: () => {
      els.secretModal.classList.remove("is-open");
      els.secretModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      gsap.set(els.secretCard, { y: 0 });
    }
  });
}

function init() {
  resizeFxCanvases();
  window.addEventListener("resize", resizeFxCanvases);

  startAsciiBackground();
  runSeamlessDigitization();
  bindInteractiveDecorations();

  els.waxSeal.addEventListener("click", openEnvelopeSequence);
  els.musicToggle.addEventListener("click", toggleMusic);
  els.albumBtn.addEventListener("click", openAlbumModal);
  els.albumClose.addEventListener("click", closeAlbumModal);
  els.albumBackdrop.addEventListener("click", closeAlbumModal);
  els.albumScrollWrap.addEventListener("click", (evt) => { if (evt.target === els.albumScrollWrap) closeAlbumModal(); });

  els.wishBtn.addEventListener("click", openSecretWish);
  els.secretClose.addEventListener("click", closeSecretWish);
  els.secretBackdrop.addEventListener("click", closeSecretWish);
  els.secretScrollWrap.addEventListener("click", (evt) => { if (evt.target === els.secretScrollWrap) closeSecretWish(); });

  document.addEventListener("keydown", (evt) => {
    if (evt.key === "Escape") {
      if (els.photoLightbox.classList.contains("is-open")) els.lightboxClose.click();
      else if (els.albumModal.classList.contains("is-open")) closeAlbumModal();
      else if (els.secretModal.classList.contains("is-open")) closeSecretWish();
    }
  });
}

window.addEventListener("DOMContentLoaded", init);
