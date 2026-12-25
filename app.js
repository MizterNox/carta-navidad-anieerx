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
  digitizeScene: document.getElementById("digitize-scene"),
  digitizeCanvas: document.getElementById("digitize-canvas"),
  terminalBody: document.getElementById("terminal-body"),
  envelopeScene: document.getElementById("envelope-scene"),
  envelopeHint: document.getElementById("envelope-hint"),
  envelopeWrapper: document.getElementById("envelope-wrapper"),
  envelopeFlap: document.getElementById("envelope-flap"),
  letterPreview: document.getElementById("letter-preview"),
  waxSeal: document.getElementById("wax-seal"),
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
  musicToggle: document.getElementById("music-toggle"),
  audioCarta: document.getElementById("audio-carta"),
  audioDeseo: document.getElementById("audio-deseo"),
  sparkleLayer: document.getElementById("sparkle-layer")
};

const state = {
  opened: false,
  isPaused: false,
  activeAudio: els.audioCarta,
  wishTriggered: false,
  snowActive: false,
  pointerX: window.innerWidth * 0.5,
  pointerY: window.innerHeight * 0.4,
  fireParticles: [],
  fireLoopRunning: false,
  fxParticles: [],
  fxLoopRunning: false,
  noteDecodeTimer: null
};

const ASCII_GLYPHS = [".", ":", "+", "*", "0", "1", "✦", "#"];

/* =========================================================
   1. MOTOR UNIFICADO DE MATERIALIZACIÓN ASCII (CARTA / STICKERS / NOTAS)
   ========================================================= */
function resizeFxCanvases() {
  els.fireCanvas.width = window.innerWidth;
  els.fireCanvas.height = window.innerHeight;
  els.fxCanvas.width = window.innerWidth;
  els.fxCanvas.height = window.innerHeight;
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
  if (!state.fxLoopRunning) {
    state.fxLoopRunning = true;
    runFxLoop();
  }
}

function runFxLoop() {
  const ctx = els.fxCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.fxCanvas.width, els.fxCanvas.height);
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

    if (Math.random() < 0.2) {
      p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
    }

    ctx.font = `${p.size}px "JetBrains Mono", monospace`;
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillText(p.char, x, y);
  }
  ctx.globalAlpha = 1;

  if (state.fxParticles.length > 0) {
    requestAnimationFrame(runFxLoop);
  } else {
    state.fxLoopRunning = false;
  }
}

/* =========================================================
   2. FONDO ASCII / DITHER NOCTURNO + LINTERNA CÁLIDA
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

  const updatePointer = (x, y) => {
    state.pointerX = x;
    state.pointerY = y;
  };
  window.addEventListener("mousemove", (e) => updatePointer(e.clientX, e.clientY));
  window.addEventListener("touchmove", (e) => {
    if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  function loop() {
    ctx.clearRect(0, 0, w, h);

    const lantern = ctx.createRadialGradient(
      state.pointerX, state.pointerY, 10,
      state.pointerX, state.pointerY, Math.min(w, h) * 0.42
    );
    lantern.addColorStop(0, "rgba(235, 190, 115, 0.11)");
    lantern.addColorStop(0.5, "rgba(170, 95, 45, 0.045)");
    lantern.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lantern;
    ctx.fillRect(0, 0, w, h);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.phase += 0.02;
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
      const alpha = Math.min(0.85, (d.baseAlpha + boost * 0.48) * twinkle);

      ctx.font = `${d.size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = boost > 0.25
        ? `rgba(242, 208, 128, ${alpha})`
        : `rgba(222, 203, 172, ${alpha})`;
      ctx.fillText(d.char, d.x, d.y);
    }

    requestAnimationFrame(loop);
  }

  loop();
}

/* =========================================================
   3. ESCENA 0: DIGITALIZACIÓN DEL SOBRE
   ========================================================= */
function runDigitizationIntro() {
  els.digitizeScene.style.display = "flex";
  els.digitizeScene.style.opacity = "1";
  els.envelopeScene.hidden = true;

  const canvas = els.digitizeCanvas;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const targets = [];
  const left = 65;
  const right = W - 65;
  const top = 46;
  const bottom = H - 44;
  const midX = W / 2;
  const midY = (top + bottom) / 2 + 6;

  function sampleSegment(x1, y1, x2, y2, steps, color) {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      targets.push({
        tx: x1 + (x2 - x1) * t + (Math.random() - 0.5) * 3,
        ty: y1 + (y2 - y1) * t + (Math.random() - 0.5) * 3,
        color
      });
    }
  }

  sampleSegment(left, top, right, top, 34, "#e6d2ad");
  sampleSegment(right, top, right, bottom, 24, "#d9be92");
  sampleSegment(right, bottom, left, bottom, 34, "#c9aa78");
  sampleSegment(left, bottom, left, top, 24, "#d9be92");
  sampleSegment(left, top, midX, midY, 22, "#ebcc75");
  sampleSegment(right, top, midX, midY, 22, "#ebcc75");
  sampleSegment(left, bottom, midX - 28, midY - 12, 16, "#b89b6e");
  sampleSegment(right, bottom, midX + 28, midY - 12, 16, "#b89b6e");

  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const r = 12 + Math.random() * 14;
    targets.push({
      tx: midX + Math.cos(a) * r,
      ty: midY + Math.sin(a) * r,
      color: "#c83b4e"
    });
  }

  const particles = targets.map((t) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    tx: t.tx,
    ty: t.ty,
    color: t.color,
    char: ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)]
  }));

  const codeLines = [
    `<span class="code-comment">// 25.12 · compilando recuerdos...</span>`,
    `<span class="code-key">const</span> para = <span class="code-str">"Anieerx ♡"</span>;`,
    `<span class="code-key">const</span> esencia = <span class="code-str">"tinta + fuego + código"</span>;`,
    `<span class="code-fn">digitalizarCarta</span>(para, esencia);`
  ];

  els.terminalBody.innerHTML = "";
  codeLines.forEach((line, idx) => {
    setTimeout(() => {
      els.terminalBody.innerHTML += (idx > 0 ? "\n" : "") + line;
    }, idx * 500);
  });

  const animState = { t: 0, scanY: top - 20 };
  let active = true;

  function renderDigitize() {
    if (!active) return;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const ease = 1 - Math.pow(1 - animState.t, 3);
      const cx = p.x + (p.tx - p.x) * ease;
      const cy = p.y + (p.ty - p.y) * ease;
      if (Math.random() < 0.08 && animState.t < 0.85) {
        p.char = ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
      }
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.35 + ease * 0.65;
      ctx.fillText(p.char, cx, cy);
    }

    if (animState.t > 0.25 && animState.t < 0.98) {
      const grad = ctx.createLinearGradient(left, animState.scanY, right, animState.scanY);
      grad.addColorStop(0, "rgba(235, 204, 117, 0)");
      grad.addColorStop(0.5, "rgba(235, 204, 117, 0.58)");
      grad.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.fillRect(left - 10, animState.scanY, right - left + 20, 2);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(renderDigitize);
  }

  renderDigitize();

  const tl = gsap.timeline();
  tl.to(animState, { t: 1, duration: 2.3, ease: "power2.inOut" })
    .to(animState, { scanY: bottom + 10, duration: 1.45, ease: "sine.inOut" }, 0.6)
    .to(els.digitizeScene, {
      opacity: 0,
      scale: 0.96,
      duration: 0.65,
      ease: "power2.inOut",
      delay: 0.3,
      onComplete: () => {
        active = false;
        els.digitizeScene.style.display = "none";
        showEnvelopeReady();
      }
    });
}

function showEnvelopeReady() {
  els.envelopeScene.hidden = false;
  els.envelopeScene.style.display = "flex";
  els.envelopeScene.style.opacity = "1";
  gsap.set(els.envelopeScene, { scale: 1, y: 0 });
  gsap.set(els.envelopeFlap, { rotateX: 0, zIndex: 6 });
  gsap.set(els.letterPreview, { y: 0, scale: 1, zIndex: 2 });
  gsap.set(els.waxSeal, { scale: 1, opacity: 1 });
  gsap.set(els.envelopeHint, { opacity: 1, y: 0 });

  gsap.fromTo(
    els.envelopeWrapper,
    { y: 14, opacity: 0, scale: 0.95 },
    { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" }
  );

  gsap.killTweensOf(els.waxSeal);
  gsap.to(els.waxSeal, {
    scale: 1.05,
    duration: 1.45,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

/* =========================================================
   4. MOTOR DE FUEGO PARA LA FIRMA REFINADA "NOX"
   ========================================================= */
function spawnFireAt(x, y, intensity = 5) {
  for (let i = 0; i < intensity; i++) {
    const isEmber = Math.random() < 0.36;
    state.fireParticles.push({
      x: x + (Math.random() - 0.5) * 6,
      y: y + (Math.random() - 0.5) * 4,
      vx: (Math.random() - 0.5) * (isEmber ? 1.9 : 0.95),
      vy: -(isEmber ? 1.4 + Math.random() * 2.3 : 0.95 + Math.random() * 1.7),
      size: isEmber ? 1.5 + Math.random() * 2.3 : 3.6 + Math.random() * 5.8,
      life: 1,
      decay: isEmber ? 0.017 + Math.random() * 0.02 : 0.036 + Math.random() * 0.03,
      isEmber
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

  for (let i = state.fireParticles.length - 1; i >= 0; i--) {
    const p = state.fireParticles[i];
    p.x += p.vx + Math.sin(p.life * 14) * 0.25;
    p.y += p.vy;
    p.life -= p.decay;

    if (p.life <= 0) {
      state.fireParticles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    if (p.isEmber) {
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
   5. AUDIO (FADE-IN + CROSSFADE AL REGALO SECRETO)
   ========================================================= */
function startInitialAudio() {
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
   6. PARTÍCULAS DORADAS, CREACIÓN DE STICKERS Y NOTAS ANIMADAS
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
  const stickers = document.querySelectorAll(".sticker");
  stickers.forEach((st, idx) => {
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
      if (i < revealCount || ch === " ") {
        out += ch;
      } else {
        out += ASCII_GLYPHS[Math.floor(Math.random() * ASCII_GLYPHS.length)];
      }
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
      gsap.fromTo(
        el,
        { scale: 1 },
        { scale: 1.15, duration: 0.22, yoyo: true, repeat: 1, ease: "back.out(2.4)" }
      );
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
}

/* =========================================================
   7. ANIEERX ♡ ANIMADO + ESCRITURA + ANOTACIONES
   ========================================================= */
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
  const targets = els.typewriterOutput.querySelectorAll(".ink-underline, .ink-circle");
  targets.forEach((el, idx) => {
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
      if (char === "." || char === "," || char === "\n") {
        delay = char === "\n" ? 200 : 110;
      }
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
   8. APERTURA 3D DEL SOBRE -> DIGITALIZACIÓN DE LA CARTA
   ========================================================= */
function openEnvelopeSequence() {
  if (state.opened) return;
  state.opened = true;

  gsap.killTweensOf(els.waxSeal);
  const sealRect = els.waxSeal.getBoundingClientRect();
  emitGoldSparkles(sealRect.left + sealRect.width / 2, sealRect.top + sealRect.height / 2, 22);
  startInitialAudio();

  const tl = gsap.timeline();
  tl.to(els.envelopeHint, { opacity: 0, y: -10, duration: 0.35, ease: "power2.in" })
    .to(els.waxSeal, { scale: 1.25, opacity: 0, duration: 0.45, ease: "power2.in" }, "<")
    .to(els.envelopeFlap, { rotateX: 180, duration: 0.9, ease: "power2.inOut" }, "-=0.15")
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
        els.letterCard.hidden = false;

        const botanicalPaths = setupSvgDrawPaths(".botanical .draw-path, .doodle-path");
        setupSvgDrawPaths("#anieerx-title .anieerx-path");
        setupSvgDrawPaths("#nox-signature .sig-path, #nox-signature .sig-ember, #nox-signature .sig-sheen");

        const cardRect = els.letterCard.getBoundingClientRect();
        spawnAsciiMaterialize(cardRect, ["#ebcc75", "#e6d2ad", "#c83b4e"], 65);

        const revealTl = gsap.timeline();
        revealTl
          .fromTo(
            els.letterCard,
            { opacity: 0, scale: 0.9, y: 24, clipPath: "inset(0% 0% 100% 0%)" },
            { opacity: 1, scale: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "power3.out" }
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
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      if (p.isGold) {
        const twinkle = 0.55 + Math.sin(p.drift * 3) * 0.45;
        ctx.fillStyle = `rgba(235, 204, 117, ${p.alpha * twinkle})`;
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
  runDigitizationIntro();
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
