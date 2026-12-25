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
  shootingWishPhrases: [
    "mi melodía favorita, Daniela ♪",
    "quédate conmigo siempre ♡",
    "eres mi luna bonita ☾",
    "mi lugar seguro en el mundo ✦",
    "te elegiría mil veces más ♥"
  ],
  trackNames: {
    track1: "Pista I · Invierno",
    track2: "Side B · Lovers Rock"
  },
  targetVolume: 0.6,
  fadeInSeconds: 2,
  crossfadeSeconds: 2.2
};

const els = {
  skyCanvas: document.getElementById("sky-canvas"),
  fxCanvas: document.getElementById("fx-canvas"),
  cassetteOverlay: document.getElementById("cassette-transition"),
  envelopeScene: document.getElementById("envelope-scene"),
  envelopeHint: document.getElementById("envelope-hint"),
  envelopeCanvas: document.getElementById("envelope-ascii-canvas"),
  codeTerminal: document.getElementById("code-terminal"),
  terminalBody: document.getElementById("terminal-body"),
  letterPanel: document.getElementById("letter-panel"),
  letterSheen: document.getElementById("letter-sheen"),
  botanicalCanvas: document.getElementById("botanical-canvas"),
  anieerxCanvas: document.getElementById("anieerx-ascii-canvas"),
  letterText: document.getElementById("letter-text"),
  hiddenNotes: document.getElementById("hidden-notes"),
  noteRevealBox: document.getElementById("note-reveal-box"),
  tactileStamps: document.getElementById("tactile-stamps"),
  signatureBlock: document.getElementById("signature-block"),
  noxFireCanvas: document.getElementById("nox-fire-canvas"),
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
  secretBackdrop: document.getElementById("secret-backdrop"),
  secretScrollWrap: document.getElementById("secret-scroll-wrap"),
  secretCard: document.getElementById("secret-card"),
  secretSheen: document.getElementById("secret-sheen"),
  secretClose: document.getElementById("secret-close"),
  tvQuoteTop: document.getElementById("tv-quote-top"),
  spotifyNote: document.getElementById("spotify-note"),
  secretMessage: document.getElementById("secret-message"),
  tvFooterNote: document.getElementById("tv-footer-note"),
  robloxPolaroid: document.getElementById("roblox-polaroid"),
  robloxModeBtn: document.getElementById("roblox-mode-btn"),
  wishStarBtn: document.getElementById("wish-star-btn"),
  vinylCanvas: document.getElementById("vinyl-ascii-canvas"),
  playerEq: document.getElementById("player-eq"),
  miniEq: document.getElementById("mini-eq"),
  playerProgress: document.querySelector(".player-progress"),
  playerTimes: document.querySelectorAll(".player-times span"),
  photoLightbox: document.getElementById("photo-lightbox"),
  lightboxBackdrop: document.getElementById("lightbox-backdrop"),
  lightboxFrame: document.getElementById("lightbox-frame"),
  lightboxClose: document.getElementById("lightbox-close"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxAscii: document.getElementById("lightbox-ascii"),
  lightboxCaption: document.getElementById("lightbox-caption"),
  lightboxToggleMode: document.getElementById("lightbox-toggle-mode"),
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
  pointerX: window.innerWidth * 0.5,
  pointerY: window.innerHeight * 0.38,
  audioCtx: null,
  analyser: null,
  freqData: null,
  audioEnergy: 0,
  tiltX: 0,
  tiltY: 0,
  gyroEnabled: false,
  sideBMode: false,
  ripples: [],
  shootingStars: [],
  nextStarAt: 3400,
  wishPhraseIdx: 0,
  wireframes: [],
  trailParticles: [],
  fxStars: [],
  fxLoopRunning: false,
  lastTrailTime: 0,
  activeTextTimers: new Map(),
  letterCompleted: false,
  signatureStarted: false,
  signatureDone: false,
  noxDrawnPoints: [],
  noxFireParticles: [],
  noxLoopRunning: false,
  anieerxPoints: [],
  anieerxLoopRunning: false,
  botanicalRunning: false,
  vinylAngle: 0,
  vinylLoopRunning: false,
  lightboxSrc: "",
  lightboxShowingBraille: false,
  eqTick: 0
};

const PHOSPHOR_RAMP = ["·", ":", "░", "▒", "▓"];
const TV_RAMP = ["·", "░", "▒", "✦", "▓"];
const FIRE_CHARS = ["@", "#", "%", "*", "+", "^", ":", ".", "·"];
const EQ_BARS = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];
const ENVELOPE_GLYPHS = [".", ":", "+", "*", "░", "▒", "✦", "#"];

/* =========================================================
   0. HÁPTICA + SONIDOS PROCEDURALES WEB AUDIO
   ========================================================= */
function haptic(pattern) {
  try { if (navigator && typeof navigator.vibrate === "function") navigator.vibrate(pattern); } catch (_) {}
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
    const ctx = getSfxContext(); if (!ctx) return;
    const now = ctx.currentTime, bufLen = Math.floor(ctx.sampleRate * 0.14);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.22));
    const n = ctx.createBufferSource(); n.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.setValueAtTime(1650, now); f.Q.setValueAtTime(1.6, now);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.16, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(now);
  },
  paperUnfold() {
    const ctx = getSfxContext(); if (!ctx) return;
    const now = ctx.currentTime, bufLen = Math.floor(ctx.sampleRate * 0.5);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufLen) * Math.PI);
    const n = ctx.createBufferSource(); n.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.setValueAtTime(520, now); f.frequency.exponentialRampToValueAtTime(1150, now + 0.35);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.085, now + 0.12); g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(now);
  },
  fireCrackle(dur = 0.7) {
    const ctx = getSfxContext(); if (!ctx) return;
    const now = ctx.currentTime, bufLen = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      const s = Math.random() < 0.004 ? (Math.random() * 2 - 1) * 1.4 : (Math.random() * 2 - 1) * 0.12;
      data[i] = s * Math.sin((i / bufLen) * Math.PI);
    }
    const n = ctx.createBufferSource(); n.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(2200, now);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.08, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(now);
  },
  chime(freq = 660) {
    const ctx = getSfxContext(); if (!ctx) return;
    const now = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(freq, now); o.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.18);
    g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.045, now + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
    o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.3);
  }
};

/* =========================================================
   1. RENDERIZADOR BRAILLE HD A COLOR (4× MÁS NITIDEZ CON BAYER DITHER)
   ========================================================= */
const BRAILLE_BITS = [
  [0x01, 0x08],
  [0x02, 0x10],
  [0x04, 0x20],
  [0x40, 0x80]
];
const BAYER_2X2 = [
  [0.24, 0.56],
  [0.72, 0.40]
];

function renderImageToBrailleCanvas(canvas, imgSrc, cols = 42, options = {}) {
  const { bg = "#090708", boost = 1.22, tintTv = false } = options;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const W = canvas.width;
    const H = canvas.height;
    const ctx = canvas.getContext("2d");
    const cellW = W / cols;
    const cellH = cellW * 1.85;
    const rows = Math.max(6, Math.floor(H / cellH));

    const pw = cols * 2;
    const ph = rows * 4;
    const off = document.createElement("canvas");
    off.width = pw;
    off.height = ph;
    const octx = off.getContext("2d", { willReadFrequently: true });

    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    let dx = 0, dy = 0, dw = pw, dh = ph;
    const imgRatio = img.width / img.height;
    const boxRatio = W / H;

    if (bg === "transparent") {
      if (imgRatio > boxRatio) {
        dh = Math.max(4, Math.round(pw / imgRatio));
        dy = Math.floor((ph - dh) / 2);
      } else {
        dw = Math.max(2, Math.round(ph * imgRatio));
        dx = Math.floor((pw - dw) / 2);
      }
    } else if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = (img.height - sh) * 0.22;
    }

    octx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    const pixels = octx.getImageData(0, 0, pw, ph).data;

    ctx.clearRect(0, 0, W, H);
    if (bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.font = `${Math.max(7, cellH * 1.02).toFixed(1)}px "JetBrains Mono", "Segoe UI Symbol", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let mask = 0;
        let sumR = 0, sumG = 0, sumB = 0, sumA = 0, count = 0;

        for (let dyi = 0; dyi < 4; dyi++) {
          for (let dxi = 0; dxi < 2; dxi++) {
            const px = c * 2 + dxi;
            const py = r * 4 + dyi;
            const idx = (py * pw + px) * 4;
            const a = pixels[idx + 3];
            if (a < 45) continue;

            const R = pixels[idx], G = pixels[idx + 1], B = pixels[idx + 2];
            const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
            const threshold = bg === "transparent" ? 0.12 : BAYER_2X2[py & 1][px & 1] * 0.62;

            if (lum > threshold || (bg === "transparent" && a > 120)) {
              mask |= BRAILLE_BITS[dyi][dxi];
              sumR += R; sumG += G; sumB += B; sumA += a; count++;
            }
          }
        }

        if (mask === 0 && bg !== "transparent") {
          // Subtle dim dot in dark regions so the vintage print texture remains cohesive
          const cx = c * 2, cy = r * 4;
          const idx = (cy * pw + cx) * 4;
          const R = Math.min(255, pixels[idx] + 24);
          const G = Math.min(255, pixels[idx + 1] + 20);
          const B = Math.min(255, pixels[idx + 2] + 18);
          ctx.fillStyle = `rgba(${R},${G},${B},0.28)`;
          ctx.fillText("⠁", (c + 0.5) * cellW, (r + 0.5) * cellH);
          continue;
        }
        if (count === 0) continue;

        let R = sumR / count, G = sumG / count, B = sumB / count;
        const A = Math.min(1, (sumA / count) / 255);

        if (tintTv) {
          R = Math.min(255, Math.round(R * 1.12 + 26));
          G = Math.min(255, Math.round(G * 0.88 + 10));
          B = Math.min(255, Math.round(B * 1.16 + 34));
        } else {
          R = Math.min(255, Math.round(R * boost + 16));
          G = Math.min(255, Math.round(G * boost + 12));
          B = Math.min(255, Math.round(B * boost + 8));
        }

        ctx.fillStyle = `rgba(${R},${G},${B},${A.toFixed(2)})`;
        ctx.fillText(String.fromCharCode(0x2800 + mask), (c + 0.5) * cellW, (r + 0.5) * cellH);
      }
    }
  };
  img.src = imgSrc;
}

function hydrateAllBrailleImages() {
  document.querySelectorAll(".braille-thumb-canvas").forEach((cv) => {
    renderImageToBrailleCanvas(cv, cv.dataset.src, Number(cv.dataset.cols) || 20, { bg: "transparent", boost: 1.18 });
  });
  document.querySelectorAll(".braille-photo-canvas").forEach((cv) => {
    const isTv = cv.id === "roblox-ascii-canvas" || cv.id === "spotify-ascii-canvas";
    renderImageToBrailleCanvas(cv, cv.dataset.src, Number(cv.dataset.cols) || 44, {
      bg: isTv ? "#09060e" : "#0b0807",
      boost: 1.24,
      tintTv: cv.id === "roblox-ascii-canvas"
    });
  });
}

/* =========================================================
   2. CIELO NOCTURNO VIVO: LUNA BRAILLE + ÁRBOL 3D GIRATORIO + NIEVE + DESEOS
   ========================================================= */
function startNocturnalSky() {
  const canvas = els.skyCanvas;
  const ctx = canvas.getContext("2d");
  const snowChars = [".", "·", ":", "+", "*", "°", "✦"];
  let w = 0, h = 0, flakes = [];

  // Precalcular puntos del Árbol de Navidad 3D giratorio
  const treePoints = [];
  for (let i = 0; i < 115; i++) {
    const yNorm = i / 114; // 0 = punta, 1 = base
    const angle = i * 0.62;
    const radius = yNorm * 44;
    const isOrnament = i > 5 && i % 7 === 0;
    const ornKind = i % 3;
    treePoints.push({ yNorm, angle, radius, isOrnament, ornKind });
  }

  // Precalcular puntos de la Luna Creciente Braille
  const moonDots = [];
  for (let gy = -24; gy <= 24; gy += 4) {
    for (let gx = -24; gx <= 24; gx += 4) {
      const dOuter = Math.hypot(gx, gy);
      const dInner = Math.hypot(gx - 9, gy + 3);
      if (dOuter <= 23 && dInner >= 17) {
        const edge = 1 - Math.abs(dOuter - 18) / 22;
        moonDots.push({ gx, gy, ch: edge > 0.72 ? "⣿" : edge > 0.45 ? "⣶" : "⣤" });
      }
    }
  }

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(145, Math.max(70, Math.floor((w * h) / 12000)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vy: 0.24 + Math.random() * 0.54, vx: (Math.random() - 0.5) * 0.24,
      char: snowChars[Math.floor(Math.random() * snowChars.length)],
      size: 10 + Math.random() * 6, phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.14 + Math.random() * 0.3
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
    state.ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: Math.min(260, Math.max(150, w * 0.34)), alpha: 0.72, isTv: state.sideBMode });
  }, { passive: true });

  function spawnShootingStar(customX, customY, customPhrase) {
    const startX = customX != null ? customX : Math.random() * w * 0.72 + w * 0.1;
    const startY = customY != null ? customY : Math.random() * h * 0.32;
    const speed = 7.6 + Math.random() * 3.8;
    const angle = Math.PI * (0.15 + Math.random() * 0.12);
    state.shootingStars.push({
      x: startX, y: startY,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      len: 86 + Math.random() * 55, life: 1, decay: 0.017 + Math.random() * 0.008
    });
    if (customPhrase) {
      spawnFloatingPhrase(Math.min(w - 90, Math.max(90, startX + 70)), Math.max(70, startY + 28), customPhrase, true);
    }
  }
  window.launchWishStar = (x, y) => {
    const phrase = CONFIG.shootingWishPhrases[state.wishPhraseIdx % CONFIG.shootingWishPhrases.length];
    state.wishPhraseIdx++;
    const sx = x != null ? x : w * (0.14 + Math.random() * 0.48);
    const sy = y != null ? y : h * (0.12 + Math.random() * 0.2);
    const speed = 8.4 + Math.random() * 3.2;
    const angle = Math.PI * (0.14 + Math.random() * 0.12);
    state.fxStars.push({
      x: sx, y: sy,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      len: 105 + Math.random() * 45, life: 1, decay: 0.017
    });
    ensureFxLoop();
    spawnFloatingPhrase(Math.min(w - 96, Math.max(96, sx + 75)), Math.max(76, sy + 28), phrase, true);
    haptic(12);
    SFX.chime(880);
  };

  function loop(now) {
    const tNow = now || 0;
    const beat = sampleAudioEnergy(tNow);
    updateEqualizerText(tNow, beat);
    const isTv = state.sideBMode;
    ctx.clearRect(0, 0, w, h);

    // 1. Halo de fósforo cálido (o neón rosa/azul en Side B)
    const lanternR = Math.min(w, h) * (0.42 + beat * 0.16);
    const lantern = ctx.createRadialGradient(state.pointerX, state.pointerY, 10, state.pointerX, state.pointerY, lanternR);
    if (isTv) {
      lantern.addColorStop(0, `rgba(255, 79, 163, ${(0.14 + beat * 0.12).toFixed(3)})`);
      lantern.addColorStop(0.5, `rgba(77, 125, 255, ${(0.07 + beat * 0.06).toFixed(3)})`);
    } else {
      lantern.addColorStop(0, `rgba(235, 190, 115, ${(0.12 + beat * 0.1).toFixed(3)})`);
      lantern.addColorStop(0.5, `rgba(170, 95, 45, ${(0.05 + beat * 0.04).toFixed(3)})`);
    }
    lantern.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lantern;
    ctx.fillRect(0, 0, w, h);

    // 2. Luna creciente grande en puntos Braille (esquina superior izquierda)
    const moonX = w < 620 ? 54 : Math.max(76, w * 0.11);
    const moonY = w < 620 ? 58 : Math.max(78, h * 0.13);
    const moonScale = w < 620 ? 0.78 : 1.08;
    const moonPulse = 0.76 + Math.sin(tNow * 0.0018) * 0.16 + beat * 0.15;
    const moonHalo = ctx.createRadialGradient(moonX, moonY, 4, moonX, moonY, 56 * moonScale);
    moonHalo.addColorStop(0, isTv ? `rgba(255, 120, 195, ${(0.22 * moonPulse).toFixed(2)})` : `rgba(235, 204, 117, ${(0.22 * moonPulse).toFixed(2)})`);
    moonHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = moonHalo;
    ctx.beginPath(); ctx.arc(moonX, moonY, 56 * moonScale, 0, Math.PI * 2); ctx.fill();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${Math.round(9 * moonScale)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = isTv ? `rgba(255, 175, 220, ${(0.72 * moonPulse).toFixed(2)})` : `rgba(246, 224, 155, ${(0.72 * moonPulse).toFixed(2)})`;
    for (let m = 0; m < moonDots.length; m++) {
      const md = moonDots[m];
      ctx.fillText(md.ch, moonX + md.gx * moonScale, moonY + md.gy * moonScale);
    }

    // 3. Árbol de Navidad 3D giratorio en caracteres (esquina inferior derecha)
    const treeX = w < 620 ? w - 48 : w - Math.max(84, w * 0.1);
    const treeBaseY = h - 22;
    const treeH = w < 620 ? 96 : 138;
    const treeScale = w < 620 ? 0.72 : 1;
    const rot = tNow * 0.0009;

    // Estrella giratoria en la punta del árbol
    ctx.font = `${Math.round(13 * treeScale)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = isTv ? "rgba(255, 165, 215, 0.9)" : `rgba(255, 228, 130, ${(0.78 + beat * 0.22).toFixed(2)})`;
    ctx.fillText("✦", treeX, treeBaseY - treeH - 8);

    // Puntos 3D proyectados
    for (let i = 0; i < treePoints.length; i++) {
      const tp = treePoints[i];
      const a = tp.angle + rot;
      const z = Math.cos(a); // -1 atrás, +1 frente
      const px = treeX + Math.sin(a) * tp.radius * treeScale;
      const py = treeBaseY - (1 - tp.yNorm) * treeH;
      const depthAlpha = 0.16 + ((z + 1) * 0.5) * 0.52;

      ctx.font = `${Math.round((8.5 + (z + 1) * 1.6) * treeScale)}px "JetBrains Mono", monospace`;
      if (tp.isOrnament) {
        const blink = 0.65 + Math.sin(tNow * 0.004 + i) * 0.35;
        if (isTv) {
          ctx.fillStyle = tp.ornKind === 0
            ? `rgba(255, 79, 163, ${(depthAlpha * 1.4 * blink).toFixed(2)})`
            : `rgba(122, 162, 255, ${(depthAlpha * 1.4 * blink).toFixed(2)})`;
        } else {
          ctx.fillStyle = tp.ornKind === 0
            ? `rgba(224, 83, 104, ${(depthAlpha * 1.4 * blink).toFixed(2)})`
            : tp.ornKind === 1
              ? `rgba(235, 204, 117, ${(depthAlpha * 1.4 * blink).toFixed(2)})`
              : `rgba(255, 248, 225, ${(depthAlpha * 1.3 * blink).toFixed(2)})`;
        }
        ctx.fillText(tp.ornKind === 2 ? "✦" : "@", px, py);
      } else {
        ctx.fillStyle = isTv
          ? `rgba(110, 145, 235, ${(depthAlpha * 0.72).toFixed(2)})`
          : `rgba(91, 163, 108, ${(depthAlpha * 0.86).toFixed(2)})`;
        ctx.fillText(z > 0.25 ? "⣿" : z > -0.25 ? "*" : "·", px, py);
      }
    }

    // Tronco del árbol
    ctx.fillStyle = "rgba(166, 124, 82, 0.45)";
    ctx.font = `${Math.round(10 * treeScale)}px "JetBrains Mono", monospace`;
    ctx.fillText("|||", treeX, treeBaseY + 6);

    // 4. Estrellas fugaces
    if (tNow > state.nextStarAt) { spawnShootingStar(); state.nextStarAt = tNow + 6200 + Math.random() * 4400; }
    for (let s = state.shootingStars.length - 1; s >= 0; s--) {
      const st = state.shootingStars[s];
      st.x += st.vx; st.y += st.vy; st.life -= st.decay;
      if (st.life <= 0) { state.shootingStars.splice(s, 1); continue; }
      const tailX = st.x - (st.vx / 9) * st.len, tailY = st.y - (st.vy / 9) * st.len;
      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 250, 235, ${st.life})`);
      grad.addColorStop(0.45, isTv ? `rgba(255, 105, 185, ${st.life * 0.78})` : `rgba(235, 204, 117, ${st.life * 0.72})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save();
      ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(tailX, tailY); ctx.stroke();
      ctx.restore();
    }

    // 5. Ondas expansivas al tocar
    for (let r = state.ripples.length - 1; r >= 0; r--) {
      const rp = state.ripples[r];
      rp.r += 4.2; rp.alpha = Math.max(0, 0.72 * (1 - rp.r / rp.maxR));
      if (rp.r >= rp.maxR) { state.ripples.splice(r, 1); continue; }
      ctx.save();
      ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = rp.isTv ? `rgba(255, 79, 163, ${rp.alpha * 0.55})` : `rgba(235, 204, 117, ${rp.alpha * 0.45})`;
      ctx.lineWidth = 1.3; ctx.stroke();
      ctx.restore();
    }

    // 6. Nieve y estrellas reactivas al fósforo táctil
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += 0.02 + beat * 0.018;
      f.y += f.vy * (isTv ? 1.3 : 1);
      f.x += f.vx + Math.sin(f.phase) * 0.2;

      let rippleBoost = 0;
      for (let r = 0; r < state.ripples.length; r++) {
        const rp = state.ripples[r];
        const dx = f.x - rp.x, dy = f.y - rp.y, distR = Math.hypot(dx, dy);
        if (Math.abs(distR - rp.r) < 28 && distR > 1) {
          const force = (1 - Math.abs(distR - rp.r) / 28) * rp.alpha;
          f.x += (dx / distR) * force * 2.5; f.y += (dy / distR) * force * 2.5;
          rippleBoost = Math.max(rippleBoost, force);
        }
      }

      if (f.y > h + 16) { f.y = -14; f.x = Math.random() * w; }
      if (f.x < -16) f.x = w + 14; if (f.x > w + 16) f.x = -14;

      const dist = Math.hypot(f.x - state.pointerX, f.y - state.pointerY);
      const boost = Math.max(0, 1 - dist / 240);
      const twinkle = 0.65 + Math.sin(f.phase * 1.9) * 0.35;
      const alpha = Math.min(0.95, (f.baseAlpha + boost * 0.48 + beat * 0.28 + rippleBoost * 0.6) * twinkle);

      ctx.font = `${f.size}px "JetBrains Mono", monospace`;
      if (isTv) {
        ctx.fillStyle = i % 2 === 0 ? `rgba(255, 130, 195, ${alpha})` : `rgba(130, 170, 255, ${alpha})`;
      } else {
        ctx.fillStyle = boost > 0.22 || beat > 0.32 || rippleBoost > 0.15
          ? `rgba(242, 208, 128, ${alpha})`
          : `rgba(222, 203, 172, ${alpha})`;
      }
      ctx.fillText(f.char, f.x, f.y);
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* =========================================================
   3. BOTÁNICA NAVIDEÑA VIVA E INTERACTIVA (NOCHEBUENAS + ACEBO + ESTRELLAS)
   ========================================================= */
function startInteractiveBotanical() {
  if (state.botanicalRunning || !els.botanicalCanvas) return;
  state.botanicalRunning = true;
  const cv = els.botanicalCanvas;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  const motifs = [
    { x: 64, y: 36, kind: "holly", scale: 1, vel: 0 },
    { x: 146, y: 36, kind: "poinsettia", scale: 1, vel: 0 },
    { x: 215, y: 34, kind: "star", scale: 1, vel: 0 },
    { x: 385, y: 34, kind: "star", scale: 1, vel: 0 },
    { x: 454, y: 36, kind: "poinsettia", scale: 1, vel: 0 },
    { x: 536, y: 36, kind: "holly", scale: 1, vel: 0 }
  ];

  const intro = { progress: 0 };
  gsap.to(intro, { progress: 1, duration: 1.4, ease: "power2.out" });

  function bounceNear(clientX, clientY, emit) {
    const r = cv.getBoundingClientRect();
    const mx = ((clientX - r.left) / r.width) * W;
    const my = ((clientY - r.top) / r.height) * H;
    let closest = motifs[0], minD = 9999;
    motifs.forEach((m) => {
      const d = Math.hypot(m.x - mx, m.y - my);
      if (d < minD) { minD = d; closest = m; }
    });
    if (minD < 95) {
      closest.vel = 0.24;
      if (emit) {
        emitGoldSparkles(clientX, clientY, 12);
        haptic(10);
        SFX.chime(closest.kind === "poinsettia" ? 740 : 880);
      }
    }
  }

  cv.addEventListener("click", (e) => bounceNear(e.clientX, e.clientY, true));
  cv.addEventListener("mousemove", (e) => { if (Math.random() < 0.25) bounceNear(e.clientX, e.clientY, false); });

  function drawPoinsettia(x, y, s, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.fillStyle = "#e05368";
      ctx.shadowColor = "rgba(224, 83, 104, 0.55)";
      ctx.shadowBlur = 6;
      ctx.fillText("⣿", Math.cos(a) * 10, Math.sin(a) * 10);
      ctx.fillText("*", Math.cos(a) * 17, Math.sin(a) * 17);
    }
    ctx.fillStyle = "#ebcc75";
    ctx.shadowColor = "rgba(235, 204, 117, 0.85)";
    ctx.shadowBlur = 8;
    ctx.fillText("✦", 0, 0);
    ctx.restore();
  }

  function drawHolly(x, y, s, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillStyle = "#5ba36c";
    ctx.shadowColor = "rgba(91, 163, 108, 0.55)";
    ctx.shadowBlur = 6;
    ctx.fillText("⣶⣿", -14, -5);
    ctx.fillText("⣿⣶", 14, -5);
    ctx.fillText("⣤⣶", -11, 7);
    ctx.fillText("⣶⣤", 11, 7);
    ctx.fillStyle = "#e05368";
    ctx.fillText("●", -3, 0);
    ctx.fillText("●", 3, 2);
    ctx.fillText("●", 0, -4);
    ctx.restore();
  }

  function frame(now) {
    if (els.letterPanel.hidden) { requestAnimationFrame(frame); return; }
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Enredadera horizontal de puntitos verdes y dorados que se teje al abrir
    const span = (W - 60) * intro.progress;
    ctx.font = '10px "JetBrains Mono", monospace';
    for (let x = 30; x < 30 + span; x += 14) {
      if (x > 232 && x < 368) continue; // Espacio limpio para "25 · 12 · NAVIDAD"
      const waveY = 36 + Math.sin(x * 0.06 + (now || 0) * 0.002) * 5;
      ctx.fillStyle = x % 28 === 0 ? "rgba(235, 204, 117, 0.5)" : "rgba(91, 163, 108, 0.5)";
      ctx.fillText(x % 28 === 0 ? "·" : "~", x, waveY);
    }

    // Etiqueta central luminosa
    ctx.globalAlpha = intro.progress;
    ctx.font = '500 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = "#ebcc75";
    ctx.shadowColor = "rgba(235, 204, 117, 0.45)";
    ctx.shadowBlur = 8;
    ctx.fillText("· 25 · 12 · NAVIDAD ·", W / 2, 36);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;

    // Motivos interactivos con física elástica
    motifs.forEach((m, idx) => {
      m.vel += (1 - m.scale) * 0.16;
      m.vel *= 0.78;
      m.scale += m.vel;
      const pulse = 1 + state.audioEnergy * 0.1 + Math.sin((now || 0) * 0.003 + idx) * 0.04;
      const alpha = Math.max(0, Math.min(1, intro.progress * 1.4 - idx * 0.08));
      if (alpha <= 0) return;

      if (m.kind === "poinsettia") drawPoinsettia(m.x, m.y, m.scale * pulse, alpha);
      else if (m.kind === "holly") drawHolly(m.x, m.y, m.scale * pulse, alpha);
      else {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.scale(m.scale * pulse, m.scale * pulse);
        ctx.globalAlpha = alpha;
        ctx.font = '14px "JetBrains Mono", monospace';
        ctx.fillStyle = "#ffe596";
        ctx.shadowColor = "rgba(235, 204, 117, 0.85)";
        ctx.shadowBlur = 10;
        ctx.fillText("✦", 0, 0);
        ctx.restore();
      }
    });

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* =========================================================
   4. ACTO 1: SOBRE LUMINOSO + TERMINAL
   ========================================================= */
function runAsciiEnvelopeScene() {
  const cv = els.envelopeCanvas;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  const left = 44, right = W - 44, top = 56, bottom = H - 36;
  const midX = W / 2, midY = top + (bottom - top) * 0.52;

  const points = [];
  function addSeg(x1, y1, x2, y2, steps, color, kind = "body") {
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      points.push({
        sx: Math.random() * W, sy: Math.random() * H,
        tx: x1 + (x2 - x1) * f, ty: y1 + (y2 - y1) * f,
        color, kind, char: ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)]
      });
    }
  }

  addSeg(left, top, right, top, 38, "#e6d2ad");
  addSeg(right, top, right, bottom, 22, "#d4bc92");
  addSeg(right, bottom, left, bottom, 38, "#bfa274");
  addSeg(left, bottom, left, top, 22, "#d4bc92");
  addSeg(left, bottom, midX - 24, midY - 4, 16, "#9c825a");
  addSeg(right, bottom, midX + 24, midY - 4, 16, "#9c825a");
  addSeg(left, top, midX, midY, 24, "#ebcc75", "flap");
  addSeg(right, top, midX, midY, 24, "#ebcc75", "flap");

  const sealPts = [];
  for (let r = 6; r <= 24; r += 6) {
    const n = Math.round(r * 1.15);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      sealPts.push({
        tx: midX + Math.cos(a) * r, ty: midY + Math.sin(a) * r,
        side: Math.cos(a) < 0 ? -1 : 1,
        char: r > 18 ? "⣿" : "@",
        color: r > 18 ? "#8b2332" : "#e05368"
      });
    }
  }

  const codeLines = [
    `<span class="code-comment"># 25.12 · navidad_anieerx.py</span>`,
    `<span class="code-key">SNOW</span>  = <span class="code-str">".,:+*°✦"</span>`,
    `<span class="code-key">PARA</span>  = <span class="code-str">"Anieerx ♡"</span>`,
    `<span class="code-fn">abrir_carta</span>(PARA, sello=<span class="code-str">"@#"</span>)`
  ];
  els.terminalBody.innerHTML = "";
  codeLines.forEach((l, i) => setTimeout(() => { els.terminalBody.innerHTML += (i > 0 ? "\n" : "") + l; }, i * 480));

  const anim = { form: 0, scanY: top, sealDrop: 0, crack: 0, flapOpen: 0, letterRise: 0, alive: true };

  function renderEnv(now) {
    if (!anim.alive) return;
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '11px "JetBrains Mono", monospace';

    const ease = 1 - Math.pow(1 - anim.form, 3);
    const floatY = state.sealReady && !state.opened ? Math.sin((now || 0) * 0.0025) * 4 : 0;

    if (ease > 0.7) {
      const fillAlpha = ((ease - 0.7) / 0.3) * 0.14;
      ctx.fillStyle = `rgba(235, 204, 117, ${fillAlpha.toFixed(3)})`;
      for (let gx = left + 16; gx < right - 10; gx += 18) {
        for (let gy = top + 14; gy < bottom - 10; gy += 16) ctx.fillText("·", gx, gy + floatY);
      }
    }

    if (anim.letterRise > 0.01) {
      const ly = top + 18 - anim.letterRise * 56;
      ctx.fillStyle = `rgba(242, 230, 208, ${Math.min(0.95, anim.letterRise * 1.4)})`;
      ctx.fillText("╭──────────────────────────╮", midX, ly);
      ctx.fillText("│     PARA: ANIEERX ♡      │", midX, ly + 18);
      ctx.fillText("│  ░▒▓ 25 DE DICIEMBRE ▓▒░ │", midX, ly + 36);
      ctx.fillText("│  ······················  │", midX, ly + 54);
      ctx.fillText("╰──────────────────────────╯", midX, ly + 72);
    }

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      let cx = p.sx + (p.tx - p.sx) * ease;
      let cy = p.sy + (p.ty - p.sy) * ease;
      if (p.kind === "flap" && anim.flapOpen > 0) {
        cy = top + (p.ty - top) * Math.cos(anim.flapOpen * Math.PI);
      }
      if (Math.random() < 0.05 && anim.form < 0.9) p.char = ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)];
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.35 + ease * 0.65;
      ctx.fillText(p.char, cx, cy + floatY);
    }

    if (ease > 0.85) {
      const ta = (ease - 0.85) / 0.15;
      ctx.globalAlpha = ta * 0.8;
      ctx.fillStyle = "#b8a58e";
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText("╭25·DIC╮ ~~~", right - 58, top + 20 + floatY);
      ctx.fillStyle = "#f2e6d0";
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillText("PARA: ANIEERX ♡", midX, bottom - 22 + floatY);
    }

    if (anim.sealDrop > 0.01) {
      const pulse = state.sealReady && !state.opened ? 1 + Math.sin((now || 0) * 0.005) * 0.06 : 1;
      const sc = (2.1 - anim.sealDrop * 1.1) * pulse;
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      for (let i = 0; i < sealPts.length; i++) {
        const sp = sealPts[i];
        const sx = midX + (sp.tx - midX) * sc + sp.side * anim.crack * 34;
        const sy = midY + (sp.ty - midY) * sc + anim.crack * 16 + floatY;
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = Math.max(0, anim.sealDrop * (1 - anim.crack));
        ctx.fillText(sp.char, sx, sy);
      }
      if (anim.crack < 0.5) {
        ctx.fillStyle = "#fff4cf";
        ctx.font = 'bold 15px "Cormorant Garamond", serif';
        ctx.globalAlpha = anim.sealDrop * (1 - anim.crack * 2);
        ctx.fillText("A", midX, midY + 1 + floatY);
      }
    }

    if (anim.form > 0.15 && anim.form < 0.98) {
      const g = ctx.createLinearGradient(left, anim.scanY, right, anim.scanY);
      g.addColorStop(0, "rgba(235, 204, 117, 0)");
      g.addColorStop(0.5, "rgba(235, 204, 117, 0.8)");
      g.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(left, anim.scanY, right - left, 2.2);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(renderEnv);
  }
  requestAnimationFrame(renderEnv);

  const introTl = gsap.timeline();
  introTl
    .to(anim, { form: 1, duration: 2.05, ease: "power2.inOut" })
    .to(anim, { scanY: bottom, duration: 1.35, ease: "sine.inOut" }, 0.45)
    .to(anim, {
      sealDrop: 1, duration: 0.45, ease: "power3.in",
      onComplete: () => {
        const r = cv.getBoundingClientRect();
        emitGoldSparkles(r.left + r.width / 2, r.top + r.height * 0.52, 18);
        haptic([20, 28, 12]);
      }
    }, "-=0.1")
    .to(els.envelopeHint, {
      opacity: 1, y: 0, duration: 0.6, ease: "power2.out",
      onComplete: () => { state.sealReady = true; }
    });

  function triggerOpen() {
    if (!state.sealReady || state.opened) return;
    state.opened = true;
    enableGyroTilt();
    startInitialAudio();
    haptic([18, 25, 35]);
    SFX.waxCrack();

    const r = cv.getBoundingClientRect();
    emitGoldSparkles(r.left + r.width / 2, r.top + r.height * 0.52, 24);

    const openTl = gsap.timeline();
    openTl
      .to(els.envelopeHint, { opacity: 0, y: -8, duration: 0.3 })
      .to(anim, { crack: 1, duration: 0.52, ease: "power2.in" }, "<")
      .to(anim, { flapOpen: 1, duration: 0.8, ease: "power2.inOut" }, "-=0.15")
      .to(anim, { letterRise: 1, duration: 0.72, ease: "power3.out" }, "-=0.25")
      .to(els.envelopeScene, {
        opacity: 0, scale: 0.94, y: 20, duration: 0.48, ease: "power2.in",
        onComplete: () => {
          anim.alive = false;
          els.envelopeScene.style.display = "none";
          openLetterScene();
        }
      });
  }

  cv.addEventListener("click", triggerOpen);
  cv.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerOpen(); } });
}

/* =========================================================
   5. CALIGRAFÍA MAGNÉTICA "ANIEERX ♡" SIEMPRE VIVA
   ========================================================= */
function animateAnieerxMagnetic(onComplete) {
  const cv = els.anieerxCanvas;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const pathIds = ["src-anieerx-1", "src-anieerx-2", "src-anieerx-3", "src-anieerx-4"];
  const pts = [];
  const scaleX = W / 420, scaleY = H / 148;

  pathIds.forEach((id) => {
    const p = document.getElementById(id);
    const len = p.getTotalLength();
    for (let d = 0; d <= len; d += 4.0) {
      const pt = p.getPointAtLength(d);
      const tx = pt.x * scaleX + 16;
      const ty = pt.y * scaleY;
      const angle = Math.random() * Math.PI * 2;
      const spread = 24 + Math.random() * 56;
      pts.push({
        sx: tx + Math.cos(angle) * spread,
        sy: ty + Math.sin(angle) * spread,
        tx, ty,
        isHeart: pt.x > 296,
        char: d % 12 < 4 ? "⣿" : d % 8 < 4 ? "⣶" : "*",
        delay: pts.length * 0.0042
      });
    }
  });

  state.anieerxPoints = pts;
  const startTime = performance.now();
  let notified = false;

  if (state.anieerxLoopRunning) return;
  state.anieerxLoopRunning = true;

  function render(now) {
    if (els.letterPanel.hidden) { requestAnimationFrame(render); return; }
    const elapsed = (now - startTime) / 1000;
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const shimmerPos = ((now * 0.09) % (pts.length + 36)) - 18;
    const heartPulse = 1 + Math.sin(now * 0.0055) * 0.08 + state.audioEnergy * 0.14;
    let allSettled = true;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const localT = Math.max(0, Math.min(1, (elapsed - p.delay) / 0.62));
      if (localT < 1) allSettled = false;
      if (localT <= 0.01) continue;

      // Magnetismo elástico hacia el trazo real
      const ease = 1 - Math.pow(1 - localT, 3);
      let cx = p.sx + (p.tx - p.sx) * ease;
      let cy = p.sy + (p.ty - p.sy) * ease;

      // El corazón final late suavemente una vez formado
      if (p.isHeart && allSettled) {
        const hx = 342, hy = 114;
        cx = hx + (cx - hx) * heartPulse;
        cy = hy + (cy - hy) * heartPulse;
      }

      const distShimmer = Math.abs(i - shimmerPos);
      const isSpark = localT < 0.92 || (allSettled && distShimmer < 7);

      ctx.font = isSpark ? 'bold 11px "JetBrains Mono", monospace' : 'bold 9.5px "JetBrains Mono", monospace';
      if (isSpark && localT < 0.92) {
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "#fff4cf";
        ctx.shadowBlur = 10;
      } else if (isSpark) {
        ctx.fillStyle = p.isHeart ? "#ffc2dc" : "#fff7d6";
        ctx.shadowColor = p.isHeart ? "#ff4fa3" : "#ebcc75";
        ctx.shadowBlur = 10;
      } else {
        ctx.fillStyle = p.isHeart ? "#ff5c8a" : "#ebcc75";
        ctx.shadowColor = p.isHeart ? "rgba(255, 92, 138, 0.55)" : "rgba(235, 204, 117, 0.42)";
        ctx.shadowBlur = 5;
      }

      ctx.globalAlpha = Math.min(1, localT * 1.4);
      ctx.fillText(localT < 0.65 ? "✦" : p.char, cx, cy);
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    if (!notified && elapsed > 1.75) {
      notified = true;
      if (onComplete) onComplete();
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

/* =========================================================
   6. FIRMA "NOX" CON FUEGO Y BRASAS VIVAS PERPETUAS
   ========================================================= */
function startNoxFireLoop() {
  if (state.noxLoopRunning) return;
  state.noxLoopRunning = true;
  const cv = els.noxFireCanvas;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  function render(now) {
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Brazas vivas: cuando terminó de firmarse, desprende chispitas suaves de forma continua
    if (state.signatureDone && state.noxDrawnPoints.length > 0 && !els.letterPanel.hidden && Math.random() < 0.24) {
      const ember = state.noxDrawnPoints[Math.floor(Math.random() * state.noxDrawnPoints.length)];
      ember.heat = Math.max(ember.heat, 0.52);
      state.noxFireParticles.push({
        x: ember.x + (Math.random() - 0.5) * 4,
        y: ember.y - 2,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.45 + Math.random() * 0.85),
        size: 7.5 + Math.random() * 3,
        life: 0.72,
        decay: 0.022 + Math.random() * 0.018
      });
    }

    // Trazos de Nox con pulso cálido de brasa
    ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
    const coalPulse = 0.12 + Math.sin((now || 0) * 0.004) * 0.07;
    for (let i = 0; i < state.noxDrawnPoints.length; i++) {
      const pt = state.noxDrawnPoints[i];
      if (pt.heat > coalPulse) pt.heat *= 0.972;
      const col = pt.heat > 0.55
        ? "rgba(255, 214, 96, 0.98)"
        : pt.heat > 0.24
          ? "rgba(242, 122, 36, 0.92)"
          : "rgba(228, 178, 118, 0.9)";
      ctx.fillStyle = col;
      ctx.shadowColor = pt.heat > 0.22 ? "rgba(255, 120, 20, 0.78)" : "rgba(235, 204, 117, 0.3)";
      ctx.shadowBlur = pt.heat > 0.22 ? 8 : 4;
      ctx.fillText(pt.char, pt.x, pt.y);
    }
    ctx.shadowBlur = 0;

    // Partículas de llamas y humo
    for (let i = state.noxFireParticles.length - 1; i >= 0; i--) {
      const p = state.noxFireParticles[i];
      p.x += p.vx + Math.sin(p.life * 12) * 0.35;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) { state.noxFireParticles.splice(i, 1); continue; }

      const charIdx = Math.min(FIRE_CHARS.length - 1, Math.floor((1 - p.life) * FIRE_CHARS.length));
      const ch = FIRE_CHARS[charIdx];
      let color;
      if (p.life > 0.76) color = `rgba(255, 252, 224, ${p.life})`;
      else if (p.life > 0.5) color = `rgba(255, 192, 48, ${p.life})`;
      else if (p.life > 0.26) color = `rgba(238, 86, 22, ${p.life})`;
      else color = `rgba(145, 118, 106, ${p.life * 1.4})`;

      ctx.font = `${p.size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = color;
      ctx.shadowColor = p.life > 0.28 ? "rgba(255, 120, 20, 0.85)" : "transparent";
      ctx.shadowBlur = p.life > 0.28 ? 8 : 0;
      ctx.fillText(ch, p.x, p.y);
    }
    ctx.shadowBlur = 0;

    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

function spawnNoxAsciiFire(x, y, count = 4) {
  for (let i = 0; i < count; i++) {
    state.noxFireParticles.push({
      x: x + (Math.random() - 0.5) * 8,
      y: y + (Math.random() - 0.5) * 4,
      vx: (Math.random() - 0.5) * 0.95,
      vy: -(0.9 + Math.random() * 1.7),
      size: 9 + Math.random() * 4,
      life: 1,
      decay: 0.028 + Math.random() * 0.024
    });
  }
  startNoxFireLoop();
}

function triggerNoxSignatureIfReady(onComplete) {
  if (state.signatureStarted) return;
  state.signatureStarted = true;

  state.noxDrawnPoints = [];
  state.signatureDone = false;
  const pathIds = ["src-nox-1", "src-nox-2", "src-nox-3"];
  const strokes = pathIds.map((id) => {
    const p = document.getElementById(id);
    const len = p.getTotalLength();
    const pts = [];
    for (let d = 0; d <= len; d += 3.6) {
      const pt = p.getPointAtLength(d);
      pts.push({ x: pt.x, y: pt.y, char: d % 10 < 4 ? "⣿" : "#", heat: 1 });
    }
    return pts;
  });

  const durations = [0.95, 0.72, 1.25];
  const tl = gsap.timeline({
    onComplete: () => {
      state.signatureDone = true;
      els.wishCtaWrap.classList.add("is-visible");
      gsap.to(els.wishCtaWrap, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" });
      if (onComplete) onComplete();
    }
  });

  tl.to(els.signatureBlock, { opacity: 1, duration: 0.4 });
  strokes.forEach((pts, sIdx) => {
    const proxy = { idx: 0 };
    let lastAdded = 0;
    tl.to(proxy, {
      idx: pts.length,
      duration: durations[sIdx],
      ease: sIdx === 2 ? "power2.inOut" : "power1.inOut",
      onStart: () => { haptic(12); SFX.fireCrackle(durations[sIdx]); startNoxFireLoop(); },
      onUpdate: () => {
        const target = Math.floor(proxy.idx);
        while (lastAdded < target) {
          const pt = pts[lastAdded];
          state.noxDrawnPoints.push(pt);
          if (lastAdded % 2 === 0) spawnNoxAsciiFire(pt.x, pt.y, 3);
          lastAdded++;
        }
      }
    }, sIdx === 0 ? "+=0.05" : "-=0.06");
  });
}

function reigniteNoxAsciiFire() {
  if (!state.signatureDone || state.noxDrawnPoints.length === 0) return;
  haptic([14, 22, 14]);
  SFX.fireCrackle(1.2);
  state.noxDrawnPoints.forEach((p) => { p.heat = 1; });
  let bursts = 0;
  const timer = setInterval(() => {
    bursts++;
    for (let k = 0; k < 6; k++) {
      const pt = state.noxDrawnPoints[Math.floor(Math.random() * state.noxDrawnPoints.length)];
      if (pt) spawnNoxAsciiFire(pt.x, pt.y, 2);
    }
    if (bursts >= 12) clearInterval(timer);
  }, 95);
}

/* =========================================================
   7. VINILO GIRATORIO + ECUALIZADOR EN VIVO (▁▂▃▄▅▆▇█)
   ========================================================= */
function updateEqualizerText(tMs, beat) {
  state.eqTick++;
  if (state.eqTick % 4 !== 0) return;
  const active = state.opened && !state.isPaused;

  function buildBars(count) {
    let out = "";
    for (let i = 0; i < count; i++) {
      let v = 0;
      if (active) {
        if (state.analyser && state.freqData) {
          const bin = Math.min(state.freqData.length - 1, i * 2 + 1);
          v = state.freqData[bin] / 255;
        }
        if (v < 0.05) v = Math.max(0.08, Math.min(0.95, beat * 1.4 + Math.sin(tMs * 0.008 + i * 1.1) * 0.32 + 0.25));
      }
      const idx = Math.min(EQ_BARS.length - 1, Math.max(0, Math.floor(v * EQ_BARS.length)));
      out += EQ_BARS[idx];
    }
    return out;
  }

  if (els.miniEq && !els.musicToggle.hidden) els.miniEq.textContent = buildBars(5);
  if (els.playerEq && els.secretModal.classList.contains("is-open")) els.playerEq.textContent = buildBars(7);
}

function startAsciiVinylLoop() {
  if (state.vinylLoopRunning) return;
  state.vinylLoopRunning = true;
  const cv = els.vinylCanvas;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2;

  function draw() {
    if (!els.secretModal.classList.contains("is-open")) {
      state.vinylLoopRunning = false;
      return;
    }
    if (!state.isPaused) state.vinylAngle += 0.032 + state.audioEnergy * 0.025;

    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '8px "JetBrains Mono", monospace';

    const rings = [
      { r: 44, n: 32, ch: "⣿", col: "#ff4fa3" },
      { r: 34, n: 26, ch: "⣶", col: "#7aa2ff" },
      { r: 24, n: 18, ch: "·", col: "#ff99cc" },
      { r: 13, n: 10, ch: "@", col: "#ebcc75" }
    ];

    rings.forEach((ring, rIdx) => {
      const dir = rIdx % 2 === 0 ? 1 : -1;
      for (let i = 0; i < ring.n; i++) {
        const a = (i / ring.n) * Math.PI * 2 + state.vinylAngle * dir;
        const x = cx + Math.cos(a) * ring.r;
        const y = cy + Math.sin(a) * ring.r;
        ctx.fillStyle = i % 4 === 0 ? "#ffffff" : ring.col;
        ctx.fillText(i % 5 === 0 ? "✦" : ring.ch, x, y);
      }
    });

    ctx.fillStyle = "#fff";
    ctx.fillText("◉", cx, cy);
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* =========================================================
   8. ANIMACIÓN DE LETRAS: DENSIDAD DE FÓSFORO (· : ░ ▒ ▓) + VHS NEÓN
   ========================================================= */
function cancelPhosphorText(container) {
  const prev = state.activeTextTimers.get(container);
  if (prev) { cancelAnimationFrame(prev); state.activeTextTimers.delete(container); }
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function animatePhosphorTextFormation(container, fullText, options = {}) {
  const { charsPerSecond = 58, waveWidth = 10, isTv = false, highlights = [], onComplete = null } = options;
  cancelPhosphorText(container);
  container.innerHTML = "";
  const total = fullText.length, startTime = performance.now();
  const ramp = isTv ? TV_RAMP : PHOSPHOR_RAMP;
  const glyphClass = isTv ? "phosphor-live is-tv" : "phosphor-live";

  function frame(now) {
    const lockedCount = Math.min(total, Math.floor(((now - startTime) / 1000) * charsPerSecond));
    const headCount = Math.min(total, lockedCount + waveWidth);
    const lockedPart = escapeHtml(fullText.slice(0, lockedCount));

    let waveHtml = "";
    for (let i = lockedCount; i < headCount; i++) {
      const ch = fullText[i];
      if (ch === "\n" || ch === " ") {
        waveHtml += ch;
      } else {
        // Progresión ordenada de densidad: más cerca de fijarse = más denso (▓), borde exterior = suave (·)
        const dist = i - lockedCount;
        const progress = 1 - dist / waveWidth;
        const rampIdx = Math.min(ramp.length - 1, Math.max(0, Math.floor(progress * ramp.length)));
        waveHtml += `<span class="${glyphClass}">${ramp[rampIdx]}</span>`;
      }
    }

    if (lockedCount < total) {
      container.innerHTML = lockedPart + waveHtml;
      state.activeTextTimers.set(container, requestAnimationFrame(frame));
    } else {
      state.activeTextTimers.delete(container);
      let finalHtml = escapeHtml(fullText);
      highlights.forEach((h) => { finalHtml = finalHtml.replace(h.phrase, `<span class="${h.className}">${h.phrase}</span>`); });
      container.innerHTML = finalHtml;
      if (highlights.length) {
        container.querySelectorAll(".ink-underline, .ink-circle").forEach((el, idx) => {
          setTimeout(() => el.classList.add("is-drawn"), 180 + idx * 340);
        });
      }
      if (typeof onComplete === "function") onComplete();
    }
  }
  state.activeTextTimers.set(container, requestAnimationFrame(frame));
}

/* =========================================================
   9. CORTINA LUMINOSA DE REVELADO PARA FOTOS (BRAILLE HD ⇄ FOTO REAL)
   ========================================================= */
function togglePhotoCurtainReveal(frameEl, showReal, isTv = false) {
  const realImg = frameEl.querySelector(".real-photo-layer");
  const bar = frameEl.querySelector(".reveal-curtain-bar");
  if (!realImg || !bar) return;

  const rect = frameEl.getBoundingClientRect();
  const proxy = { pct: showReal ? 100 : 0 };
  const targetPct = showReal ? 0 : 100;

  gsap.killTweensOf(bar);
  gsap.set(bar, { opacity: 1, top: `${100 - proxy.pct}%` });

  gsap.to(proxy, {
    pct: targetPct,
    duration: 0.72,
    ease: "power2.inOut",
    onUpdate: () => {
      realImg.style.clipPath = `inset(0 0 ${proxy.pct.toFixed(1)}% 0)`;
      const barTop = 100 - proxy.pct;
      bar.style.top = `${barTop.toFixed(1)}%`;
      if (Math.random() < 0.4) {
        const sx = rect.left + Math.random() * rect.width;
        const sy = rect.top + (barTop / 100) * rect.height;
        spawnCurtainSpark(sx, sy, isTv);
      }
    },
    onComplete: () => {
      gsap.to(bar, { opacity: 0, duration: 0.25 });
    }
  });
}

function spawnCurtainSpark(x, y, isTv) {
  state.trailParticles.push({
    x, y,
    vx: (Math.random() - 0.5) * 1.1,
    vy: (Math.random() - 0.5) * 1.1 - 0.3,
    char: Math.random() < 0.5 ? "✦" : "░",
    life: 1,
    decay: 0.045,
    color: isTv ? (Math.random() < 0.5 ? "#ff4fa3" : "#7aa2ff") : "#ebcc75"
  });
  ensureFxLoop();
}

/* =========================================================
   10. EMPALME CONTINUO DE PARTÍCULAS + ESTELA FÓSFORO
   ========================================================= */
function resizeFxCanvas() {
  els.fxCanvas.width = window.innerWidth;
  els.fxCanvas.height = window.innerHeight;
}

function ensureFxLoop() {
  if (!state.fxLoopRunning) { state.fxLoopRunning = true; runFxLoop(); }
}

function materializeElementSeamless(el, options = {}) {
  const { palette = ["#ebcc75", "#e6d2ad", "#b83347"], density = 18, formDuration = 0.72, dissolveDuration = 0.55, includeCross = false, onSolidify = null, onDone = null } = options;
  const rect = el.getBoundingClientRect();
  const top = Math.max(8, rect.top), bottom = Math.min(window.innerHeight - 8, rect.bottom), vh = bottom - top;
  if (rect.width < 4 || vh < 12) {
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
  const ws = Math.max(6, Math.round(density)), hs = Math.max(5, Math.round((vh / Math.max(1, rect.width)) * density));
  addLine(rect.left, top, rect.right, top, ws); addLine(rect.right, top, rect.right, bottom, hs);
  addLine(rect.right, bottom, rect.left, bottom, ws); addLine(rect.left, bottom, rect.left, top, hs);
  if (includeCross) { addLine(rect.left, top, rect.right, bottom, Math.round(density * 0.7)); addLine(rect.right, top, rect.left, bottom, Math.round(density * 0.7)); }

  const particles = pts.map((pt) => {
    const a = Math.random() * Math.PI * 2, sp = 22 + Math.random() * 52;
    return { sx: pt.tx + Math.cos(a) * sp, sy: pt.ty + Math.sin(a) * sp, tx: pt.tx, ty: pt.ty, vx: (Math.random() - 0.5) * 3.6, vy: (Math.random() - 0.5) * 3.6 - 0.6, char: ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)], color: palette[Math.floor(Math.random() * palette.length)] };
  });

  const wf = { particles, rect: { left: rect.left, right: rect.right, width: rect.width, top, bottom }, t: 0, dissolve: 0, scanY: top, scanColor: palette[0], done: false };
  state.wireframes.push(wf);
  ensureFxLoop();

  const tl = gsap.timeline({ onComplete: () => { wf.done = true; if (onDone) onDone(); } });
  tl.to(wf, { t: 1, duration: formDuration, ease: "power2.inOut" })
    .to(wf, { scanY: bottom, duration: formDuration * 0.85, ease: "sine.inOut" }, formDuration * 0.15)
    .call(() => { if (onSolidify) onSolidify(); }, null, `-=${formDuration * 0.25}`)
    .to(el, { opacity: 1, duration: dissolveDuration, ease: "power2.out" }, `<`)
    .to(wf, { dissolve: 1, duration: dissolveDuration, ease: "power2.out" }, `<0.06`);
}

function spawnMagicTrail(x, y) {
  const now = performance.now();
  if (now - state.lastTrailTime < 36) return;
  state.lastTrailTime = now;
  const palette = state.sideBMode ? ["#ff4fa3", "#ff99cc", "#7aa2ff", "#ffffff"] : ["#ebcc75", "#f6d98c", "#fff6d6", "#d89a42"];
  for (let i = 0; i < 2; i++) {
    state.trailParticles.push({
      x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 0.7, vy: -0.4 - Math.random() * 0.8,
      char: PHOSPHOR_RAMP[Math.floor(Math.random() * PHOSPHOR_RAMP.length)],
      life: 1, decay: 0.03 + Math.random() * 0.02, color: palette[Math.floor(Math.random() * palette.length)]
    });
  }
  ensureFxLoop();
}

function runFxLoop() {
  const ctx = els.fxCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.fxCanvas.width, els.fxCanvas.height);
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.font = '11px "JetBrains Mono", monospace';

  for (let w = state.wireframes.length - 1; w >= 0; w--) {
    const wf = state.wireframes[w];
    if (wf.done) { state.wireframes.splice(w, 1); continue; }
    const ease = 1 - Math.pow(1 - wf.t, 3);
    for (let i = 0; i < wf.particles.length; i++) {
      const p = wf.particles[i];
      let cx = p.sx + (p.tx - p.sx) * ease, cy = p.sy + (p.ty - p.sy) * ease;
      if (wf.dissolve > 0) { cx += p.vx * wf.dissolve * 16; cy += p.vy * wf.dissolve * 16; }
      if (Math.random() < 0.1 && wf.t < 0.9) p.char = ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)];
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, (0.35 + ease * 0.65) * (1 - wf.dissolve));
      ctx.fillText(p.char, cx, cy);
    }
    if (wf.t > 0.15 && wf.dissolve < 0.35) {
      const g = ctx.createLinearGradient(wf.rect.left, wf.scanY, wf.rect.right, wf.scanY);
      g.addColorStop(0, "rgba(235, 204, 117, 0)"); g.addColorStop(0.5, wf.scanColor); g.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.globalAlpha = Math.max(0, 0.72 * (1 - wf.dissolve * 2.8));
      ctx.fillStyle = g; ctx.fillRect(wf.rect.left, wf.scanY, wf.rect.width, 2);
    }
  }

  for (let i = state.trailParticles.length - 1; i >= 0; i--) {
    const t = state.trailParticles[i];
    t.x += t.vx; t.y += t.vy; t.life -= t.decay;
    if (t.life <= 0) { state.trailParticles.splice(i, 1); continue; }
    ctx.fillStyle = t.color; ctx.globalAlpha = t.life * 0.85;
    ctx.fillText(t.char, t.x, t.y);
  }

  for (let s = state.fxStars.length - 1; s >= 0; s--) {
    const st = state.fxStars[s];
    st.x += st.vx; st.y += st.vy; st.life -= st.decay;
    if (st.life <= 0) { state.fxStars.splice(s, 1); continue; }
    const tailX = st.x - (st.vx / 9) * st.len, tailY = st.y - (st.vy / 9) * st.len;
    const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
    grad.addColorStop(0, `rgba(255, 255, 255, ${st.life})`);
    grad.addColorStop(0.35, `rgba(255, 95, 180, ${st.life * 0.9})`);
    grad.addColorStop(0.75, `rgba(110, 160, 255, ${st.life * 0.65})`);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.save();
    ctx.strokeStyle = grad; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(tailX, tailY); ctx.stroke();
    ctx.fillStyle = `rgba(255, 255, 255, ${st.life})`;
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText("✦", st.x, st.y);
    ctx.restore();
  }

  ctx.globalAlpha = 1;
  if (state.wireframes.length > 0 || state.trailParticles.length > 0 || state.fxStars.length > 0) requestAnimationFrame(runFxLoop);
  else state.fxLoopRunning = false;
}

/* =========================================================
   11. AUDIO + WEB AUDIO FFT + GIROSCOPIO
   ========================================================= */
function initAudioAnalyser() {
  if (state.audioCtx) { if (state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {}); return; }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx(), analyser = ctx.createAnalyser();
    analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.82;
    ctx.createMediaElementSource(els.audioCarta).connect(analyser);
    ctx.createMediaElementSource(els.audioDeseo).connect(analyser);
    analyser.connect(ctx.destination);
    state.audioCtx = ctx; state.analyser = analyser; state.freqData = new Uint8Array(analyser.frequencyBinCount);
  } catch (_) { state.analyser = null; }
}

function sampleAudioEnergy(tMs) {
  let raw = 0;
  if (state.analyser && state.freqData && !state.isPaused && state.opened) {
    state.analyser.getByteFrequencyData(state.freqData);
    let sum = 0; const bins = Math.min(18, state.freqData.length);
    for (let i = 0; i < bins; i++) sum += state.freqData[i];
    raw = sum / (bins * 255);
  }
  if (raw < 0.01 && !state.isPaused && state.opened) raw = 0.14 + Math.sin(tMs * 0.0032) * 0.08 + Math.sin(tMs * 0.0071) * 0.05;
  state.audioEnergy += (raw - state.audioEnergy) * 0.16;
  document.documentElement.style.setProperty("--beat", state.audioEnergy.toFixed(3));
  return state.audioEnergy;
}

function startInitialAudio() {
  initAudioAnalyser();
  els.musicToggle.hidden = false;
  els.npTrack.textContent = CONFIG.trackNames.track1;
  gsap.fromTo(els.musicToggle, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
  els.audioCarta.volume = 0;
  const p = els.audioCarta.play();
  if (p && typeof p.then === "function") {
    p.then(() => { state.isPaused = false; updateMusicButtonUI(); gsap.to(els.audioCarta, { volume: CONFIG.targetVolume, duration: CONFIG.fadeInSeconds, ease: "power2.out" }); })
     .catch(() => { state.isPaused = true; updateMusicButtonUI(); });
  }
}

function crossfadeToWishAudio() {
  if (state.activeAudio === els.audioDeseo) return;
  const out = els.audioCarta, inc = els.audioDeseo;
  state.activeAudio = inc;
  els.musicToggle.classList.add("is-side-b");
  gsap.to(els.npTrack, { opacity: 0, y: -4, duration: 0.25, onComplete: () => { els.npTrack.textContent = CONFIG.trackNames.track2; gsap.fromTo(els.npTrack, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.35 }); } });
  if (state.isPaused) { out.pause(); inc.volume = CONFIG.targetVolume; return; }
  inc.volume = 0;
  const p = inc.play();
  if (p && typeof p.then === "function") {
    p.then(() => {
      gsap.to(out, { volume: 0, duration: CONFIG.crossfadeSeconds, ease: "power2.inOut", onComplete: () => out.pause() });
      gsap.to(inc, { volume: CONFIG.targetVolume, duration: CONFIG.crossfadeSeconds, ease: "power2.inOut" });
    }).catch(() => {});
  }
}

function updateMusicButtonUI() {
  els.musicToggle.classList.toggle("is-playing", !state.isPaused);
  els.musicToggle.classList.toggle("is-paused", state.isPaused);
  els.musicToggle.setAttribute("aria-pressed", String(state.isPaused));
}

function toggleMusic() {
  if (!state.activeAudio) return;
  if (state.isPaused) {
    state.isPaused = false;
    if (state.audioCtx && state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {});
    state.activeAudio.play().catch(() => {});
    gsap.to(state.activeAudio, { volume: CONFIG.targetVolume, duration: 0.6 });
  } else {
    state.isPaused = true;
    gsap.to(state.activeAudio, { volume: 0, duration: 0.45, onComplete: () => state.activeAudio.pause() });
  }
  updateMusicButtonUI();
}

function enableGyroTilt() {
  if (state.gyroEnabled) return;
  const attach = () => {
    state.gyroEnabled = true;
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma == null || e.beta == null) return;
      applySheenOnly(Math.max(-25, Math.min(25, e.gamma)) / 25, Math.max(-25, Math.min(25, e.beta - 42)) / 25);
    }, { passive: true });
  };
  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
    DeviceOrientationEvent.requestPermission().then((r) => { if (r === "granted") attach(); }).catch(() => {});
  } else if (typeof DeviceOrientationEvent !== "undefined") attach();
}

function applySheenOnly(nx, ny) {
  state.tiltX += (nx - state.tiltX) * 0.14;
  state.tiltY += (ny - state.tiltY) * 0.14;
  const sx = `${(50 + state.tiltX * 26).toFixed(1)}%`, sy = `${(50 + state.tiltY * 26).toFixed(1)}%`;
  if (els.letterSheen && !els.letterPanel.hidden) { els.letterSheen.style.setProperty("--sx", sx); els.letterSheen.style.setProperty("--sy", sy); }
  if (els.secretSheen && els.secretModal.classList.contains("is-open")) { els.secretSheen.style.setProperty("--sx", sx); els.secretSheen.style.setProperty("--sy", sy); }
}

/* =========================================================
   12. FLUJO DE ESCENAS + SCROLL-REVEAL + TRANSICIÓN SIDE A -> B
   ========================================================= */
function emitGoldSparkles(x, y, count = 14) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle-particle";
    const size = 4 + Math.random() * 5;
    dot.style.width = `${size}px`; dot.style.height = `${size}px`;
    dot.style.left = `${x}px`; dot.style.top = `${y}px`;
    els.sparkleLayer.appendChild(dot);
    const a = Math.random() * Math.PI * 2, d = 24 + Math.random() * 60;
    gsap.fromTo(dot, { scale: 0.2, opacity: 1 }, { x: Math.cos(a) * d, y: Math.sin(a) * d - 14, scale: 0, opacity: 0, duration: 0.7 + Math.random() * 0.4, ease: "power2.out", onComplete: () => dot.remove() });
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
    onComplete: () => gsap.to(pill, { opacity: 0, y: -62, duration: 0.9, delay: 0.65, onComplete: () => pill.remove() })
  });
}

function setupScrollReveal() {
  if (typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el === els.signatureBlock) {
        if (state.letterCompleted) triggerNoxSignatureIfReady();
      } else {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" });
      }
      io.unobserve(el);
    });
  }, { threshold: 0.22 });

  io.observe(els.hiddenNotes);
  io.observe(els.tactileStamps);
  io.observe(els.signatureBlock);
}

function openLetterScene() {
  els.letterPanel.hidden = false;
  els.letterPanel.style.opacity = "0";
  els.letterText.innerHTML = "";
  setupScrollReveal();

  materializeElementSeamless(els.letterPanel, {
    palette: ["#ebcc75", "#5ba36c", "#e05368"],
    density: 24, formDuration: 0.88, dissolveDuration: 0.62, includeCross: true,
    onSolidify: () => {
      haptic(14); SFX.paperUnfold();
      startInteractiveBotanical();
      animateAnieerxMagnetic(() => {
        animatePhosphorTextFormation(els.letterText, CONFIG.letterMessage, {
          charsPerSecond: 58, waveWidth: 11, isTv: false, highlights: CONFIG.highlights,
          onComplete: () => {
            state.letterCompleted = true;
            gsap.to(els.hiddenNotes, { opacity: 1, y: 0, duration: 0.6 });
            gsap.to(els.tactileStamps, { opacity: 1, y: 0, duration: 0.6, delay: 0.15 });
            setTimeout(() => {
              if (!state.signatureStarted) {
                const r = els.signatureBlock.getBoundingClientRect();
                if (r.top < window.innerHeight + 60) {
                  triggerNoxSignatureIfReady();
                } else {
                  els.signatureBlock.scrollIntoView({ behavior: "smooth", block: "center" });
                  setTimeout(() => triggerNoxSignatureIfReady(), 450);
                }
              }
            }, 350);
          }
        });
      });
    }
  });
}

function openAlbumModal() {
  const r = els.albumBtn.getBoundingClientRect();
  emitGoldSparkles(r.left + r.width / 2, r.top + r.height / 2, 18);
  haptic([12, 20, 14]); SFX.paperUnfold();

  els.albumQuote.innerHTML = "";
  gsap.set(".ascii-photo-tile", { opacity: 0 });
  els.albumModal.classList.add("is-open");
  els.albumModal.setAttribute("aria-hidden", "false");
  els.albumScrollWrap.scrollTop = 0;
  els.albumCard.style.opacity = "0";
  document.body.style.overflow = "hidden";

  gsap.to(els.albumModal, { opacity: 1, duration: 0.38 });
  materializeElementSeamless(els.albumCard, {
    palette: ["#ebcc75", "#5ba36c", "#e05368"],
    density: 20, formDuration: 0.72, dissolveDuration: 0.55, includeCross: true,
    onSolidify: () => {
      animatePhosphorTextFormation(els.albumQuote, CONFIG.albumQuote, { charsPerSecond: 62, waveWidth: 10 });
      document.querySelectorAll(".ascii-photo-tile").forEach((tile, idx) => {
        setTimeout(() => {
          materializeElementSeamless(tile, { palette: ["#ebcc75", "#e6d2ad"], density: 11, formDuration: 0.45, dissolveDuration: 0.38 });
        }, 180 + idx * 170);
      });
    }
  });
}

function closeAlbumModal() {
  cancelPhosphorText(els.albumQuote);
  gsap.to(els.albumCard, { opacity: 0, y: 12, duration: 0.25 });
  gsap.to(els.albumModal, {
    opacity: 0, duration: 0.3,
    onComplete: () => { els.albumModal.classList.remove("is-open"); els.albumModal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; gsap.set(els.albumCard, { y: 0 }); }
  });
}

function openSecretWish() {
  const r = els.wishBtn.getBoundingClientRect();
  emitGoldSparkles(r.left + r.width / 2, r.top + r.height / 2, 24);
  haptic([16, 24, 22]); SFX.chime(784);

  const isFirstSideB = !state.wishTriggered;
  state.sideBMode = true;
  if (isFirstSideB) {
    state.wishTriggered = true;
    crossfadeToWishAudio();
  }

  const revealSideBModal = () => {
    cancelPhosphorText(els.tvQuoteTop); cancelPhosphorText(els.spotifyNote); cancelPhosphorText(els.secretMessage);
    els.tvQuoteTop.innerHTML = ""; els.spotifyNote.innerHTML = ""; els.secretMessage.innerHTML = "";
    gsap.set(els.tvFooterNote, { opacity: 0, y: 10 });
    gsap.set(".polaroid-flip-scene, .mini-player, .spotify-match-card", { opacity: 0, y: 14 });

    els.secretModal.classList.add("is-open");
    els.secretModal.setAttribute("aria-hidden", "false");
    els.secretScrollWrap.scrollTop = 0;
    els.secretCard.style.opacity = "0";
    document.body.style.overflow = "hidden";

    gsap.to(els.secretModal, { opacity: 1, duration: 0.38 });
    startAsciiVinylLoop();

    materializeElementSeamless(els.secretCard, {
      palette: ["#ff4fa3", "#7aa2ff", "#ebcc75"],
      density: 22, formDuration: 0.78, dissolveDuration: 0.58, includeCross: true,
      onSolidify: () => {
        animatePhosphorTextFormation(els.tvQuoteTop, CONFIG.tvQuoteTop, { charsPerSecond: 58, waveWidth: 9, isTv: true });
        gsap.to(".polaroid-flip-scene, .mini-player, .spotify-match-card", { opacity: 1, y: 0, duration: 0.65, stagger: 0.14, ease: "power3.out", clearProps: "transform" });
        setTimeout(() => animatePhosphorTextFormation(els.spotifyNote, CONFIG.spotifyNote, { charsPerSecond: 64, waveWidth: 9, isTv: true }), 280);
        setTimeout(() => {
          animatePhosphorTextFormation(els.secretMessage, CONFIG.secretWishMessage, {
            charsPerSecond: 56, waveWidth: 12, isTv: true,
            onComplete: () => gsap.to(els.tvFooterNote, { opacity: 1, y: 0, duration: 0.75 })
          });
        }, 480);
      }
    });
  };

  // Transición cinematográfica Side A -> Side B (cassette neón)
  if (isFirstSideB && els.cassetteOverlay) {
    const tl = gsap.timeline();
    tl.to(els.cassetteOverlay, { opacity: 1, duration: 0.25, ease: "power2.out" })
      .fromTo(".cassette-box", { scale: 0.9, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.4)" }, "<")
      .to(els.cassetteOverlay, {
        opacity: 0, duration: 0.35, delay: 0.52, ease: "power2.in",
        onStart: revealSideBModal
      });
  } else {
    revealSideBModal();
  }
}

function closeSecretWish() {
  state.sideBMode = false;
  cancelPhosphorText(els.tvQuoteTop); cancelPhosphorText(els.spotifyNote); cancelPhosphorText(els.secretMessage);
  gsap.to(els.secretCard, { opacity: 0, y: 14, duration: 0.28 });
  gsap.to(els.secretModal, {
    opacity: 0, duration: 0.32,
    onComplete: () => { els.secretModal.classList.remove("is-open"); els.secretModal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; gsap.set(els.secretCard, { y: 0 }); }
  });
}

/* =========================================================
   13. INTERACCIONES (NOTAS, ESTAMPILLAS, CORTINA DE FOTOS, LIGHTBOX)
   ========================================================= */
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function bindInteractions() {
  document.querySelectorAll(".note-seal").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      const idx = Number(btn.dataset.note);
      document.querySelectorAll(".note-seal").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      els.noteRevealBox.hidden = false;
      els.noteRevealBox.style.opacity = "0";
      els.noteRevealBox.innerHTML = "";
      materializeElementSeamless(els.noteRevealBox, {
        palette: ["#ebcc75", "#e05368"], density: 16, formDuration: 0.38, dissolveDuration: 0.35,
        onSolidify: () => animatePhosphorTextFormation(els.noteRevealBox, `“${CONFIG.hiddenNotes[idx]}”`, { charsPerSecond: 64, waveWidth: 10 })
      });
      emitGoldSparkles(evt.clientX || btn.getBoundingClientRect().left + 30, evt.clientY || btn.getBoundingClientRect().top, 12);
      haptic(12); SFX.chime(600 + idx * 90);
    });
  });

  document.querySelectorAll(".tactile-stamp, .tactile-stamp-tv").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      const r = btn.getBoundingClientRect();
      const x = evt.clientX || r.left + r.width / 2, y = evt.clientY || r.top + r.height / 2;
      const isTv = btn.classList.contains("tactile-stamp-tv");
      gsap.fromTo(btn, { scale: 0.86 }, { scale: 1, duration: 0.4, ease: "elastic.out(1.2, 0.45)" });
      spawnFloatingPhrase(x, y, btn.dataset.phrase || "siempre tú ♡", isTv);
      emitGoldSparkles(x, y, 12); haptic(10); SFX.chime(isTv ? 840 : 680);
    });
  });

  // Botón "✦ estrella fugaz" en Lovers Rock
  if (els.wishStarBtn) {
    els.wishStarBtn.addEventListener("click", () => {
      if (typeof window.launchWishStar === "function") window.launchWishStar();
    });
  }

  // Tocar cada foto del álbum revela con cortina luminosa; botón ⤢ abre Lightbox
  document.querySelectorAll(".ascii-photo-tile").forEach((tile) => {
    const tag = tile.querySelector(".tile-mode-tag");
    const frame = tile.querySelector(".photo-dual-frame");
    const zoomBtn = tile.querySelector(".tile-zoom-btn");
    tile.addEventListener("click", (evt) => {
      if (evt.target === zoomBtn) return;
      const showing = tile.classList.toggle("show-real");
      togglePhotoCurtainReveal(frame, showing, false);
      if (tag) tag.textContent = showing ? "FOTO" : "✦";
      haptic(10); SFX.chime(showing ? 820 : 640);
    });
    zoomBtn.addEventListener("click", (evt) => {
      evt.stopPropagation();
      openLightbox(tile.dataset.img, tile.dataset.caption, false);
    });
  });

  document.querySelectorAll(".ascii-sticker-btn").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      const r = btn.getBoundingClientRect();
      emitGoldSparkles(evt.clientX || r.left + r.width / 2, evt.clientY || r.top + r.height / 2, 12);
      spawnFloatingPhrase(evt.clientX || r.left + r.width / 2, evt.clientY || r.top, btn.dataset.caption || "✦", false);
      haptic(10); SFX.chime(760);
    });
  });

  // Polaroid Roblox: clic voltea 3D; botón abajo revela con cortina neón
  const togglePolaroid = (evt) => {
    const flipped = els.robloxPolaroid.classList.toggle("is-flipped");
    els.robloxPolaroid.setAttribute("aria-pressed", String(flipped));
    const r = els.robloxPolaroid.getBoundingClientRect();
    emitGoldSparkles(evt && evt.clientX ? evt.clientX : r.left + r.width / 2, evt && evt.clientY ? evt.clientY : r.top + r.height / 2, 14);
    haptic(12); SFX.paperUnfold();
  };
  els.robloxPolaroid.addEventListener("click", togglePolaroid);
  els.robloxModeBtn.addEventListener("click", () => {
    const showing = els.robloxPolaroid.classList.toggle("show-real");
    togglePhotoCurtainReveal(els.robloxPolaroid.querySelector(".roblox-img-box"), showing, true);
    els.robloxModeBtn.textContent = showing ? "[ volver al efecto ]" : "[ revelar foto real ]";
    haptic(10); SFX.chime(showing ? 840 : 660);
  });

  document.querySelector(".spotify-match-btn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    openLightbox(btn.dataset.img, btn.dataset.caption, false);
  });

  function openLightbox(src, caption, startBraille = false) {
    state.lightboxSrc = src;
    state.lightboxShowingBraille = startBraille;
    els.lightboxImg.src = src;
    els.lightboxCaption.textContent = caption || "";
    syncLightboxMode();
    els.photoLightbox.classList.add("is-open");
    els.photoLightbox.setAttribute("aria-hidden", "false");
    haptic(10); SFX.paperUnfold();
    gsap.to(els.photoLightbox, { opacity: 1, duration: 0.35 });
    gsap.fromTo(els.lightboxFrame, { scale: 0.88, y: 16 }, { scale: 1, y: 0, duration: 0.42, ease: "back.out(1.4)" });
  }

  function syncLightboxMode() {
    if (state.lightboxShowingBraille) {
      els.lightboxImg.hidden = true;
      els.lightboxAscii.hidden = false;
      const ratio = (els.lightboxImg.naturalWidth && els.lightboxImg.naturalHeight)
        ? els.lightboxImg.naturalHeight / els.lightboxImg.naturalWidth
        : 1.15;
      els.lightboxAscii.width = 360;
      els.lightboxAscii.height = Math.min(540, Math.max(240, Math.round(360 * ratio)));
      renderImageToBrailleCanvas(els.lightboxAscii, state.lightboxSrc, 50, { bg: "#090708", boost: 1.25 });
      els.lightboxToggleMode.textContent = "[ ver foto original ]";
    } else {
      els.lightboxImg.hidden = false;
      els.lightboxAscii.hidden = true;
      els.lightboxToggleMode.textContent = "[ ver retrato luminoso ]";
    }
  }

  els.lightboxToggleMode.addEventListener("click", () => {
    state.lightboxShowingBraille = !state.lightboxShowingBraille;
    syncLightboxMode();
    haptic(10); SFX.chime(740);
  });

  function closeLightbox() {
    gsap.to(els.lightboxFrame, { scale: 0.9, y: 12, duration: 0.25 });
    gsap.to(els.photoLightbox, {
      opacity: 0, duration: 0.28,
      onComplete: () => { els.photoLightbox.classList.remove("is-open"); els.photoLightbox.setAttribute("aria-hidden", "true"); }
    });
  }

  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightboxBackdrop.addEventListener("click", closeLightbox);

  els.noxFireCanvas.addEventListener("click", reigniteNoxAsciiFire);
  els.vinylCanvas.addEventListener("click", () => { haptic(10); toggleMusic(); });

  els.audioDeseo.addEventListener("timeupdate", () => {
    if (!els.audioDeseo.duration || !els.playerProgress) return;
    els.playerProgress.style.width = `${((els.audioDeseo.currentTime / els.audioDeseo.duration) * 100).toFixed(1)}%`;
    if (els.playerTimes.length >= 2) {
      els.playerTimes[0].textContent = formatTime(els.audioDeseo.currentTime);
      els.playerTimes[1].textContent = formatTime(els.audioDeseo.duration);
    }
  });
}

function init() {
  resizeFxCanvas();
  window.addEventListener("resize", resizeFxCanvas);

  startNocturnalSky();
  hydrateAllBrailleImages();
  runAsciiEnvelopeScene();
  bindInteractions();

  els.musicToggle.addEventListener("click", toggleMusic);
  els.albumBtn.addEventListener("click", openAlbumModal);
  els.albumClose.addEventListener("click", closeAlbumModal);
  els.albumScrollWrap.addEventListener("click", (e) => { if (e.target === els.albumScrollWrap) closeAlbumModal(); });

  els.wishBtn.addEventListener("click", openSecretWish);
  els.secretClose.addEventListener("click", closeSecretWish);
  els.secretScrollWrap.addEventListener("click", (e) => { if (e.target === els.secretScrollWrap) closeSecretWish(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (els.photoLightbox.classList.contains("is-open")) els.lightboxClose.click();
      else if (els.albumModal.classList.contains("is-open")) closeAlbumModal();
      else if (els.secretModal.classList.contains("is-open")) closeSecretWish();
    }
  });
}

window.addEventListener("DOMContentLoaded", init);
