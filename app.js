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
  skyCanvas: document.getElementById("sky-canvas"),
  fxCanvas: document.getElementById("fx-canvas"),
  envelopeScene: document.getElementById("envelope-scene"),
  envelopeHint: document.getElementById("envelope-hint"),
  envelopeCanvas: document.getElementById("envelope-ascii-canvas"),
  codeTerminal: document.getElementById("code-terminal"),
  terminalBody: document.getElementById("terminal-body"),
  letterPanel: document.getElementById("letter-panel"),
  letterSheen: document.getElementById("letter-sheen"),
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
  vinylCanvas: document.getElementById("vinyl-ascii-canvas"),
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
  nextStarAt: 3200,
  wireframes: [],
  trailParticles: [],
  fxLoopRunning: false,
  lastTrailTime: 0,
  activeAsciiTimers: new Map(),
  signatureDone: false,
  noxDrawnPoints: [],
  noxFireParticles: [],
  noxLoopRunning: false,
  vinylAngle: 0,
  vinylLoopRunning: false,
  lightboxSrc: "",
  lightboxShowingAscii: false
};

const ASCII_RAMP = " .:-=+*#%@";
const ASCII_GLYPHS = [".", ":", "+", "*", "0", "1", "✦", "#"];
const FIRE_CHARS = ["@", "#", "%", "*", "+", "^", ":", ".", "·"];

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
   1. CONVERTIDOR EN VIVO DE FOTOS & STICKERS A ARTE ASCII A COLOR
   ========================================================= */
function renderImageToAsciiCanvas(canvas, imgSrc, cols = 48, options = {}) {
  const { bg = "#090708", boost = 1.18, tintTv = false } = options;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const W = canvas.width;
    const H = canvas.height;
    const ctx = canvas.getContext("2d");
    const cellW = W / cols;
    const cellH = cellW * 1.52;
    const rows = Math.max(8, Math.floor(H / cellH));

    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const octx = off.getContext("2d", { willReadFrequently: true });

    // Fit mode: 'contain' para stickers transparentes (sin cortar orejas), 'cover' para fotos
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    let dx = 0, dy = 0, dw = cols, dh = rows;
    const imgRatio = img.width / img.height;
    const boxRatio = cols / (rows * 1.52);
    if (bg === "transparent") {
      if (imgRatio > boxRatio) {
        dh = Math.max(1, Math.round(cols / (imgRatio * 1.52)));
        dy = Math.floor((rows - dh) / 2);
      } else {
        dw = Math.max(1, Math.round(rows * 1.52 * imgRatio));
        dx = Math.floor((cols - dw) / 2);
      }
    } else if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = (img.height - sh) * 0.22;
    }
    octx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    const pixels = octx.getImageData(0, 0, cols, rows).data;

    ctx.clearRect(0, 0, W, H);
    if (bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.font = `600 ${Math.max(5.5, cellH * 0.92).toFixed(1)}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = (r * cols + c) * 4;
        const a = pixels[idx + 3];
        if (a < 45) continue;
        let R = pixels[idx], G = pixels[idx + 1], B = pixels[idx + 2];
        const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
        const rampIdx = Math.min(ASCII_RAMP.length - 1, Math.max(1, Math.floor(lum * ASCII_RAMP.length)));
        const ch = ASCII_RAMP[rampIdx];

        if (tintTv) {
          R = Math.min(255, Math.round(R * 1.1 + 24));
          G = Math.min(255, Math.round(G * 0.85 + 10));
          B = Math.min(255, Math.round(B * 1.15 + 32));
        } else {
          R = Math.min(255, Math.round(R * boost + 12));
          G = Math.min(255, Math.round(G * boost + 10));
          B = Math.min(255, Math.round(B * boost + 6));
        }

        ctx.fillStyle = `rgba(${R},${G},${B},${(a / 255).toFixed(2)})`;
        ctx.fillText(ch, (c + 0.5) * cellW, (r + 0.5) * cellH);
      }
    }
  };
  img.src = imgSrc;
}

function hydrateAllAsciiImages() {
  document.querySelectorAll(".ascii-thumb-canvas").forEach((cv) => {
    renderImageToAsciiCanvas(cv, cv.dataset.src, Number(cv.dataset.cols) || 24, { bg: "transparent", boost: 1.15 });
  });
  document.querySelectorAll(".ascii-photo-canvas").forEach((cv) => {
    const isTv = cv.id === "roblox-ascii-canvas" || cv.id === "spotify-ascii-canvas";
    renderImageToAsciiCanvas(cv, cv.dataset.src, Number(cv.dataset.cols) || 50, {
      bg: isTv ? "#09060e" : "#0b0807",
      boost: 1.22,
      tintTv: cv.id === "roblox-ascii-canvas"
    });
  });
}

/* =========================================================
   2. CIELO INVERNAL NOCTURNO 100% ASCII (NIEVE + LUNA + PINOS + RIPPLES)
   ========================================================= */
function startAsciiNightSky() {
  const canvas = els.skyCanvas;
  const ctx = canvas.getContext("2d");
  const snowChars = [".", "·", ":", "+", "*", "°", "✦"];
  let w = 0, h = 0, flakes = [];

  const pinePattern = [
    "     ^     ",
    "    /^\\    ",
    "   /*o*\\   ",
    "  /^*^*^\\  ",
    " /*o*^*o*\\ ",
    "    |||    "
  ];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(150, Math.max(75, Math.floor((w * h) / 11500)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vy: 0.25 + Math.random() * 0.55, vx: (Math.random() - 0.5) * 0.24,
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

  function spawnShootingStar() {
    const startX = Math.random() * w * 0.75 + w * 0.1, startY = Math.random() * h * 0.35;
    const speed = 7.5 + Math.random() * 4, angle = Math.PI * (0.16 + Math.random() * 0.12);
    state.shootingStars.push({ x: startX, y: startY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, len: 80 + Math.random() * 55, life: 1, decay: 0.018 + Math.random() * 0.01 });
  }

  function loop(now) {
    const tNow = now || 0;
    const beat = sampleAudioEnergy(tNow);
    const isTv = state.sideBMode;
    ctx.clearRect(0, 0, w, h);

    // Halo cálido tipo farol (o neón rosa/azul en Side B)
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

    // Silueta sutil de pinos navideños ASCII en el horizonte inferior
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const treeCount = Math.max(3, Math.floor(w / 170));
    for (let t = 0; t < treeCount; t++) {
      const tx = ((t + 0.5) / treeCount) * w;
      const baseY = h - 74;
      ctx.fillStyle = isTv ? "rgba(77, 125, 255, 0.14)" : "rgba(91, 163, 108, 0.15)";
      pinePattern.forEach((row, rIdx) => {
        ctx.fillText(row, tx, baseY + rIdx * 12);
      });
    }

    // Estrellas fugaces
    if (tNow > state.nextStarAt) { spawnShootingStar(); state.nextStarAt = tNow + 6000 + Math.random() * 4500; }
    for (let s = state.shootingStars.length - 1; s >= 0; s--) {
      const st = state.shootingStars[s];
      st.x += st.vx; st.y += st.vy; st.life -= st.decay;
      if (st.life <= 0) { state.shootingStars.splice(s, 1); continue; }
      const tailX = st.x - (st.vx / 9) * st.len, tailY = st.y - (st.vy / 9) * st.len;
      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 250, 232, ${st.life})`);
      grad.addColorStop(0.4, isTv ? `rgba(255, 120, 195, ${st.life * 0.7})` : `rgba(235, 204, 117, ${st.life * 0.7})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save();
      ctx.strokeStyle = grad; ctx.lineWidth = 1.8; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(tailX, tailY); ctx.stroke();
      ctx.restore();
    }

    // Ondas expansivas (ripples)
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

    // Nieve y estrellas ASCII
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += 0.02 + beat * 0.018;
      f.y += f.vy * (isTv ? 1.35 : 1);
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
   3. ACTO 1: SOBRE 100% ASCII INTERACTIVO + APERTURA EN ASCII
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
        color, kind, char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)]
      });
    }
  }

  // Marco exterior del sobre
  addSeg(left, top, right, top, 38, "#e6d2ad");
  addSeg(right, top, right, bottom, 22, "#d4bc92");
  addSeg(right, bottom, left, bottom, 38, "#bfa274");
  addSeg(left, bottom, left, top, 22, "#d4bc92");
  // Pliegues inferiores
  addSeg(left, bottom, midX - 24, midY - 4, 16, "#9c825a");
  addSeg(right, bottom, midX + 24, midY - 4, 16, "#9c825a");
  // Solapa superior (se anima abriéndose hacia arriba!)
  addSeg(left, top, midX, midY, 24, "#ebcc75", "flap");
  addSeg(right, top, midX, midY, 24, "#ebcc75", "flap");

  // Sello de lacre borgoña ASCII en el centro
  const sealPts = [];
  for (let r = 6; r <= 24; r += 6) {
    const n = Math.round(r * 1.15);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      sealPts.push({
        tx: midX + Math.cos(a) * r,
        ty: midY + Math.sin(a) * r,
        side: Math.cos(a) < 0 ? -1 : 1,
        char: r > 18 ? "#" : "@",
        color: r > 18 ? "#8b2332" : "#d9485b"
      });
    }
  }

  const codeLines = [
    `<span class="code-comment"># 25.12 · navidad_anieerx.py</span>`,
    `<span class="code-key">SNOW</span>  = <span class="code-str">".,:+*°✦"</span>`,
    `<span class="code-key">PARA</span>  = <span class="code-str">"Anieerx ♡"</span>`,
    `<span class="code-fn">render_sobre_ascii</span>(PARA, sello=<span class="code-str">"@#"</span>)`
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

    // Relleno sutil dither del sobre una vez formado
    if (ease > 0.7) {
      const fillAlpha = (ease - 0.7) / 0.3 * 0.14;
      ctx.fillStyle = `rgba(235, 204, 117, ${fillAlpha.toFixed(3)})`;
      for (let gx = left + 16; gx < right - 10; gx += 18) {
        for (let gy = top + 14; gy < bottom - 10; gy += 16) {
          ctx.fillText(".", gx, gy + floatY);
        }
      }
    }

    // Hoja ASCII subiendo al abrir la solapa
    if (anim.letterRise > 0.01) {
      const lh = 92;
      const ly = top + 18 - anim.letterRise * 56;
      ctx.fillStyle = `rgba(240, 228, 206, ${Math.min(0.95, anim.letterRise * 1.4)})`;
      ctx.fillText("+--------------------------+", midX, ly);
      ctx.fillText("|     PARA: ANIEERX ♡      |", midX, ly + 18);
      ctx.fillText("|  .:*+=~ 25 DE DIC ~+=*:. |", midX, ly + 36);
      ctx.fillText("|  ......................  |", midX, ly + 54);
      ctx.fillText("+--------------------------+", midX, ly + lh - 20);
    }

    // Puntos del sobre y solapa animada
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      let cx = p.sx + (p.tx - p.sx) * ease;
      let cy = p.sy + (p.ty - p.sy) * ease;
      if (p.kind === "flap" && anim.flapOpen > 0) {
        const distFromTop = p.ty - top;
        cy = top + distFromTop * Math.cos(anim.flapOpen * Math.PI);
      }
      if (Math.random() < 0.05 && anim.form < 0.9) p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.35 + ease * 0.65;
      ctx.fillText(p.char, cx, cy + floatY);
    }

    // Matasellos ASCII y destinatario
    if (ease > 0.85) {
      const ta = (ease - 0.85) / 0.15;
      ctx.globalAlpha = ta * 0.78;
      ctx.fillStyle = "#b5a38c";
      ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText("[ 25·DIC ] ~~~", right - 58, top + 20 + floatY);
      ctx.fillStyle = "#f0e4ce";
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillText("PARA: ANIEERX ♡", midX, bottom - 22 + floatY);
    }

    // Sello de lacre borgoña ASCII (pulsa y se parte en 2 mitades!)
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

    // Haz de escaneo dorado durante la formación inicial
    if (anim.form > 0.15 && anim.form < 0.98) {
      const g = ctx.createLinearGradient(left, anim.scanY, right, anim.scanY);
      g.addColorStop(0, "rgba(235, 204, 117, 0)");
      g.addColorStop(0.5, "rgba(235, 204, 117, 0.78)");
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
    .to(anim, { form: 1, duration: 2.1, ease: "power2.inOut" })
    .to(anim, { scanY: bottom, duration: 1.4, ease: "sine.inOut" }, 0.45)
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
      .to(anim, { crack: 1, duration: 0.55, ease: "power2.in" }, "<")
      .to(anim, { flapOpen: 1, duration: 0.85, ease: "power2.inOut" }, "-=0.15")
      .to(anim, { letterRise: 1, duration: 0.75, ease: "power3.out" }, "-=0.25")
      .to(els.envelopeScene, {
        opacity: 0, scale: 0.94, y: 20, duration: 0.5, ease: "power2.in",
        onComplete: () => {
          anim.alive = false;
          els.envelopeScene.style.display = "none";
          openAsciiLetterScene();
        }
      });
  }

  cv.addEventListener("click", triggerOpen);
  cv.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerOpen(); } });
}

/* =========================================================
   4. CALIGRAFÍA "ANIEERX ♡" EN GLIFOS ASCII LUMINOSOS
   ========================================================= */
function animateAnieerxAscii(onComplete) {
  const cv = els.anieerxCanvas;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const pathIds = ["src-anieerx-1", "src-anieerx-2", "src-anieerx-3", "src-anieerx-4"];
  const allPts = [];
  const scaleX = W / 420, scaleY = H / 148;

  pathIds.forEach((id) => {
    const p = document.getElementById(id);
    const len = p.getTotalLength();
    const step = 4.2;
    for (let d = 0; d <= len; d += step) {
      const pt = p.getPointAtLength(d);
      allPts.push({
        x: pt.x * scaleX + 16,
        y: pt.y * scaleY,
        char: d % 12 < 4 ? "@" : d % 8 < 4 ? "#" : "*",
        color: pt.x > 296 ? "#ff5c8a" : "#ebcc75" // El corazón final brilla en rosa borgoña!
      });
    }
  });

  const proxy = { count: 0 };
  gsap.to(proxy, {
    count: allPts.length,
    duration: 2.0,
    ease: "power1.inOut",
    onUpdate: () => {
      ctx.clearRect(0, 0, W, H);
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const n = Math.floor(proxy.count);
      for (let i = 0; i < n; i++) {
        const pt = allPts[i];
        const isHead = i > n - 8;
        ctx.fillStyle = isHead ? "#ffffff" : pt.color;
        ctx.shadowColor = isHead ? "#fff4cf" : pt.color;
        ctx.shadowBlur = isHead ? 10 : 5;
        ctx.fillText(isHead ? "✦" : pt.char, pt.x, pt.y);
      }
      ctx.shadowBlur = 0;
    },
    onComplete
  });
}

/* =========================================================
   5. FIRMA "NOX" CON SIMULACIÓN REAL DE FUEGO ASCII
   ========================================================= */
function startNoxFireLoop() {
  if (state.noxLoopRunning) return;
  state.noxLoopRunning = true;
  const cv = els.noxFireCanvas;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;

  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Dibujar trazos quemados de Nox en glifos ASCII
    ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
    for (let i = 0; i < state.noxDrawnPoints.length; i++) {
      const pt = state.noxDrawnPoints[i];
      if (pt.heat > 0.08) pt.heat *= 0.975;
      const col = pt.heat > 0.55
        ? `rgba(255, 210, 90, 0.98)`
        : pt.heat > 0.22
          ? `rgba(242, 118, 34, 0.92)`
          : `rgba(225, 175, 115, 0.88)`;
      ctx.fillStyle = col;
      ctx.shadowColor = pt.heat > 0.2 ? "rgba(255, 120, 20, 0.75)" : "rgba(235, 204, 117, 0.25)";
      ctx.shadowBlur = pt.heat > 0.2 ? 8 : 3;
      ctx.fillText(pt.char, pt.x, pt.y);
    }
    ctx.shadowBlur = 0;

    // Simulación de fuego y humo hechos 100% de caracteres ASCII
    for (let i = state.noxFireParticles.length - 1; i >= 0; i--) {
      const p = state.noxFireParticles[i];
      p.x += p.vx + Math.sin(p.life * 12) * 0.35;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) { state.noxFireParticles.splice(i, 1); continue; }

      const charIdx = Math.min(FIRE_CHARS.length - 1, Math.floor((1 - p.life) * FIRE_CHARS.length));
      const ch = FIRE_CHARS[charIdx];
      let color;
      if (p.life > 0.78) color = `rgba(255, 252, 224, ${p.life})`;
      else if (p.life > 0.52) color = `rgba(255, 192, 48, ${p.life})`;
      else if (p.life > 0.28) color = `rgba(238, 86, 22, ${p.life})`;
      else color = `rgba(145, 118, 106, ${p.life * 1.4})`; // Humo ascendente de puntos

      ctx.font = `${p.size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = color;
      ctx.shadowColor = p.life > 0.3 ? "rgba(255, 120, 20, 0.85)" : "transparent";
      ctx.shadowBlur = p.life > 0.3 ? 8 : 0;
      ctx.fillText(ch, p.x, p.y);
    }
    ctx.shadowBlur = 0;

    if (state.noxFireParticles.length > 0 || !state.signatureDone) {
      requestAnimationFrame(render);
    } else {
      state.noxLoopRunning = false;
    }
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
      decay: 0.028 + Math.random() * 0.025
    });
  }
  startNoxFireLoop();
}

function animateNoxAsciiFire(onComplete) {
  if (els.signatureBlock && typeof els.signatureBlock.scrollIntoView === "function") {
    els.signatureBlock.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  state.noxDrawnPoints = [];
  state.signatureDone = false;
  const pathIds = ["src-nox-1", "src-nox-2", "src-nox-3"];
  const strokes = pathIds.map((id) => {
    const p = document.getElementById(id);
    const len = p.getTotalLength();
    const pts = [];
    for (let d = 0; d <= len; d += 3.6) {
      const pt = p.getPointAtLength(d);
      pts.push({ x: pt.x, y: pt.y, char: d % 10 < 4 ? "@" : "#", heat: 1 });
    }
    return pts;
  });

  const durations = [0.95, 0.72, 1.25];
  const tl = gsap.timeline({
    onComplete: () => {
      state.signatureDone = true;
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
  state.noxDrawnPoints.forEach((p) => { p.heat = 0.95; });
  let bursts = 0;
  const timer = setInterval(() => {
    bursts++;
    for (let k = 0; k < 6; k++) {
      const pt = state.noxDrawnPoints[Math.floor(Math.random() * state.noxDrawnPoints.length)];
      if (pt) spawnNoxAsciiFire(pt.x, pt.y, 2);
    }
    if (bursts >= 12) clearInterval(timer);
  }, 100);
}

/* =========================================================
   6. VINILO GIRATORIO 100% EN ASCII (LOVERS ROCK)
   ========================================================= */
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
    if (!state.isPaused) state.vinylAngle += 0.032 + state.audioEnergy * 0.02;

    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '8px "JetBrains Mono", monospace';

    const rings = [
      { r: 44, n: 32, ch: "#", col: "#ff4fa3" },
      { r: 34, n: 26, ch: ":", col: "#7aa2ff" },
      { r: 24, n: 18, ch: "-", col: "#ff99cc" },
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
    ctx.fillText("o", cx, cy);
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* =========================================================
   7. ANIMACIÓN DE LETRAS: DIGITALIZACIÓN ASCII -> TEXTO REAL
   ========================================================= */
function cancelAsciiText(container) {
  const prev = state.activeAsciiTimers.get(container);
  if (prev) { cancelAnimationFrame(prev); state.activeAsciiTimers.delete(container); }
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function animateAsciiTextFormation(container, fullText, options = {}) {
  const { charsPerSecond = 60, scrambleTail = 15, isTv = false, highlights = [], onComplete = null } = options;
  cancelAsciiText(container);
  container.innerHTML = "";
  const total = fullText.length, startTime = performance.now();
  const glyphClass = isTv ? "ascii-glyph-live is-tv" : "ascii-glyph-live";

  function frame(now) {
    const lockedCount = Math.min(total, Math.floor(((now - startTime) / 1000) * charsPerSecond));
    const headCount = Math.min(total, lockedCount + scrambleTail);
    const lockedPart = escapeHtml(fullText.slice(0, lockedCount));

    let scramblePart = "";
    for (let i = lockedCount; i < headCount; i++) {
      const ch = fullText[i];
      scramblePart += ch === "\n" || ch === " " ? ch : ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
    }

    if (lockedCount < total) {
      container.innerHTML = lockedPart + (scramblePart ? `<span class="${glyphClass}">${escapeHtml(scramblePart)}</span>` : "");
      state.activeAsciiTimers.set(container, requestAnimationFrame(frame));
    } else {
      state.activeAsciiTimers.delete(container);
      let finalHtml = escapeHtml(fullText);
      highlights.forEach((h) => { finalHtml = finalHtml.replace(h.phrase, `<span class="${h.className}">${h.phrase}</span>`); });
      container.innerHTML = finalHtml;
      if (highlights.length) {
        container.querySelectorAll(".ink-underline, .ink-circle").forEach((el, idx) => {
          setTimeout(() => el.classList.add("is-drawn"), 200 + idx * 360);
        });
      }
      if (typeof onComplete === "function") onComplete();
    }
  }
  state.activeAsciiTimers.set(container, requestAnimationFrame(frame));
}

/* =========================================================
   8. EMPALME CONTINUO ASCII -> TARJETA + ESTELA TÁCTIL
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
    return { sx: pt.tx + Math.cos(a) * sp, sy: pt.ty + Math.sin(a) * sp, tx: pt.tx, ty: pt.ty, vx: (Math.random() - 0.5) * 3.6, vy: (Math.random() - 0.5) * 3.6 - 0.6, char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)], color: palette[Math.floor(Math.random() * palette.length)] };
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
      char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)],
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
      if (Math.random() < 0.1 && wf.t < 0.9) p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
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
  ctx.globalAlpha = 1;
  if (state.wireframes.length > 0 || state.trailParticles.length > 0) requestAnimationFrame(runFxLoop);
  else state.fxLoopRunning = false;
}

/* =========================================================
   9. AUDIO + WEB AUDIO FFT + GIROSCOPIO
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
   10. FLUJO DE ESCENAS (ACTO 2, ÁLBUM ASCII, LOVERS ROCK)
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
    onComplete: () => gsap.to(pill, { opacity: 0, y: -62, duration: 0.85, delay: 0.55, onComplete: () => pill.remove() })
  });
}

function openAsciiLetterScene() {
  els.letterPanel.hidden = false;
  els.letterPanel.style.opacity = "0";
  els.letterText.innerHTML = "";

  materializeElementSeamless(els.letterPanel, {
    palette: ["#ebcc75", "#5ba36c", "#e05368"],
    density: 24, formDuration: 0.9, dissolveDuration: 0.65, includeCross: true,
    onSolidify: () => {
      haptic(14); SFX.paperUnfold();
      animateAnieerxAscii(() => {
        animateAsciiTextFormation(els.letterText, CONFIG.letterMessage, {
          charsPerSecond: 62, scrambleTail: 16, isTv: false, highlights: CONFIG.highlights,
          onComplete: () => {
            setTimeout(() => {
              animateNoxAsciiFire(() => {
                gsap.to(els.hiddenNotes, { opacity: 1, duration: 0.6 });
                gsap.to(els.tactileStamps, { opacity: 1, duration: 0.6, delay: 0.2 });
                els.wishCtaWrap.classList.add("is-visible");
                gsap.to(els.wishCtaWrap, { opacity: 1, y: 0, duration: 0.8, delay: 0.35, ease: "power3.out" });
              });
            }, 380);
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
      animateAsciiTextFormation(els.albumQuote, CONFIG.albumQuote, { charsPerSecond: 64, scrambleTail: 12 });
      document.querySelectorAll(".ascii-photo-tile").forEach((tile, idx) => {
        setTimeout(() => {
          materializeElementSeamless(tile, { palette: ["#ebcc75", "#e6d2ad"], density: 11, formDuration: 0.45, dissolveDuration: 0.38 });
        }, 180 + idx * 170);
      });
    }
  });
}

function closeAlbumModal() {
  cancelAsciiText(els.albumQuote);
  gsap.to(els.albumCard, { opacity: 0, y: 12, duration: 0.25 });
  gsap.to(els.albumModal, {
    opacity: 0, duration: 0.3,
    onComplete: () => { els.albumModal.classList.remove("is-open"); els.albumModal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; gsap.set(els.albumCard, { y: 0 }); }
  });
}

function openSecretWish() {
  state.sideBMode = true;
  if (!state.wishTriggered) {
    state.wishTriggered = true;
    crossfadeToWishAudio();
  }

  const r = els.wishBtn.getBoundingClientRect();
  emitGoldSparkles(r.left + r.width / 2, r.top + r.height / 2, 24);
  haptic([16, 24, 22]); SFX.chime(784);

  cancelAsciiText(els.tvQuoteTop); cancelAsciiText(els.spotifyNote); cancelAsciiText(els.secretMessage);
  els.tvQuoteTop.innerHTML = ""; els.spotifyNote.innerHTML = ""; els.secretMessage.innerHTML = "";
  gsap.set(els.tvFooterNote, { opacity: 0, y: 10 });
  gsap.set(".polaroid-flip-scene, .mini-player, .spotify-match-card", { opacity: 0, y: 14 });

  els.secretModal.classList.add("is-open");
  els.secretModal.setAttribute("aria-hidden", "false");
  els.secretScrollWrap.scrollTop = 0;
  els.secretCard.style.opacity = "0";
  document.body.style.overflow = "hidden";

  gsap.to(els.secretModal, { opacity: 1, duration: 0.4 });
  startAsciiVinylLoop();

  materializeElementSeamless(els.secretCard, {
    palette: ["#ff4fa3", "#7aa2ff", "#ebcc75"],
    density: 22, formDuration: 0.8, dissolveDuration: 0.6, includeCross: true,
    onSolidify: () => {
      animateAsciiTextFormation(els.tvQuoteTop, CONFIG.tvQuoteTop, { charsPerSecond: 60, scrambleTail: 10, isTv: true });
      gsap.to(".polaroid-flip-scene, .mini-player, .spotify-match-card", { opacity: 1, y: 0, duration: 0.65, stagger: 0.14, ease: "power3.out", clearProps: "transform" });
      setTimeout(() => animateAsciiTextFormation(els.spotifyNote, CONFIG.spotifyNote, { charsPerSecond: 68, scrambleTail: 10, isTv: true }), 300);
      setTimeout(() => {
        animateAsciiTextFormation(els.secretMessage, CONFIG.secretWishMessage, {
          charsPerSecond: 58, scrambleTail: 16, isTv: true,
          onComplete: () => gsap.to(els.tvFooterNote, { opacity: 1, y: 0, duration: 0.75 })
        });
      }, 500);
    }
  });
}

function closeSecretWish() {
  state.sideBMode = false;
  cancelAsciiText(els.tvQuoteTop); cancelAsciiText(els.spotifyNote); cancelAsciiText(els.secretMessage);
  gsap.to(els.secretCard, { opacity: 0, y: 14, duration: 0.28 });
  gsap.to(els.secretModal, {
    opacity: 0, duration: 0.32,
    onComplete: () => { els.secretModal.classList.remove("is-open"); els.secretModal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; gsap.set(els.secretCard, { y: 0 }); }
  });
}

/* =========================================================
   11. INTERACCIONES (NOTAS, ESTAMPILLAS, FOTOS ASCII⇄REAL, LIGHTBOX)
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
        onSolidify: () => animateAsciiTextFormation(els.noteRevealBox, `“${CONFIG.hiddenNotes[idx]}”`, { charsPerSecond: 68, scrambleTail: 12 })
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

  // Tocar cada foto del álbum alterna ASCII ⇄ Foto Real; botón ⤢ abre Lightbox
  document.querySelectorAll(".ascii-photo-tile").forEach((tile) => {
    const tag = tile.querySelector(".tile-mode-tag");
    const zoomBtn = tile.querySelector(".tile-zoom-btn");
    tile.addEventListener("click", (evt) => {
      if (evt.target === zoomBtn) return;
      const showing = tile.classList.toggle("show-real");
      if (tag) tag.textContent = showing ? "FOTO" : "ASCII";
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

  // Polaroid Roblox: clic voltea 3D; botón abajo alterna ASCII ⇄ Foto real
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
    els.robloxModeBtn.textContent = showing ? "[ ver en modo ASCII ]" : "[ ver foto real ]";
    haptic(10); SFX.chime(showing ? 840 : 660);
  });

  document.querySelector(".spotify-match-btn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    openLightbox(btn.dataset.img, btn.dataset.caption, false);
  });

  function openLightbox(src, caption, startAscii = false) {
    state.lightboxSrc = src;
    state.lightboxShowingAscii = startAscii;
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
    if (state.lightboxShowingAscii) {
      els.lightboxImg.hidden = true;
      els.lightboxAscii.hidden = false;
      const ratio = (els.lightboxImg.naturalWidth && els.lightboxImg.naturalHeight)
        ? els.lightboxImg.naturalHeight / els.lightboxImg.naturalWidth
        : 1.15;
      els.lightboxAscii.width = 360;
      els.lightboxAscii.height = Math.min(540, Math.max(240, Math.round(360 * ratio)));
      renderImageToAsciiCanvas(els.lightboxAscii, state.lightboxSrc, 58, { bg: "#090708", boost: 1.24 });
      els.lightboxToggleMode.textContent = "[ ver foto original ]";
    } else {
      els.lightboxImg.hidden = false;
      els.lightboxAscii.hidden = true;
      els.lightboxToggleMode.textContent = "[ ver en modo ASCII ]";
    }
  }

  els.lightboxToggleMode.addEventListener("click", () => {
    state.lightboxShowingAscii = !state.lightboxShowingAscii;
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

  startAsciiNightSky();
  hydrateAllAsciiImages();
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
