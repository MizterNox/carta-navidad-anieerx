const CONFIG = {
  letterMessage:
    "Feliz Navidad, mi querida Anieerx. Quería regalarte algo hecho con mis propias manos y código para recordarte lo especial que eres para mí en estas fechas...\n\n" +
    "Desde que llegaste a mi vida, incluso los días más grises tienen un brillo distinto. Te has convertido en mi lugar favorito, en la calma que abraza mis pensamientos y en la luna que ilumina mis noches.\n\n" +
    "Admiro tu forma de ser, tu risa sincera y la magia silenciosa con la que haces que todo a tu alrededor sea más bonito. Si pudiera elegir de nuevo entre mil caminos, te volvería a elegir a ti una y mil veces más.\n\n" +
    "Deseo que esta Navidad te regale paz, abrazos eternos y sueños cumplidos... y que me permitas seguir escribiendo contigo muchos inviernos más.",
  highlights: [
    { phrase: "lo especial que eres para mí", className: "ink-underline" },
    { phrase: "la luna que ilumina mis noches", className: "ink-circle" },
    { phrase: "te volvería a elegir a ti una y mil veces más", className: "ink-underline" }
  ],
  hiddenNotes: [
    "Admiro tu autenticidad, la dulzura en tus pequeños gestos y cómo logras alegrarme el día con tan solo existir.",
    "Cuando todo afuera hace ruido, pensar en ti es ese refugio tibio donde siempre quiero quedarme.",
    "Prometo estar contigo en los días luminosos y también en las tormentas, cuidando siempre tu sonrisa."
  ],
  secretWishMessage:
    "Si esta noche sonara Lovers Rock en la oscuridad, me recordaría exactamente a lo que siento contigo, Daniela: ese instante donde el mundo se apaga, el ruido desaparece y solo importa quedarme cerca de ti.\n\n" +
    "Porque amar de verdad no necesita promesas exageradas; basta con saber que cuando las luces bajan y el frío llega, tú eres el lugar al que siempre quiero volver. Si yo fuera la luna, solo te pediría que brilles conmigo para siempre.\n\n" +
    "Feliz Navidad, mi querida Daniela. Gracias por ser mi melodía favorita.",
  typewriterSpeedMs: 28,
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
  cardScanline: document.getElementById("card-scanline"),
  typewriterOutput: document.getElementById("typewriter-output"),
  hiddenNotes: document.getElementById("hidden-notes"),
  noteRevealBox: document.getElementById("note-reveal-box"),
  signatureBlock: document.getElementById("signature-block"),
  noxSvg: document.getElementById("nox-signature"),
  wishCtaWrap: document.getElementById("wish-cta-wrap"),
  wishBtn: document.getElementById("wish-btn"),
  secretModal: document.getElementById("secret-modal"),
  secretCard: document.getElementById("secret-card"),
  secretScanline: document.getElementById("secret-scanline"),
  secretBackdrop: document.getElementById("secret-backdrop"),
  secretClose: document.getElementById("secret-close"),
  secretMessage: document.getElementById("secret-message"),
  robloxPolaroid: document.getElementById("roblox-polaroid"),
  musicToggle: document.getElementById("music-toggle"),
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
  fxParticles: [],
  trailParticles: [],
  fxLoopRunning: false,
  lastTrailTime: 0,
  noteDecodeTimer: null,
  audioCtx: null,
  analyser: null,
  freqData: null,
  audioEnergy: 0
};

const ASCII_GLYPHS = [".", ":", "+", "*", "0", "1", "✦", "#"];

/* =========================================================
   1. WEB AUDIO API (AUDIO-REACTIVE BEAT ENGINE)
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
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;

    const src1 = ctx.createMediaElementSource(els.audioCarta);
    const src2 = ctx.createMediaElementSource(els.audioDeseo);
    src1.connect(analyser);
    src2.connect(analyser);
    analyser.connect(ctx.destination);

    state.audioCtx = ctx;
    state.analyser = analyser;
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

/* =========================================================
   2. MOTOR DE FX: MATERIALIZACIÓN ASCII + ESTELA TÁCTIL MÁGICA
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

function spawnAsciiMaterialize(rect, colorPalette = ["#ebcc75", "#e6d2ad", "#c83b4e"], count = 42) {
  for (let i = 0; i < count; i++) {
    const tx = rect.left + Math.random() * rect.width;
    const ty = rect.top + Math.random() * rect.height;
    const angle = Math.random() * Math.PI * 2;
    const dist = 28 + Math.random() * 75;
    state.fxParticles.push({
      sx: tx + Math.cos(angle) * dist,
      sy: ty + Math.sin(angle) * dist,
      tx,
      ty,
      t: 0,
      speed: 0.032 + Math.random() * 0.025,
      char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)],
      color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
      size: 10 + Math.random() * 4
    });
  }
  ensureFxLoop();
}

function spawnMagicTrail(x, y) {
  const now = performance.now();
  if (now - state.lastTrailTime < 32) return;
  state.lastTrailTime = now;

  const isSecret = els.secretModal.classList.contains("is-open");
  const palette = isSecret
    ? ["#e84393", "#f58ec0", "#7aa2ff", "#ffffff"]
    : ["#ebcc75", "#f6d98c", "#fff6d6", "#d89a42"];

  for (let i = 0; i < 2; i++) {
    state.trailParticles.push({
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 0.7,
      vy: -0.4 - Math.random() * 0.8,
      r: 1.3 + Math.random() * 2.2,
      life: 1,
      decay: 0.026 + Math.random() * 0.02,
      color: palette[Math.floor(Math.random() * palette.length)],
      isStar: Math.random() < 0.35
    });
  }
  ensureFxLoop();
}

function runFxLoop() {
  const ctx = els.fxCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.fxCanvas.width, els.fxCanvas.height);

  // Partículas ASCII de materialización
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = state.fxParticles.length - 1; i >= 0; i--) {
    const p = state.fxParticles[i];
    p.t += p.speed;
    if (p.t >= 1) {
      state.fxParticles.splice(i, 1);
      continue;
    }
    const ease = 1 - Math.pow(1 - p.t, 3);
    const x = p.sx + (p.tx - p.sx) * ease;
    const y = p.sy + (p.ty - p.sy) * ease;
    const alpha = p.t < 0.7 ? 0.9 : (1 - p.t) / 0.3;

    if (Math.random() < 0.2) p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
    ctx.font = `${p.size}px "JetBrains Mono", monospace`;
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillText(p.char, x, y);
  }

  // Estela mágica al mover dedo/cursor
  for (let i = state.trailParticles.length - 1; i >= 0; i--) {
    const t = state.trailParticles[i];
    t.x += t.vx;
    t.y += t.vy;
    t.life -= t.decay;
    if (t.life <= 0) {
      state.trailParticles.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = t.life * 0.85;
    ctx.fillStyle = t.color;
    ctx.shadowColor = t.color;
    ctx.shadowBlur = 8;
    if (t.isStar) {
      ctx.font = `${Math.round(8 + t.r * 2)}px "JetBrains Mono", monospace`;
      ctx.fillText("✦", t.x, t.y);
    } else {
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r * t.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  ctx.globalAlpha = 1;
  if (state.fxParticles.length > 0 || state.trailParticles.length > 0) {
    requestAnimationFrame(runFxLoop);
  } else {
    state.fxLoopRunning = false;
  }
}

/* =========================================================
   3. FONDO ASCII NOCTURNO + LINTERNA CÁLIDA + AUDIO REACTIVE
   ========================================================= */
function startAsciiBackground() {
  const canvas = els.asciiCanvas;
  const ctx = canvas.getContext("2d");
  const chars = [".", "·", ":", "+", "*", "°", "✦"];
  let w = 0;
  let h = 0;
  let drops = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(130, Math.max(65, Math.floor((w * h) / 14000)));
    drops = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: 0.16 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.18,
      char: chars[Math.floor(Math.random() * chars.length)],
      size: 10 + Math.random() * 6,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.1 + Math.random() * 0.24
    }));
  }

  resize();
  window.addEventListener("resize", resize);

  const handlePointer = (x, y) => {
    state.pointerX = x;
    state.pointerY = y;
    spawnMagicTrail(x, y);
  };
  window.addEventListener("mousemove", (e) => handlePointer(e.clientX, e.clientY));
  window.addEventListener("touchmove", (e) => {
    if (e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  function loop(now) {
    const beat = sampleAudioEnergy(now || 0);
    ctx.clearRect(0, 0, w, h);

    const lanternRadius = Math.min(w, h) * (0.4 + beat * 0.14);
    const lantern = ctx.createRadialGradient(
      state.pointerX, state.pointerY, 10,
      state.pointerX, state.pointerY, lanternRadius
    );
    lantern.addColorStop(0, `rgba(235, 190, 115, ${(0.1 + beat * 0.1).toFixed(3)})`);
    lantern.addColorStop(0.5, `rgba(170, 95, 45, ${(0.045 + beat * 0.04).toFixed(3)})`);
    lantern.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lantern;
    ctx.fillRect(0, 0, w, h);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.phase += 0.02 + beat * 0.015;
      d.y += d.vy;
      d.x += d.vx + Math.sin(d.phase) * 0.14;

      if (d.y > h + 16) {
        d.y = -14;
        d.x = Math.random() * w;
      }
      if (d.x < -16) d.x = w + 14;
      if (d.x > w + 16) d.x = -14;

      const dist = Math.hypot(d.x - state.pointerX, d.y - state.pointerY);
      const boost = Math.max(0, 1 - dist / 240);
      const twinkle = 0.65 + Math.sin(d.phase * 1.8) * 0.35;
      const alpha = Math.min(0.92, (d.baseAlpha + boost * 0.45 + beat * 0.25) * twinkle);

      ctx.font = `${d.size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = boost > 0.22 || beat > 0.32
        ? `rgba(242, 208, 128, ${alpha})`
        : `rgba(222, 203, 172, ${alpha})`;
      ctx.fillText(d.char, d.x, d.y);
    }

    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}

/* =========================================================
   4. EMPALME CONTINUO: DIGITALIZACIÓN -> SOBRE + ESTAMPADO DE LACRE
   ========================================================= */
function runSeamlessDigitization() {
  const canvas = els.digitizeCanvas;
  const rect = canvas.getBoundingClientRect();
  const W = (canvas.width = Math.max(320, Math.round(rect.width)));
  const H = (canvas.height = Math.max(220, Math.round(rect.height)));
  const ctx = canvas.getContext("2d");

  const pad = 16;
  const left = pad;
  const right = W - pad;
  const top = pad;
  const bottom = H - pad;
  const midX = W / 2;
  const midY = top + (bottom - top) * 0.54;

  const targets = [];
  function sampleSegment(x1, y1, x2, y2, steps, color) {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      targets.push({
        tx: x1 + (x2 - x1) * t + (Math.random() - 0.5) * 2.5,
        ty: y1 + (y2 - y1) * t + (Math.random() - 0.5) * 2.5,
        color
      });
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
    sx: Math.random() * W,
    sy: Math.random() * H,
    tx: t.tx,
    ty: t.ty,
    vx: (Math.random() - 0.5) * 4,
    vy: (Math.random() - 0.5) * 4,
    color: t.color,
    char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)]
  }));

  const codeLines = [
    `<span class="code-comment">// 25.12 · compilando recuerdos...</span>`,
    `<span class="code-key">const</span> para = <span class="code-str">"Anieerx ♡"</span>;`,
    `<span class="code-key">const</span> esencia = <span class="code-str">"tinta + fuego + código"</span>;`,
    `<span class="code-fn">sellarCarta</span>(para, esencia);`
  ];

  els.terminalBody.innerHTML = "";
  codeLines.forEach((line, idx) => {
    setTimeout(() => {
      els.terminalBody.innerHTML += (idx > 0 ? "\n" : "") + line;
    }, idx * 480);
  });

  const anim = { t: 0, dissolve: 0, scanY: top - 10 };
  let active = true;

  function render() {
    if (!active) return;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const ease = 1 - Math.pow(1 - anim.t, 3);
      let cx = p.sx + (p.tx - p.sx) * ease;
      let cy = p.sy + (p.ty - p.sy) * ease;

      if (anim.dissolve > 0) {
        cx += p.vx * anim.dissolve * 18;
        cy += p.vy * anim.dissolve * 18 - anim.dissolve * 10;
      }

      if (Math.random() < 0.08 && anim.t < 0.88) {
        p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
      }

      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, (0.35 + ease * 0.65) * (1 - anim.dissolve));
      ctx.fillText(p.char, cx, cy);
    }

    if (anim.t > 0.2 && anim.dissolve < 0.25) {
      const grad = ctx.createLinearGradient(left, anim.scanY, right, anim.scanY);
      grad.addColorStop(0, "rgba(235, 204, 117, 0)");
      grad.addColorStop(0.5, "rgba(235, 204, 117, 0.7)");
      grad.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.globalAlpha = 1 - anim.dissolve * 4;
      ctx.fillStyle = grad;
      ctx.fillRect(left - 6, anim.scanY, right - left + 12, 2.5);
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
    // Solidificación continua directamente detrás de las partículas ASCII
    .to(els.envelope, { opacity: 1, duration: 0.85, ease: "power2.out" }, "-=0.35")
    .to(anim, {
      dissolve: 1,
      duration: 0.75,
      ease: "power2.out",
      onComplete: () => {
        active = false;
        els.digitizeCanvas.style.display = "none";
      }
    }, "<0.15")
    // Estampado en caliente del sello de lacre
    .fromTo(
      els.waxSeal,
      { opacity: 0, scale: 2.35, y: -14 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: "power4.in",
        onComplete: () => {
          const r = els.waxSeal.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          spawnFireAt(cx, cy, 10);
          emitGoldSparkles(cx, cy, 18);
          gsap.fromTo(els.envelope, { scale: 0.985 }, { scale: 1, duration: 0.4, ease: "elastic.out(1.2, 0.5)" });
        }
      },
      "-=0.35"
    )
    .to(els.codeTerminal, {
      opacity: 0,
      y: 16,
      height: 0,
      marginTop: 0,
      duration: 0.55,
      ease: "power2.inOut",
      onComplete: () => {
        els.codeTerminal.style.display = "none";
      }
    }, "+=0.1")
    .to(els.envelopeHint, {
      opacity: 1,
      y: 0,
      duration: 0.65,
      ease: "power2.out",
      onComplete: () => {
        state.sealReady = true;
        els.waxSeal.disabled = false;
        gsap.to(els.waxSeal, {
          scale: 1.05,
          duration: 1.45,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }
    }, "-=0.25");
}

/* =========================================================
   5. MOTOR DE FUEGO + HUMO ASCENDENTE + BRILLO EN PERGAMINO
   ========================================================= */
function spawnFireAt(x, y, intensity = 5) {
  // Resplandor cálido sobre el pergamino
  state.fireParticles.push({
    type: "glow",
    x,
    y,
    vx: 0,
    vy: 0,
    size: 24 + Math.random() * 12,
    life: 1,
    decay: 0.08
  });

  // Volutas suaves de humo cálido ascendente
  if (Math.random() < 0.65) {
    state.fireParticles.push({
      type: "smoke",
      x: x + (Math.random() - 0.5) * 6,
      y: y - 4,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -(0.7 + Math.random() * 0.9),
      size: 6 + Math.random() * 6,
      life: 1,
      decay: 0.014 + Math.random() * 0.01
    });
  }

  for (let i = 0; i < intensity; i++) {
    const isEmber = Math.random() < 0.36;
    state.fireParticles.push({
      type: isEmber ? "ember" : "flame",
      x: x + (Math.random() - 0.5) * 6,
      y: y + (Math.random() - 0.5) * 4,
      vx: (Math.random() - 0.5) * (isEmber ? 2.0 : 0.95),
      vy: -(isEmber ? 1.5 + Math.random() * 2.4 : 1.0 + Math.random() * 1.7),
      size: isEmber ? 1.5 + Math.random() * 2.3 : 3.8 + Math.random() * 5.8,
      life: 1,
      decay: isEmber ? 0.017 + Math.random() * 0.02 : 0.036 + Math.random() * 0.03
    });
  }

  if (!state.fireLoopRunning) {
    state.fireLoopRunning = true;
    runFireLoop();
  }
}

function runFireLoop() {
  const ctx = els.fireCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.fireCanvas.width, els.fireCanvas.height);

  // Paso 1: Dibujar humo y resplandor en papel (source-over)
  for (let i = state.fireParticles.length - 1; i >= 0; i--) {
    const p = state.fireParticles[i];
    if (p.type !== "smoke" && p.type !== "glow") continue;
    p.x += p.vx + Math.sin(p.life * 8) * 0.25;
    p.y += p.vy;
    p.life -= p.decay;
    if (p.life <= 0) {
      state.fireParticles.splice(i, 1);
      continue;
    }

    if (p.type === "smoke") {
      const r = p.size * (1.8 - p.life * 0.8);
      const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, r);
      grad.addColorStop(0, `rgba(65, 48, 38, ${p.life * 0.22})`);
      grad.addColorStop(1, "rgba(45, 34, 28, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.size);
      grad.addColorStop(0, `rgba(255, 145, 35, ${p.life * 0.24})`);
      grad.addColorStop(1, "rgba(255, 90, 10, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Paso 2: Dibujar llamas y brasas incandescentes (lighter)
  for (let i = state.fireParticles.length - 1; i >= 0; i--) {
    const p = state.fireParticles[i];
    if (p.type !== "flame" && p.type !== "ember") continue;
    p.x += p.vx + Math.sin(p.life * 14) * 0.25;
    p.y += p.vy;
    p.life -= p.decay;
    if (p.life <= 0) {
      state.fireParticles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    if (p.type === "ember") {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, ${Math.floor(130 + p.life * 115)}, 42, ${p.life})`;
      ctx.shadowColor = "rgba(255, 110, 20, 0.92)";
      ctx.shadowBlur = 9;
      ctx.fill();
    } else {
      const r = p.size * (0.5 + p.life * 0.72);
      const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, r);
      grad.addColorStop(0, `rgba(255, 252, 220, ${p.life})`);
      grad.addColorStop(0.35, `rgba(255, 178, 36, ${p.life * 0.92})`);
      grad.addColorStop(0.7, `rgba(232, 78, 12, ${p.life * 0.55})`);
      grad.addColorStop(1, "rgba(130, 10, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (state.fireParticles.length > 0) {
    requestAnimationFrame(runFireLoop);
  } else {
    state.fireLoopRunning = false;
  }
}

function getSvgPointInViewport(pathEl, distance) {
  const pt = pathEl.getPointAtLength(distance);
  const ctm = pathEl.getScreenCTM();
  if (!ctm) return null;
  return {
    x: ctm.a * pt.x + ctm.c * pt.y + ctm.e,
    y: ctm.b * pt.x + ctm.d * pt.y + ctm.f
  };
}

function animateFireSignature(onComplete) {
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
    const emberPath = emberPaths[idx];
    const sheenPath = sheenPaths[idx];
    const len = inkPath.getTotalLength();
    const proxy = { p: 0 };

    tl.to(
      proxy,
      {
        p: 1,
        duration: durations[idx],
        ease: idx === 2 ? "power2.inOut" : "power1.inOut",
        onUpdate: () => {
          const offset = len * (1 - proxy.p);
          inkPath.style.strokeDashoffset = `${offset}`;
          emberPath.style.strokeDashoffset = `${offset}`;
          sheenPath.style.strokeDashoffset = `${offset}`;
          const screenPt = getSvgPointInViewport(inkPath, len * proxy.p);
          if (screenPt) spawnFireAt(screenPt.x, screenPt.y, 5);
        }
      },
      idx === 0 ? "+=0.05" : "-=0.08"
    );
  });

  tl.to(emberPaths, { opacity: 0.14, duration: 1.5, ease: "power2.out" });
}

/* =========================================================
   6. AUDIO (FADE-IN + CROSSFADE)
   ========================================================= */
function startInitialAudio() {
  initAudioAnalyser();
  els.musicToggle.hidden = false;
  gsap.fromTo(els.musicToggle, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });

  els.audioCarta.volume = 0;
  const playPromise = els.audioCarta.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        state.isPaused = false;
        updateMusicButtonUI();
        gsap.to(els.audioCarta, { volume: CONFIG.targetVolume, duration: CONFIG.fadeInSeconds, ease: "power2.out" });
      })
      .catch(() => {
        state.isPaused = true;
        updateMusicButtonUI();
      });
  }
}

function crossfadeToWishAudio() {
  if (state.activeAudio === els.audioDeseo) return;
  const outgoing = els.audioCarta;
  const incoming = els.audioDeseo;
  state.activeAudio = incoming;

  if (state.isPaused) {
    outgoing.pause();
    incoming.volume = CONFIG.targetVolume;
    return;
  }

  incoming.volume = 0;
  const playPromise = incoming.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        gsap.to(outgoing, {
          volume: 0,
          duration: CONFIG.crossfadeSeconds,
          ease: "power2.inOut",
          onComplete: () => outgoing.pause()
        });
        gsap.to(incoming, { volume: CONFIG.targetVolume, duration: CONFIG.crossfadeSeconds, ease: "power2.inOut" });
      })
      .catch(() => {});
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
    gsap.to(state.activeAudio, { volume: CONFIG.targetVolume, duration: 0.6, ease: "power2.out" });
  } else {
    state.isPaused = true;
    gsap.to(state.activeAudio, {
      volume: 0,
      duration: 0.45,
      ease: "power2.in",
      onComplete: () => state.activeAudio.pause()
    });
  }
  updateMusicButtonUI();
}

/* =========================================================
   7. SPARKLES, STICKERS, NOTAS Y ANIEERX ♡
   ========================================================= */
function emitGoldSparkles(x, y, count = 14) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle-particle";
    const size = 4 + Math.random() * 6;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    els.sparkleLayer.appendChild(dot);

    const angle = Math.random() * Math.PI * 2;
    const distance = 26 + Math.random() * 64;

    gsap.fromTo(
      dot,
      { scale: 0.2, opacity: 1 },
      {
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 16,
        scale: 0,
        opacity: 0,
        duration: 0.72 + Math.random() * 0.5,
        ease: "power2.out",
        onComplete: () => dot.remove()
      }
    );
  }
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
  document.querySelectorAll(".sticker").forEach((st, idx) => {
    setTimeout(() => {
      const rect = st.getBoundingClientRect();
      if (rect.width > 0) {
        spawnAsciiMaterialize(rect, ["#ebcc75", "#e84393", "#e6d2ad"], 24);
      }
      gsap.to(st, {
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.85,
        ease: "power3.out"
      });
    }, idx * 280);
  });
}

function decodeAsciiText(targetEl, finalText) {
  if (state.noteDecodeTimer) clearInterval(state.noteDecodeTimer);
  let frame = 0;
  const totalFrames = Math.min(36, Math.max(18, Math.floor(finalText.length * 0.45)));

  state.noteDecodeTimer = setInterval(() => {
    frame++;
    const revealCount = Math.floor((frame / totalFrames) * finalText.length);
    let out = "";
    for (let i = 0; i < finalText.length; i++) {
      const ch = finalText[i];
      out += i < revealCount || ch === " "
        ? ch
        : ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
    }
    targetEl.textContent = `“${out}”`;
    if (frame >= totalFrames) {
      clearInterval(state.noteDecodeTimer);
      targetEl.textContent = `“${finalText}”`;
    }
  }, 26);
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
    };
    el.addEventListener("click", react);
    el.addEventListener("mouseenter", react);
  });

  document.querySelectorAll(".note-seal").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      const idx = Number(btn.dataset.note);
      document.querySelectorAll(".note-seal").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      gsap.fromTo(btn, { scale: 0.92 }, { scale: 1, duration: 0.35, ease: "back.out(2.5)" });

      els.noteRevealBox.hidden = false;
      const boxRect = els.noteRevealBox.getBoundingClientRect();
      spawnAsciiMaterialize(boxRect, ["#ebcc75", "#c83b4e", "#e6d2ad"], 22);

      gsap.fromTo(
        els.noteRevealBox,
        { opacity: 0, y: 10, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power2.out" }
      );
      decodeAsciiText(els.noteRevealBox, CONFIG.hiddenNotes[idx]);

      emitGoldSparkles(
        evt.clientX || btn.getBoundingClientRect().left + 30,
        evt.clientY || btn.getBoundingClientRect().top,
        12
      );
    });
  });

  // Polaroid volteable en 3D en la tarjeta Lovers Rock
  els.robloxPolaroid.addEventListener("click", (evt) => {
    const flipped = els.robloxPolaroid.classList.toggle("is-flipped");
    els.robloxPolaroid.setAttribute("aria-pressed", String(flipped));
    const rect = els.robloxPolaroid.getBoundingClientRect();
    spawnAsciiMaterialize(rect, ["#e84393", "#7aa2ff", "#ffffff"], 20);
    emitGoldSparkles(evt.clientX || rect.left + rect.width / 2, evt.clientY || rect.top + rect.height / 2, 12);
  });
}

function animateAnieerxTitle(onComplete) {
  const paths = setupSvgDrawPaths("#anieerx-title .anieerx-path");
  const tl = gsap.timeline({ onComplete });

  paths.forEach((p, idx) => {
    const len = p.getTotalLength();
    const proxy = { t: 0 };
    const dur = idx === 1 ? 1.55 : idx === 0 ? 0.85 : 0.35;

    tl.to(
      proxy,
      {
        t: 1,
        duration: dur,
        ease: "power1.inOut",
        onUpdate: () => {
          p.style.strokeDashoffset = `${len * (1 - proxy.t)}`;
          if (Math.random() < 0.25) {
            const pt = getSvgPointInViewport(p, len * proxy.t);
            if (pt) emitGoldSparkles(pt.x, pt.y, 1);
          }
        }
      },
      idx === 0 ? 0 : "-=0.06"
    );
  });
}

function applyHandDrawnHighlights() {
  let html = els.typewriterOutput.textContent
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  CONFIG.highlights.forEach((item) => {
    html = html.replace(item.phrase, `<span class="${item.className}">${item.phrase}</span>`);
  });

  els.typewriterOutput.innerHTML = html;
  els.typewriterOutput.querySelectorAll(".ink-underline, .ink-circle").forEach((el, idx) => {
    setTimeout(() => el.classList.add("is-drawn"), 260 + idx * 400);
  });
}

function runTypewriter(text, onComplete) {
  els.typewriterOutput.innerHTML = "";
  const textNode = document.createTextNode("");
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  els.typewriterOutput.appendChild(textNode);
  els.typewriterOutput.appendChild(cursor);

  let index = 0;
  function step() {
    if (index < text.length) {
      const char = text[index];
      textNode.nodeValue += char;
      index++;
      let delay = CONFIG.typewriterSpeedMs;
      if (char === "." || char === "," || char === "\n") delay = char === "\n" ? 200 : 110;
      setTimeout(step, delay);
    } else {
      cursor.remove();
      applyHandDrawnHighlights();
      if (typeof onComplete === "function") onComplete();
    }
  }
  step();
}

function revealExtrasAndWish() {
  const noteRect = els.hiddenNotes.getBoundingClientRect();
  spawnAsciiMaterialize(noteRect, ["#ebcc75", "#e6d2ad"], 24);
  gsap.to(els.hiddenNotes, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
  gsap.fromTo(
    ".note-seal",
    { opacity: 0, y: 12, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.14, ease: "back.out(1.8)" }
  );

  els.wishCtaWrap.classList.add("is-visible");
  gsap.to(els.wishCtaWrap, { opacity: 1, y: 0, duration: 0.9, delay: 0.35, ease: "power3.out" });
}

/* =========================================================
   8. SELLO QUE SE PARTE EN DOS -> APERTURA 3D -> PERGAMINO RASGADO
   ========================================================= */
function openEnvelopeSequence() {
  if (state.opened || !state.sealReady) return;
  state.opened = true;

  gsap.killTweensOf(els.waxSeal);
  const sealRect = els.waxSeal.getBoundingClientRect();
  const cx = sealRect.left + sealRect.width / 2;
  const cy = sealRect.top + sealRect.height / 2;

  startInitialAudio();

  const tl = gsap.timeline();

  tl.to(els.envelopeHint, { opacity: 0, y: -10, duration: 0.3, ease: "power2.in" })
    // Grieta dorada recorriendo el sello de lacre
    .to(els.sealCrackPath, {
      strokeDashoffset: 0,
      duration: 0.24,
      ease: "power2.out",
      onComplete: () => {
        spawnFireAt(cx, cy, 8);
        emitGoldSparkles(cx, cy, 22);
      }
    }, "<")
    // División cinematográfica del sello en 2 mitades
    .to(els.sealHalfLeft, { x: -28, y: 14, rotation: -22, opacity: 0, duration: 0.48, ease: "power2.in" })
    .to(els.sealHalfRight, { x: 28, y: 14, rotation: 22, opacity: 0, duration: 0.48, ease: "power2.in" }, "<")
    .to(els.sealCrackPath, { opacity: 0, duration: 0.25 }, "<")
    .to(els.envelopeFlap, { rotateX: 180, duration: 0.9, ease: "power2.inOut" }, "-=0.2")
    .set(els.envelopeFlap, { zIndex: 1 })
    .to(els.letterPreview, { y: "-58%", duration: 0.85, ease: "power3.out" }, "-=0.2")
    .set(els.letterPreview, { zIndex: 9 })
    .to(els.letterPreview, { y: "-8%", scale: 1.06, duration: 0.55, ease: "power2.inOut" })
    .to(els.envelopeScene, {
      opacity: 0,
      scale: 0.92,
      y: 28,
      duration: 0.5,
      ease: "power2.in",
      onComplete: () => {
        els.envelopeScene.style.display = "none";
        els.letterShell.hidden = false;

        const botanicalPaths = setupSvgDrawPaths(".botanical .draw-path, .doodle-path");
        setupSvgDrawPaths("#anieerx-title .anieerx-path");
        setupSvgDrawPaths("#nox-signature .sig-path, #nox-signature .sig-ember, #nox-signature .sig-sheen");

        const cardRect = els.letterShell.getBoundingClientRect();
        spawnAsciiMaterialize(cardRect, ["#ebcc75", "#e6d2ad", "#c83b4e"], 68);

        const revealTl = gsap.timeline();
        revealTl
          .fromTo(
            els.letterShell,
            { opacity: 0, scale: 0.9, y: 24 },
            { opacity: 1, scale: 1, y: 0, duration: 1.05, ease: "power3.out" }
          )
          .fromTo(
            els.cardScanline,
            { top: "0%", opacity: 0.95 },
            { top: "100%", opacity: 0, duration: 1.05, ease: "power2.inOut" },
            "<"
          )
          .to(
            botanicalPaths,
            { strokeDashoffset: 0, duration: 1.35, stagger: 0.035, ease: "power2.out" },
            "-=0.4"
          )
          .call(animateStickerCreation, null, "-=0.75")
          .call(() => {
            animateAnieerxTitle(() => {
              runTypewriter(CONFIG.letterMessage, () => {
                setTimeout(() => {
                  animateFireSignature(revealExtrasAndWish);
                }, 420);
              });
            });
          });
      }
    });
}

/* =========================================================
   9. NIEVE + DESTELLOS Y REGALO SECRETO TV GIRL (DANIELA)
   ========================================================= */
function startSnowAndGoldDust() {
  if (state.snowActive) return;
  state.snowActive = true;

  const canvas = els.snowCanvas;
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particleCount = Math.min(95, Math.max(55, Math.floor(width / 14)));
  const particles = Array.from({ length: particleCount }, () => createParticle(width, height, true));

  function createParticle(w, h, randomY) {
    const isGold = Math.random() < 0.36;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -12,
      r: isGold ? 1.4 + Math.random() * 2.2 : 1.6 + Math.random() * 2.8,
      vy: isGold ? 0.45 + Math.random() * 0.75 : 0.65 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.55,
      drift: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
      isGold
    };
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);
    const beatBoost = 1 + state.audioEnergy * 0.45;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.drift += 0.015;
      p.x += p.vx + Math.sin(p.drift) * 0.35;
      p.y += p.vy;

      if (p.y > height + 12) {
        particles[i] = createParticle(width, height, false);
        continue;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * beatBoost, 0, Math.PI * 2);
      if (p.isGold) {
        const twinkle = 0.55 + Math.sin(p.drift * 3) * 0.45;
        ctx.fillStyle = `rgba(235, 204, 117, ${Math.min(1, p.alpha * twinkle * beatBoost)})`;
        ctx.shadowColor = "rgba(197, 155, 39, 0.85)";
        ctx.shadowBlur = 8;
      } else {
        ctx.fillStyle = `rgba(253, 250, 244, ${p.alpha})`;
        ctx.shadowColor = "rgba(255, 255, 255, 0.4)";
        ctx.shadowBlur = 4;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    }
    requestAnimationFrame(render);
  }
  render();
}

function openSecretWish() {
  els.secretMessage.textContent = CONFIG.secretWishMessage;

  if (!state.wishTriggered) {
    state.wishTriggered = true;
    startSnowAndGoldDust();
    crossfadeToWishAudio();
  }

  const btnRect = els.wishBtn.getBoundingClientRect();
  emitGoldSparkles(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 24);

  els.secretModal.classList.add("is-open");
  els.secretModal.setAttribute("aria-hidden", "false");

  const cardRect = els.secretCard.getBoundingClientRect();
  spawnAsciiMaterialize(cardRect, ["#e84393", "#7aa2ff", "#ebcc75"], 54);

  gsap.to(els.secretModal, { opacity: 1, duration: 0.45, ease: "power2.out" });
  gsap.fromTo(
    els.secretCard,
    { scale: 0.9, y: 20, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
    { scale: 1, y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "power3.out" }
  );
  gsap.fromTo(
    els.secretScanline,
    { top: "0%", opacity: 0.95 },
    { top: "100%", opacity: 0, duration: 0.95, ease: "power2.inOut" }
  );
}

function closeSecretWish() {
  gsap.to(els.secretCard, { scale: 0.92, y: 14, opacity: 0, duration: 0.3, ease: "power2.in" });
  gsap.to(els.secretModal, {
    opacity: 0,
    duration: 0.35,
    ease: "power2.in",
    onComplete: () => {
      els.secretModal.classList.remove("is-open");
      els.secretModal.setAttribute("aria-hidden", "true");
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
  els.wishBtn.addEventListener("click", openSecretWish);
  els.secretClose.addEventListener("click", closeSecretWish);
  els.secretBackdrop.addEventListener("click", closeSecretWish);

  document.addEventListener("keydown", (evt) => {
    if (evt.key === "Escape" && els.secretModal.classList.contains("is-open")) {
      closeSecretWish();
    }
  });
}

window.addEventListener("DOMContentLoaded", init);
