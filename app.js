const CONFIG = {
  pinCode: "251126",
  letterMessage:
    "Feliz Navidad, mi querida Anieerx. Quería regalarte algo hecho con mis propias manos y código este 25 de diciembre para recordarte lo especial que eres para mí...\n\n" +
    "Desde que llegaste a mi vida, incluso los días más grises tienen un brillo distinto. Te has convertido en mi lugar favorito, en la calma que abraza mis pensamientos y en el deseo que pido cada noche a las 11:11 bajo la luna.\n\n" +
    "Admiro tu forma de ser, tu risa sincera y la magia silenciosa con la que haces que todo a tu alrededor sea más bonito. Si pudiera elegir de nuevo entre mil caminos, te volvería a elegir a ti una y mil veces más.\n\n" +
    "Deseo que esta Navidad te regale paz, abrazos eternos y sueños cumplidos... y que este 2026 me permitas seguir escribiendo contigo muchos inviernos más.",
  highlights: [
    { phrase: "lo especial que eres para mí", className: "ink-underline" },
    { phrase: "mi lugar favorito", className: "ink-circle" },
    { phrase: "te volvería a elegir a ti una y mil veces más", className: "ink-underline" }
  ],
  pinClues: [
    { token: "este 25 de diciembre", replace: 'este <span class="pin-clue" data-clue="pista I · el día (25)">25</span> de diciembre' },
    { token: "a las 11:11", replace: 'a las <span class="pin-clue" data-clue="pista II · el mes (11)">11</span>:11' },
    { token: "este 2026", replace: 'este 20<span class="pin-clue" data-clue="pista III · el año (26)">26</span>' }
  ],
  hiddenNotes: [
    "Admiro tu autenticidad, la dulzura en tus pequeños gestos y cómo logras alegrarme el día con tan solo existir.",
    "Cada noche a las 11:11 pienso en ti, porque cuando todo afuera hace ruido, eres ese refugio tibio donde siempre quiero quedarme.",
    "Prometo estar contigo en este 2026 y en todos los inviernos que vengan, en los días luminosos y en las tormentas, cuidando siempre tu sonrisa."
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
    "mi melodía favorita, Daniela",
    "quédate conmigo siempre",
    "eres mi luna bonita",
    "mi lugar seguro en el mundo",
    "te elegiría mil veces más"
  ],
  videos: [
    { src: "video/clip-1.mp4", ch: "CH 01", caption: "Merry Christmas, twin — gatito saxofonista" },
    { src: "video/clip-2.mp4", ch: "CH 02", caption: "Un saludo desde la nieve para ti" }
  ],
  // Letra completa de TV Girl — Lovers Rock sincronizada al décimo de segundo con audio/lovers-rock-voz.mp3
  loversRockBlocks: [
    { type: "heading", text: "───  I N T R O  ───" },
    { type: "art", src: "img/tv-portrait.jpg", caption: "tv girl · lovers rock", cols: 48, height: 240 },
    {
      type: "stanza",
      lines: [
        { t: 10.5, text: "Are you sick of me?" },
        { t: 14.8, text: "Would you like to be?" },
        { t: 17.8, text: "I'm trying to tell you something" },
        { t: 21.3, text: "Something that I already said" },
        { t: 28.5, text: "You like a pretty boy" },
        { t: 32.8, text: "With a pretty voice" },
        { t: 36.2, text: "Who is trying to sell you something" },
        { t: 39.8, text: "Something that you already have" }
      ]
    },
    { type: "art", src: "img/tv-cats.jpg", caption: "navy blue & baby pink", cols: 48, height: 240 },
    {
      type: "stanza",
      lines: [
        { t: 46.2, text: "But if you're too drunk to drive, and the music is right" },
        { t: 50.8, text: "She might let you stay, but just for the night" },
        { t: 55.0, text: "And if she grabs for your hand, and drags you along" },
        { t: 59.5, text: "She might want a kiss before the end of this song" },
        { t: 64.2, text: "Because love can burn like a cigarette" },
        { t: 72.5, text: "And leave you with nothing" },
        { t: 77.0, text: "And leave you with nothing" }
      ]
    },
    { type: "art", src: "img/tv-flowers.jpg", caption: "while the others talked...", cols: 46, height: 220 },
    {
      type: "stanza",
      lines: [
        { t: 83.8, text: "While the others talked" },
        { t: 87.2, text: "We were listenin' to Lover's Rock" },
        { t: 91.5, text: "In her bedroom" },
        { t: 96.0, text: "In her bedroom" },
        { t: 101.8, text: "And if you start to kiss" },
        { t: 106.0, text: "And the record skips" },
        { t: 110.0, text: "Flip it over" },
        { t: 113.5, text: "And sit a little closer" }
      ]
    },
    {
      type: "stanza",
      lines: [
        { t: 119.2, text: "But if you're too drunk to drive, and the music is right" },
        { t: 123.8, text: "She might let you stay, but just for the night" },
        { t: 128.0, text: "And if she grabs for your hand, and drags you along" },
        { t: 132.5, text: "She might want a kiss before the end of this song" },
        { t: 137.2, text: "Because love can burn like a cigarette" },
        { t: 145.8, text: "And leave you with nothing" },
        { t: 150.2, text: "And leave you with nothing" }
      ]
    },
    { type: "art", src: "img/tv-eyes.jpg", caption: "if i was the moon...", cols: 46, height: 310 },
    {
      type: "stanza",
      lines: [
        { t: 153.0, text: "Now, how many men have you kissed?", role: "dialogue-a" },
        { t: 155.2, text: "Very few", role: "dialogue-b" },
        { t: 156.6, text: "But you offered me a kiss, why?", role: "dialogue-a" },
        { t: 160.0, text: "Such a foolish reason, I'm afraid", role: "dialogue-b" },
        { t: 163.0, text: "I just wanted to kiss you", role: "dialogue-b" }
      ]
    },
    {
      type: "stanza",
      lines: [
        { t: 165.8, text: "Do-do, do-do-do-do-do-do" },
        { t: 170.2, text: "Do-do, do-do-do-do-do" },
        { t: 174.5, text: "Do-do, do-do-do-do-do-do" },
        { t: 178.8, text: "Do-do, do-do-do-do-do" },
        { t: 183.0, text: "Because love can burn like a cigarette (do-do, do-do-do-do-do-do, do-do, do-do-do-do-do)" },
        { t: 191.8, text: "And leave you alone with nothing (do-do, do-do-do-do-do)" },
        { t: 196.2, text: "And leave you alone with nothing (do)" }
      ]
    }
  ],
  targetVolume: 0.6,
  fadeInSeconds: 2,
  crossfadeSeconds: 2.0
};

const els = {
  skyCanvas: document.getElementById("sky-canvas"),
  fxCanvas: document.getElementById("fx-canvas"),
  moonHotspot: document.getElementById("moon-hotspot"),
  treeHotspot: document.getElementById("tree-hotspot"),
  cassetteOverlay: document.getElementById("cassette-transition"),
  envelopeScene: document.getElementById("envelope-scene"),
  envelopeHint: document.getElementById("envelope-hint"),
  envelopeCanvas: document.getElementById("envelope-ascii-canvas"),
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
  albumLockBadge: document.getElementById("album-lock-badge"),
  tvBtn: document.getElementById("tv-btn"),
  lyricsBtn: document.getElementById("lyrics-btn"),
  wishBtn: document.getElementById("wish-btn"),
  // Stickers
  catBlack: document.getElementById("sticker-cat-black"),
  catWhite: document.getElementById("sticker-cat-white"),
  catHeadphones: document.getElementById("sticker-cat-headphones"),
  // PIN Modal
  pinModal: document.getElementById("pin-modal"),
  pinScrollWrap: document.getElementById("pin-scroll-wrap"),
  pinCard: document.getElementById("pin-card"),
  pinClose: document.getElementById("pin-close"),
  pinLockSvg: document.getElementById("pin-lock-svg"),
  pinHint: document.getElementById("pin-hint"),
  pinDisplay: document.getElementById("pin-display"),
  pinSlots: document.querySelectorAll(".pin-slot"),
  // Album Modal
  albumModal: document.getElementById("album-modal"),
  albumScrollWrap: document.getElementById("album-scroll-wrap"),
  albumCard: document.getElementById("album-card"),
  albumClose: document.getElementById("album-close"),
  albumQuote: document.getElementById("album-quote"),
  // CRT TV Modal
  tvModal: document.getElementById("tv-modal"),
  tvScrollWrap: document.getElementById("tv-scroll-wrap"),
  tvCard: document.getElementById("tv-card"),
  tvClose: document.getElementById("tv-close"),
  secretVideo: document.getElementById("secret-video"),
  tvAsciiCanvas: document.getElementById("tv-ascii-canvas"),
  tvStaticCanvas: document.getElementById("tv-static-canvas"),
  tvOsd: document.getElementById("tv-osd"),
  tvCaption: document.getElementById("tv-caption"),
  tvAsciiToggle: document.getElementById("tv-ascii-toggle"),
  // Synced ASCII Lyrics Modal
  lyricsModal: document.getElementById("lyrics-modal"),
  lyricsScrollWrap: document.getElementById("lyrics-scroll-wrap"),
  lyricsCard: document.getElementById("lyrics-card"),
  lyricsClose: document.getElementById("lyrics-close"),
  lyricsPlayBtn: document.getElementById("lyrics-play-btn"),
  lyricsPlayIco: document.getElementById("lyrics-play-ico"),
  lyricsPlayLabel: document.getElementById("lyrics-play-label"),
  lyricsProgressTrack: document.getElementById("lyrics-progress-track"),
  lyricsProgressFill: document.getElementById("lyrics-progress-fill"),
  lyricsCurTime: document.getElementById("lyrics-cur-time"),
  lyricsDurTime: document.getElementById("lyrics-dur-time"),
  lyricsAsciiBody: document.getElementById("lyrics-ascii-body"),
  // Secret Wish Modal (Daniela)
  secretModal: document.getElementById("secret-modal"),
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
  kissStampBtn: document.getElementById("kiss-stamp-btn"),
  wishStarBtn: document.getElementById("wish-star-btn"),
  vinylCanvas: document.getElementById("vinyl-ascii-canvas"),
  playerEq: document.getElementById("player-eq"),
  miniEq: document.getElementById("mini-eq"),
  playerProgress: document.querySelector(".player-progress"),
  playerTimes: document.querySelectorAll(".player-times span"),
  // Lightbox
  photoLightbox: document.getElementById("photo-lightbox"),
  lightboxBackdrop: document.getElementById("lightbox-backdrop"),
  lightboxFrame: document.getElementById("lightbox-frame"),
  lightboxClose: document.getElementById("lightbox-close"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxAscii: document.getElementById("lightbox-ascii"),
  lightboxCaption: document.getElementById("lightbox-caption"),
  lightboxToggleMode: document.getElementById("lightbox-toggle-mode"),
  // Music
  musicDock: document.getElementById("music-dock"),
  musicToggle: document.getElementById("music-toggle"),
  trackNextBtn: document.getElementById("track-next-btn"),
  npTrack: document.getElementById("np-track"),
  audioCarta: document.getElementById("audio-carta"),
  audioDeseo: document.getElementById("audio-deseo"),
  audioLoversVoz: document.getElementById("audio-lovers-voz"),
  audioHarvey: document.getElementById("audio-harvey"),
  audioCreep: document.getElementById("audio-creep"),
  sparkleLayer: document.getElementById("sparkle-layer")
};

const TRACKS = [
  { el: els.audioCarta, name: "Pista I · Invierno", sideB: false },
  { el: els.audioDeseo, name: "Lovers Rock · Inst.", sideB: true },
  { el: els.audioLoversVoz, name: "Lovers Rock · TV Girl", sideB: true },
  { el: els.audioHarvey, name: "Bonus · Harvey (Her's)", sideB: false },
  { el: els.audioCreep, name: "Bonus · Creep (Radiohead)", sideB: true }
];

const state = {
  opened: false,
  sealReady: false,
  isPaused: false,
  trackIdx: 0,
  activeAudio: els.audioCarta,
  duckedForVideo: false,
  wishTriggered: false,
  albumUnlocked: false,
  pinBuffer: "",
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
  moonMode: 0,
  treePartyUntil: 0,
  whiteCatTaps: 0,
  headphonesTaps: 0,
  noxTapTimes: [],
  ripples: [],
  shootingStars: [],
  fxStars: [],
  nextStarAt: 3400,
  wishPhraseIdx: 0,
  wireframes: [],
  trailParticles: [],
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
  eqTick: 0,
  tvChannel: 0,
  tvAsciiMode: false,
  tvAsciiRunning: false,
  lyricsBuilt: false,
  lyricLineNodes: [],
  activeLyricIdx: -1
};

const PHOSPHOR_RAMP = ["·", ":", "░", "▒", "▓"];
const TV_RAMP = ["·", "░", "▒", "✦", "▓"];
const ASCII_RAMP = " .:-=+*#%@";
const FIRE_CHARS = ["@", "#", "%", "*", "+", "^", ":", ".", "·"];
const EQ_BARS = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];
const ENVELOPE_GLYPHS = [".", ":", "+", "*", "░", "▒", "✦", "#"];

function isAnyModalOpen() {
  return (
    els.pinModal.classList.contains("is-open") ||
    els.albumModal.classList.contains("is-open") ||
    els.tvModal.classList.contains("is-open") ||
    els.lyricsModal.classList.contains("is-open") ||
    els.secretModal.classList.contains("is-open")
  );
}

/* =========================================================
   0. HÁPTICA + SONIDOS PROCEDURALES WEB AUDIO
   ========================================================= */
function haptic(pattern) {
  try { if (navigator && typeof navigator.vibrate === "function") navigator.vibrate(pattern); } catch (_) {}
}

function getSfxContext() {
  if (state.isPaused && !state.duckedForVideo) return null;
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
  tvStatic() {
    const ctx = getSfxContext(); if (!ctx) return;
    const now = ctx.currentTime, bufLen = Math.floor(ctx.sampleRate * 0.22);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
    const n = ctx.createBufferSource(); n.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.setValueAtTime(1400, now);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.09, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    n.connect(f); f.connect(g); g.connect(ctx.destination); n.start(now);
  },
  chime(freq = 660) {
    const ctx = getSfxContext(); if (!ctx) return;
    const now = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(freq, now); o.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.18);
    g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.045, now + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);
    o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.3);
  },
  unlockChord() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => setTimeout(() => SFX.chime(f), idx * 75));
  }
};

/* =========================================================
   1. RENDERIZADORES: BRAILLE HD (FOTOS) & ASCII NEÓN (TV GIRL)
   ========================================================= */
const BRAILLE_BITS = [[0x01, 0x08], [0x02, 0x10], [0x04, 0x20], [0x40, 0x80]];
const BAYER_2X2 = [[0.24, 0.56], [0.72, 0.40]];

function renderImageToBrailleCanvas(canvas, imgSrc, cols = 42, options = {}) {
  const { bg = "#090708", boost = 1.22, tintTv = false } = options;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext("2d");
    const cellW = W / cols, cellH = cellW * 1.85;
    const rows = Math.max(6, Math.floor(H / cellH));
    const pw = cols * 2, ph = rows * 4;

    const off = document.createElement("canvas");
    off.width = pw; off.height = ph;
    const octx = off.getContext("2d", { willReadFrequently: true });

    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    const imgRatio = img.width / img.height, boxRatio = W / H;
    if (imgRatio > boxRatio) { sw = img.height * boxRatio; sx = (img.width - sw) / 2; }
    else { sh = img.width / boxRatio; sy = (img.height - sh) * 0.22; }
    octx.drawImage(img, sx, sy, sw, sh, 0, 0, pw, ph);
    const pixels = octx.getImageData(0, 0, pw, ph).data;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.font = `${Math.max(7, cellH * 1.02).toFixed(1)}px "JetBrains Mono", "Segoe UI Symbol", monospace`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let mask = 0, sumR = 0, sumG = 0, sumB = 0, count = 0;
        for (let dyi = 0; dyi < 4; dyi++) {
          for (let dxi = 0; dxi < 2; dxi++) {
            const px = c * 2 + dxi, py = r * 4 + dyi;
            const idx = (py * pw + px) * 4;
            const R = pixels[idx], G = pixels[idx + 1], B = pixels[idx + 2];
            const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
            if (lum > BAYER_2X2[py & 1][px & 1] * 0.62) {
              mask |= BRAILLE_BITS[dyi][dxi];
              sumR += R; sumG += G; sumB += B; count++;
            }
          }
        }
        if (mask === 0) {
          const idx = ((r * 4) * pw + (c * 2)) * 4;
          ctx.fillStyle = `rgba(${Math.min(255, pixels[idx] + 24)},${Math.min(255, pixels[idx + 1] + 20)},${Math.min(255, pixels[idx + 2] + 18)},0.28)`;
          ctx.fillText("⠁", (c + 0.5) * cellW, (r + 0.5) * cellH);
          continue;
        }
        let R = sumR / count, G = sumG / count, B = sumB / count;
        if (tintTv) {
          R = Math.min(255, Math.round(R * 1.12 + 26));
          G = Math.min(255, Math.round(G * 0.88 + 10));
          B = Math.min(255, Math.round(B * 1.16 + 34));
        } else {
          R = Math.min(255, Math.round(R * boost + 16));
          G = Math.min(255, Math.round(G * boost + 12));
          B = Math.min(255, Math.round(B * boost + 8));
        }
        ctx.fillStyle = `rgb(${R},${G},${B})`;
        ctx.fillText(String.fromCharCode(0x2800 + mask), (c + 0.5) * cellW, (r + 0.5) * cellH);
      }
    }
  };
  img.src = imgSrc;
}

function renderImageToNeonAsciiCanvas(canvas, imgSrc, cols = 48) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext("2d");
    const cellW = W / cols, cellH = cellW * 1.48;
    const rows = Math.max(8, Math.floor(H / cellH));

    const off = document.createElement("canvas");
    off.width = cols; off.height = rows;
    const octx = off.getContext("2d", { willReadFrequently: true });
    const imgRatio = img.width / img.height, boxRatio = W / H;
    let dx = 0, dy = 0, dw = cols, dh = rows;
    if (imgRatio > boxRatio) { dh = Math.max(1, Math.round(cols / (imgRatio * 1.48))); dy = Math.floor((rows - dh) / 2); }
    else { dw = Math.max(1, Math.round(rows * 1.48 * imgRatio)); dx = Math.floor((cols - dw) / 2); }
    octx.fillStyle = "#000"; octx.fillRect(0, 0, cols, rows);
    octx.drawImage(img, 0, 0, img.width, img.height, dx, dy, dw, dh);
    const pixels = octx.getImageData(0, 0, cols, rows).data;

    ctx.fillStyle = "#07040c"; ctx.fillRect(0, 0, W, H);
    ctx.font = `600 ${Math.max(5.5, cellH * 0.92).toFixed(1)}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = (r * cols + c) * 4;
        const R = pixels[idx], G = pixels[idx + 1], B = pixels[idx + 2];
        const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
        if (lum < 0.08) continue;
        const ch = ASCII_RAMP[Math.min(ASCII_RAMP.length - 1, Math.max(1, Math.floor(lum * ASCII_RAMP.length)))];
        ctx.fillStyle = `rgb(${Math.min(255, Math.round(R * 1.18 + 18))},${Math.min(255, Math.round(G * 1.05 + 8))},${Math.min(255, Math.round(B * 1.2 + 22))})`;
        ctx.fillText(ch, (c + 0.5) * cellW, (r + 0.5) * cellH);
      }
    }
  };
  img.src = imgSrc;
}

function hydrateAllBrailleImages() {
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
   2. CIELO NOCTURNO: LUNA BRAILLE + ÁRBOL 3D + NIEVE + OPTIMIZACIÓN MÓVIL
   ========================================================= */
function startNocturnalSky() {
  const canvas = els.skyCanvas;
  const ctx = canvas.getContext("2d");
  const snowChars = [".", "·", ":", "+", "*", "°", "✦"];
  let w = 0, h = 0, flakes = [];

  const treePoints = [];
  for (let i = 0; i < 115; i++) {
    treePoints.push({ yNorm: i / 114, angle: i * 0.62, radius: (i / 114) * 44, isOrnament: i > 5 && i % 7 === 0, ornKind: i % 3 });
  }

  const moonDots = [];
  for (let gy = -24; gy <= 24; gy += 4) {
    for (let gx = -24; gx <= 24; gx += 4) {
      const dOuter = Math.hypot(gx, gy), dInner = Math.hypot(gx - 9, gy + 3);
      if (dOuter <= 23 && dInner >= 17) {
        const edge = 1 - Math.abs(dOuter - 18) / 22;
        moonDots.push({ gx, gy, ch: edge > 0.72 ? "⣿" : edge > 0.45 ? "⣶" : "⣤" });
      }
    }
  }

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(140, Math.max(68, Math.floor((w * h) / 12200)));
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
    if (!els.tvModal.classList.contains("is-open")) spawnMagicTrail(x, y);
    if (!state.gyroEnabled) applySheenOnly((x / window.innerWidth - 0.5) * 1.4, (y / window.innerHeight - 0.5) * 1.4);
  };
  window.addEventListener("mousemove", (e) => handlePointer(e.clientX, e.clientY));
  window.addEventListener("touchmove", (e) => { if (e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  window.addEventListener("pointerdown", (e) => {
    if (!isAnyModalOpen()) state.ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: Math.min(250, Math.max(140, w * 0.34)), alpha: 0.72, isTv: state.sideBMode });
  }, { passive: true });

  function spawnShootingStar() {
    const startX = Math.random() * w * 0.72 + w * 0.1, startY = Math.random() * h * 0.32;
    const speed = 7.6 + Math.random() * 3.8, angle = Math.PI * (0.15 + Math.random() * 0.12);
    state.shootingStars.push({ x: startX, y: startY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, len: 86 + Math.random() * 55, life: 1, decay: 0.017 + Math.random() * 0.008 });
  }

  window.launchWishStar = (x, y) => {
    const phrase = CONFIG.shootingWishPhrases[state.wishPhraseIdx % CONFIG.shootingWishPhrases.length];
    state.wishPhraseIdx++;
    const sx = x != null ? x : w * (0.14 + Math.random() * 0.48);
    const sy = y != null ? y : h * (0.12 + Math.random() * 0.2);
    const speed = 8.4 + Math.random() * 3.2, angle = Math.PI * (0.14 + Math.random() * 0.12);
    state.fxStars.push({ x: sx, y: sy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, len: 105 + Math.random() * 45, life: 1, decay: 0.017 });
    ensureFxLoop();
    spawnFloatingPhrase(Math.min(w - 96, Math.max(96, sx + 75)), Math.max(76, sy + 28), phrase, true);
    haptic(12); SFX.chime(880);
  };

  let frameSkip = 0;
  function loop(now) {
    const tNow = now || 0;
    const beat = sampleAudioEnergy(tNow);
    updateEqualizerText(tNow, beat);

    // Optimización móvil: si un modal tapa el fondo, reducir frecuencia de dibujado del cielo
    if (isAnyModalOpen()) {
      frameSkip++;
      if (frameSkip % 4 !== 0) { requestAnimationFrame(loop); return; }
    }

    const isTv = state.sideBMode;
    ctx.clearRect(0, 0, w, h);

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
    ctx.fillStyle = lantern; ctx.fillRect(0, 0, w, h);

    // Luna creciente Braille (con Easter egg de cambio de aura!)
    const moonX = w < 620 ? 54 : Math.max(76, w * 0.11);
    const moonY = w < 620 ? 58 : Math.max(78, h * 0.13);
    const moonScale = w < 620 ? 0.78 : 1.08;
    const moonPulse = 0.76 + Math.sin(tNow * 0.0018) * 0.16 + beat * 0.15;
    const moonRgb = isTv || state.moonMode === 1 ? "255, 160, 212" : state.moonMode === 2 ? "145, 190, 255" : "246, 224, 155";
    const moonHalo = ctx.createRadialGradient(moonX, moonY, 4, moonX, moonY, 56 * moonScale);
    moonHalo.addColorStop(0, `rgba(${moonRgb}, ${(0.24 * moonPulse).toFixed(2)})`);
    moonHalo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = moonHalo;
    ctx.beginPath(); ctx.arc(moonX, moonY, 56 * moonScale, 0, Math.PI * 2); ctx.fill();

    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `${Math.round(9 * moonScale)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = `rgba(${moonRgb}, ${(0.76 * moonPulse).toFixed(2)})`;
    for (let m = 0; m < moonDots.length; m++) {
      const md = moonDots[m];
      ctx.fillText(md.ch, moonX + md.gx * moonScale, moonY + md.gy * moonScale);
    }

    // Árbol 3D giratorio (con Easter egg modo fiesta!)
    const treeX = w < 620 ? w - 48 : w - Math.max(84, w * 0.1);
    const treeBaseY = h - 22;
    const treeH = w < 620 ? 96 : 138;
    const treeScale = w < 620 ? 0.72 : 1;
    const party = tNow < state.treePartyUntil;
    const rot = tNow * (party ? 0.0032 : 0.0009);

    ctx.font = `${Math.round((party ? 16 : 13) * treeScale)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = party ? "#ffffff" : isTv ? "rgba(255, 165, 215, 0.9)" : `rgba(255, 228, 130, ${(0.78 + beat * 0.22).toFixed(2)})`;
    ctx.fillText("✦", treeX, treeBaseY - treeH - 8);

    for (let i = 0; i < treePoints.length; i++) {
      const tp = treePoints[i];
      const a = tp.angle + rot, z = Math.cos(a);
      const px = treeX + Math.sin(a) * tp.radius * treeScale;
      const py = treeBaseY - (1 - tp.yNorm) * treeH;
      const depthAlpha = 0.16 + ((z + 1) * 0.5) * (party ? 0.8 : 0.52);

      ctx.font = `${Math.round((8.5 + (z + 1) * 1.6) * treeScale)}px "JetBrains Mono", monospace`;
      if (tp.isOrnament || (party && i % 3 === 0)) {
        const blink = party ? 1 : 0.65 + Math.sin(tNow * 0.004 + i) * 0.35;
        if (isTv) ctx.fillStyle = tp.ornKind === 0 ? `rgba(255, 79, 163, ${Math.min(1, depthAlpha * 1.4 * blink)})` : `rgba(122, 162, 255, ${Math.min(1, depthAlpha * 1.4 * blink)})`;
        else ctx.fillStyle = tp.ornKind === 0 ? `rgba(224, 83, 104, ${Math.min(1, depthAlpha * 1.4 * blink)})` : tp.ornKind === 1 ? `rgba(235, 204, 117, ${Math.min(1, depthAlpha * 1.4 * blink)})` : `rgba(255, 248, 225, ${Math.min(1, depthAlpha * 1.3 * blink)})`;
        ctx.fillText(tp.ornKind === 2 ? "✦" : "@", px, py);
      } else {
        ctx.fillStyle = isTv ? `rgba(110, 145, 235, ${(depthAlpha * 0.72).toFixed(2)})` : `rgba(91, 163, 108, ${(depthAlpha * 0.86).toFixed(2)})`;
        ctx.fillText(z > 0.25 ? "⣿" : z > -0.25 ? "*" : "·", px, py);
      }
    }

    ctx.fillStyle = "rgba(166, 124, 82, 0.45)";
    ctx.font = `${Math.round(10 * treeScale)}px "JetBrains Mono", monospace`;
    ctx.fillText("|||", treeX, treeBaseY + 6);

    if (tNow > state.nextStarAt && !isAnyModalOpen()) { spawnShootingStar(); state.nextStarAt = tNow + 6200 + Math.random() * 4400; }
    for (let s = state.shootingStars.length - 1; s >= 0; s--) {
      const st = state.shootingStars[s];
      st.x += st.vx; st.y += st.vy; st.life -= st.decay;
      if (st.life <= 0) { state.shootingStars.splice(s, 1); continue; }
      const tailX = st.x - (st.vx / 9) * st.len, tailY = st.y - (st.vy / 9) * st.len;
      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 250, 235, ${st.life})`);
      grad.addColorStop(0.45, isTv ? `rgba(255, 105, 185, ${st.life * 0.78})` : `rgba(235, 204, 117, ${st.life * 0.72})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.save(); ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(tailX, tailY); ctx.stroke(); ctx.restore();
    }

    for (let r = state.ripples.length - 1; r >= 0; r--) {
      const rp = state.ripples[r];
      rp.r += 4.2; rp.alpha = Math.max(0, 0.72 * (1 - rp.r / rp.maxR));
      if (rp.r >= rp.maxR) { state.ripples.splice(r, 1); continue; }
      ctx.save(); ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = rp.isTv ? `rgba(255, 79, 163, ${rp.alpha * 0.55})` : `rgba(235, 204, 117, ${rp.alpha * 0.45})`;
      ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore();
    }

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += 0.02 + beat * 0.018;
      f.y += f.vy * (isTv ? 1.3 : 1); f.x += f.vx + Math.sin(f.phase) * 0.2;
      if (f.y > h + 16) { f.y = -14; f.x = Math.random() * w; }
      if (f.x < -16) f.x = w + 14; if (f.x > w + 16) f.x = -14;

      const dist = Math.hypot(f.x - state.pointerX, f.y - state.pointerY);
      const boost = Math.max(0, 1 - dist / 240);
      const twinkle = 0.65 + Math.sin(f.phase * 1.9) * 0.35;
      const alpha = Math.min(0.95, (f.baseAlpha + boost * 0.48 + beat * 0.28) * twinkle);

      ctx.font = `${f.size}px "JetBrains Mono", monospace`;
      if (isTv) ctx.fillStyle = i % 2 === 0 ? `rgba(255, 130, 195, ${alpha})` : `rgba(130, 170, 255, ${alpha})`;
      else ctx.fillStyle = boost > 0.22 || beat > 0.32 ? `rgba(242, 208, 128, ${alpha})` : `rgba(222, 203, 172, ${alpha})`;
      ctx.fillText(f.char, f.x, f.y);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* =========================================================
   3. BOTÁNICA NAVIDEÑA VIVA E INTERACTIVA
   ========================================================= */
function startInteractiveBotanical() {
  if (state.botanicalRunning || !els.botanicalCanvas) return;
  state.botanicalRunning = true;
  const cv = els.botanicalCanvas, ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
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
    const mx = ((clientX - r.left) / r.width) * W, my = ((clientY - r.top) / r.height) * H;
    let closest = motifs[0], minD = 9999;
    motifs.forEach((m) => { const d = Math.hypot(m.x - mx, m.y - my); if (d < minD) { minD = d; closest = m; } });
    if (minD < 95) {
      closest.vel = 0.24;
      if (emit) { emitGoldSparkles(clientX, clientY, 12); haptic(10); SFX.chime(closest.kind === "poinsettia" ? 740 : 880); }
    }
  }
  cv.addEventListener("click", (e) => bounceNear(e.clientX, e.clientY, true));
  cv.addEventListener("mousemove", (e) => { if (Math.random() < 0.25) bounceNear(e.clientX, e.clientY, false); });

  function drawPoinsettia(x, y, s, alpha) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = alpha;
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.fillStyle = "#e05368"; ctx.shadowColor = "rgba(224, 83, 104, 0.55)"; ctx.shadowBlur = 6;
      ctx.fillText("⣿", Math.cos(a) * 10, Math.sin(a) * 10);
      ctx.fillText("*", Math.cos(a) * 17, Math.sin(a) * 17);
    }
    ctx.fillStyle = "#ebcc75"; ctx.shadowColor = "rgba(235, 204, 117, 0.85)"; ctx.shadowBlur = 8;
    ctx.fillText("✦", 0, 0); ctx.restore();
  }

  function drawHolly(x, y, s, alpha) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = alpha;
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillStyle = "#5ba36c"; ctx.shadowColor = "rgba(91, 163, 108, 0.55)"; ctx.shadowBlur = 6;
    ctx.fillText("⣶⣿", -14, -5); ctx.fillText("⣿⣶", 14, -5); ctx.fillText("⣤⣶", -11, 7); ctx.fillText("⣶⣤", 11, 7);
    ctx.fillStyle = "#e05368"; ctx.fillText("●", -3, 0); ctx.fillText("●", 3, 2); ctx.fillText("●", 0, -4);
    ctx.restore();
  }

  function frame(now) {
    if (els.letterPanel.hidden || isAnyModalOpen()) { requestAnimationFrame(frame); return; }
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const span = (W - 60) * intro.progress;
    ctx.font = '10px "JetBrains Mono", monospace';
    for (let x = 30; x < 30 + span; x += 14) {
      if (x > 232 && x < 368) continue;
      const waveY = 36 + Math.sin(x * 0.06 + (now || 0) * 0.002) * 5;
      ctx.fillStyle = x % 28 === 0 ? "rgba(235, 204, 117, 0.5)" : "rgba(91, 163, 108, 0.5)";
      ctx.fillText(x % 28 === 0 ? "·" : "~", x, waveY);
    }
    ctx.globalAlpha = intro.progress;
    ctx.font = '500 11.5px "JetBrains Mono", monospace';
    ctx.fillStyle = "#ebcc75"; ctx.shadowColor = "rgba(235, 204, 117, 0.45)"; ctx.shadowBlur = 8;
    ctx.fillText("· 25 · 12 · NAVIDAD ·", W / 2, 36);
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;

    motifs.forEach((m, idx) => {
      m.vel += (1 - m.scale) * 0.16; m.vel *= 0.78; m.scale += m.vel;
      const pulse = 1 + state.audioEnergy * 0.1 + Math.sin((now || 0) * 0.003 + idx) * 0.04;
      const alpha = Math.max(0, Math.min(1, intro.progress * 1.4 - idx * 0.08));
      if (alpha <= 0) return;
      if (m.kind === "poinsettia") drawPoinsettia(m.x, m.y, m.scale * pulse, alpha);
      else if (m.kind === "holly") drawHolly(m.x, m.y, m.scale * pulse, alpha);
      else {
        ctx.save(); ctx.translate(m.x, m.y); ctx.scale(m.scale * pulse, m.scale * pulse); ctx.globalAlpha = alpha;
        ctx.font = '14px "JetBrains Mono", monospace'; ctx.fillStyle = "#ffe596"; ctx.shadowColor = "rgba(235, 204, 117, 0.85)"; ctx.shadowBlur = 10;
        ctx.fillText("✦", 0, 0); ctx.restore();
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
  const cv = els.envelopeCanvas, ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
  const left = 44, right = W - 44, top = 56, bottom = H - 36, midX = W / 2, midY = top + (bottom - top) * 0.52;
  const points = [];
  function addSeg(x1, y1, x2, y2, steps, color, kind = "body") {
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      points.push({ sx: Math.random() * W, sy: Math.random() * H, tx: x1 + (x2 - x1) * f, ty: y1 + (y2 - y1) * f, color, kind, char: ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)] });
    }
  }
  addSeg(left, top, right, top, 38, "#e6d2ad"); addSeg(right, top, right, bottom, 22, "#d4bc92");
  addSeg(right, bottom, left, bottom, 38, "#bfa274"); addSeg(left, bottom, left, top, 22, "#d4bc92");
  addSeg(left, bottom, midX - 24, midY - 4, 16, "#9c825a"); addSeg(right, bottom, midX + 24, midY - 4, 16, "#9c825a");
  addSeg(left, top, midX, midY, 24, "#ebcc75", "flap"); addSeg(right, top, midX, midY, 24, "#ebcc75", "flap");

  const sealPts = [];
  for (let r = 6; r <= 24; r += 6) {
    const n = Math.round(r * 1.15);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      sealPts.push({ tx: midX + Math.cos(a) * r, ty: midY + Math.sin(a) * r, side: Math.cos(a) < 0 ? -1 : 1, char: r > 18 ? "⣿" : "@", color: r > 18 ? "#8b2332" : "#e05368" });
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
    ctx.clearRect(0, 0, W, H); ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = '11px "JetBrains Mono", monospace';
    const ease = 1 - Math.pow(1 - anim.form, 3);
    const floatY = state.sealReady && !state.opened ? Math.sin((now || 0) * 0.0025) * 4 : 0;

    if (ease > 0.7) {
      ctx.fillStyle = `rgba(235, 204, 117, ${(((ease - 0.7) / 0.3) * 0.14).toFixed(3)})`;
      for (let gx = left + 16; gx < right - 10; gx += 18) for (let gy = top + 14; gy < bottom - 10; gy += 16) ctx.fillText("·", gx, gy + floatY);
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
      let cx = p.sx + (p.tx - p.sx) * ease, cy = p.sy + (p.ty - p.sy) * ease;
      if (p.kind === "flap" && anim.flapOpen > 0) cy = top + (p.ty - top) * Math.cos(anim.flapOpen * Math.PI);
      if (Math.random() < 0.05 && anim.form < 0.9) p.char = ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)];
      ctx.fillStyle = p.color; ctx.globalAlpha = 0.35 + ease * 0.65;
      ctx.fillText(p.char, cx, cy + floatY);
    }

    if (ease > 0.85) {
      const ta = (ease - 0.85) / 0.15;
      ctx.globalAlpha = ta * 0.8; ctx.fillStyle = "#b8a58e"; ctx.font = '9.5px "JetBrains Mono", monospace';
      ctx.fillText("╭25·DIC╮ ~~~", right - 58, top + 20 + floatY);
      ctx.fillStyle = "#f2e6d0"; ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillText("PARA: ANIEERX ♡", midX, bottom - 22 + floatY);
    }

    if (anim.sealDrop > 0.01) {
      const pulse = state.sealReady && !state.opened ? 1 + Math.sin((now || 0) * 0.005) * 0.06 : 1;
      const sc = (2.1 - anim.sealDrop * 1.1) * pulse;
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      for (let i = 0; i < sealPts.length; i++) {
        const sp = sealPts[i];
        ctx.fillStyle = sp.color; ctx.globalAlpha = Math.max(0, anim.sealDrop * (1 - anim.crack));
        ctx.fillText(sp.char, midX + (sp.tx - midX) * sc + sp.side * anim.crack * 34, midY + (sp.ty - midY) * sc + anim.crack * 16 + floatY);
      }
      if (anim.crack < 0.5) {
        ctx.fillStyle = "#fff4cf"; ctx.font = 'bold 15px "Cormorant Garamond", serif';
        ctx.globalAlpha = anim.sealDrop * (1 - anim.crack * 2);
        ctx.fillText("A", midX, midY + 1 + floatY);
      }
    }

    if (anim.form > 0.15 && anim.form < 0.98) {
      const g = ctx.createLinearGradient(left, anim.scanY, right, anim.scanY);
      g.addColorStop(0, "rgba(235, 204, 117, 0)"); g.addColorStop(0.5, "rgba(235, 204, 117, 0.8)"); g.addColorStop(1, "rgba(235, 204, 117, 0)");
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(left, anim.scanY, right - left, 2.2);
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
      onComplete: () => { const r = cv.getBoundingClientRect(); emitGoldSparkles(r.left + r.width / 2, r.top + r.height * 0.52, 18); haptic([20, 28, 12]); }
    }, "-=0.1")
    .to(els.envelopeHint, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", onComplete: () => { state.sealReady = true; } });

  function triggerOpen() {
    if (!state.sealReady || state.opened) return;
    state.opened = true;
    enableGyroTilt(); startInitialAudio(); haptic([18, 25, 35]); SFX.waxCrack();
    const r = cv.getBoundingClientRect();
    emitGoldSparkles(r.left + r.width / 2, r.top + r.height * 0.52, 24);
    gsap.timeline()
      .to(els.envelopeHint, { opacity: 0, y: -8, duration: 0.3 })
      .to(anim, { crack: 1, duration: 0.52, ease: "power2.in" }, "<")
      .to(anim, { flapOpen: 1, duration: 0.8, ease: "power2.inOut" }, "-=0.15")
      .to(anim, { letterRise: 1, duration: 0.72, ease: "power3.out" }, "-=0.25")
      .to(els.envelopeScene, { opacity: 0, scale: 0.94, y: 20, duration: 0.48, ease: "power2.in", onComplete: () => { anim.alive = false; els.envelopeScene.style.display = "none"; openLetterScene(); } });
  }

  cv.addEventListener("click", triggerOpen);
  cv.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerOpen(); } });
}

/* =========================================================
   5. CALIGRAFÍA MAGNÉTICA "ANIEERX ♡" SIEMPRE VIVA
   ========================================================= */
function animateAnieerxMagnetic(onComplete) {
  const cv = els.anieerxCanvas, ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  const pathIds = ["src-anieerx-1", "src-anieerx-2", "src-anieerx-3", "src-anieerx-4"];
  const pts = [], scaleX = W / 420, scaleY = H / 148;

  pathIds.forEach((id) => {
    const p = document.getElementById(id), len = p.getTotalLength();
    for (let d = 0; d <= len; d += 4.0) {
      const pt = p.getPointAtLength(d);
      const tx = pt.x * scaleX + 16, ty = pt.y * scaleY;
      const angle = Math.random() * Math.PI * 2, spread = 24 + Math.random() * 56;
      pts.push({ sx: tx + Math.cos(angle) * spread, sy: ty + Math.sin(angle) * spread, tx, ty, isHeart: pt.x > 296, char: d % 12 < 4 ? "⣿" : d % 8 < 4 ? "⣶" : "*", delay: pts.length * 0.0042 });
    }
  });

  state.anieerxPoints = pts;
  const startTime = performance.now();
  let notified = false;
  if (state.anieerxLoopRunning) return;
  state.anieerxLoopRunning = true;

  function render(now) {
    if (els.letterPanel.hidden || isAnyModalOpen()) { requestAnimationFrame(render); return; }
    const elapsed = (now - startTime) / 1000;
    ctx.clearRect(0, 0, W, H); ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const shimmerPos = ((now * 0.09) % (pts.length + 36)) - 18;
    const heartPulse = 1 + Math.sin(now * 0.0055) * 0.08 + state.audioEnergy * 0.14;
    let allSettled = true;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], localT = Math.max(0, Math.min(1, (elapsed - p.delay) / 0.62));
      if (localT < 1) allSettled = false;
      if (localT <= 0.01) continue;
      const ease = 1 - Math.pow(1 - localT, 3);
      let cx = p.sx + (p.tx - p.sx) * ease, cy = p.sy + (p.ty - p.sy) * ease;
      if (p.isHeart && allSettled) { cx = 342 + (cx - 342) * heartPulse; cy = 114 + (cy - 114) * heartPulse; }
      const isSpark = localT < 0.92 || (allSettled && Math.abs(i - shimmerPos) < 7);
      ctx.font = isSpark ? 'bold 11px "JetBrains Mono", monospace' : 'bold 9.5px "JetBrains Mono", monospace';
      if (isSpark && localT < 0.92) { ctx.fillStyle = "#ffffff"; ctx.shadowColor = "#fff4cf"; ctx.shadowBlur = 10; }
      else if (isSpark) { ctx.fillStyle = p.isHeart ? "#ffc2dc" : "#fff7d6"; ctx.shadowColor = p.isHeart ? "#ff4fa3" : "#ebcc75"; ctx.shadowBlur = 10; }
      else { ctx.fillStyle = p.isHeart ? "#ff5c8a" : "#ebcc75"; ctx.shadowColor = p.isHeart ? "rgba(255, 92, 138, 0.55)" : "rgba(235, 204, 117, 0.42)"; ctx.shadowBlur = 5; }
      ctx.globalAlpha = Math.min(1, localT * 1.4);
      ctx.fillText(localT < 0.65 ? "✦" : p.char, cx, cy);
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    if (!notified && elapsed > 1.75) { notified = true; if (onComplete) onComplete(); }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}

/* =========================================================
   6. FIRMA "NOX" CON FUEGO Y BRASAS VIVAS + TRIPLE TOQUE EASTER EGG
   ========================================================= */
function startNoxFireLoop() {
  if (state.noxLoopRunning) return;
  state.noxLoopRunning = true;
  const cv = els.noxFireCanvas, ctx = cv.getContext("2d"), W = cv.width, H = cv.height;

  function render(now) {
    if (els.letterPanel.hidden || isAnyModalOpen()) { requestAnimationFrame(render); return; }
    ctx.clearRect(0, 0, W, H); ctx.textAlign = "center"; ctx.textBaseline = "middle";

    if (state.signatureDone && state.noxDrawnPoints.length > 0 && Math.random() < 0.24) {
      const ember = state.noxDrawnPoints[Math.floor(Math.random() * state.noxDrawnPoints.length)];
      ember.heat = Math.max(ember.heat, 0.52);
      state.noxFireParticles.push({ x: ember.x + (Math.random() - 0.5) * 4, y: ember.y - 2, vx: (Math.random() - 0.5) * 0.45, vy: -(0.45 + Math.random() * 0.85), size: 7.5 + Math.random() * 3, life: 0.72, decay: 0.022 + Math.random() * 0.018 });
    }

    ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
    const coalPulse = 0.12 + Math.sin((now || 0) * 0.004) * 0.07;
    for (let i = 0; i < state.noxDrawnPoints.length; i++) {
      const pt = state.noxDrawnPoints[i];
      if (pt.heat > coalPulse) pt.heat *= 0.972;
      ctx.fillStyle = pt.heat > 0.55 ? "rgba(255, 214, 96, 0.98)" : pt.heat > 0.24 ? "rgba(242, 122, 36, 0.92)" : "rgba(228, 178, 118, 0.9)";
      ctx.shadowColor = pt.heat > 0.22 ? "rgba(255, 120, 20, 0.78)" : "rgba(235, 204, 117, 0.3)";
      ctx.shadowBlur = pt.heat > 0.22 ? 8 : 4;
      ctx.fillText(pt.char, pt.x, pt.y);
    }
    ctx.shadowBlur = 0;

    for (let i = state.noxFireParticles.length - 1; i >= 0; i--) {
      const p = state.noxFireParticles[i];
      p.x += p.vx + Math.sin(p.life * 12) * 0.35; p.y += p.vy; p.life -= p.decay;
      if (p.life <= 0) { state.noxFireParticles.splice(i, 1); continue; }
      const ch = FIRE_CHARS[Math.min(FIRE_CHARS.length - 1, Math.floor((1 - p.life) * FIRE_CHARS.length))];
      ctx.font = `${p.size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = p.life > 0.76 ? `rgba(255, 252, 224, ${p.life})` : p.life > 0.5 ? `rgba(255, 192, 48, ${p.life})` : p.life > 0.26 ? `rgba(238, 86, 22, ${p.life})` : `rgba(145, 118, 106, ${p.life * 1.4})`;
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
    state.noxFireParticles.push({ x: x + (Math.random() - 0.5) * 8, y: y + (Math.random() - 0.5) * 4, vx: (Math.random() - 0.5) * 0.95, vy: -(0.9 + Math.random() * 1.7), size: 9 + Math.random() * 4, life: 1, decay: 0.028 + Math.random() * 0.024 });
  }
  startNoxFireLoop();
}

function triggerNoxSignatureIfReady(onComplete) {
  if (state.signatureStarted) return;
  state.signatureStarted = true;
  state.noxDrawnPoints = []; state.signatureDone = false;
  const strokes = ["src-nox-1", "src-nox-2", "src-nox-3"].map((id) => {
    const p = document.getElementById(id), len = p.getTotalLength(), pts = [];
    for (let d = 0; d <= len; d += 3.6) { const pt = p.getPointAtLength(d); pts.push({ x: pt.x, y: pt.y, char: d % 10 < 4 ? "⣿" : "#", heat: 1 }); }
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
    const proxy = { idx: 0 }; let lastAdded = 0;
    tl.to(proxy, {
      idx: pts.length, duration: durations[sIdx], ease: sIdx === 2 ? "power2.inOut" : "power1.inOut",
      onStart: () => { haptic(12); SFX.fireCrackle(durations[sIdx]); startNoxFireLoop(); },
      onUpdate: () => {
        const target = Math.floor(proxy.idx);
        while (lastAdded < target) { const pt = pts[lastAdded]; state.noxDrawnPoints.push(pt); if (lastAdded % 2 === 0) spawnNoxAsciiFire(pt.x, pt.y, 3); lastAdded++; }
      }
    }, sIdx === 0 ? "+=0.05" : "-=0.06");
  });
}

function reigniteNoxAsciiFire(evt) {
  if (!state.signatureDone || state.noxDrawnPoints.length === 0) return;
  const now = performance.now();
  state.noxTapTimes = state.noxTapTimes.filter((t) => now - t < 2400);
  state.noxTapTimes.push(now);
  const isTriple = state.noxTapTimes.length >= 3;
  if (isTriple) state.noxTapTimes = [];

  haptic(isTriple ? [20, 28, 20, 28, 30] : [14, 22, 14]);
  SFX.fireCrackle(isTriple ? 1.8 : 1.1);
  if (isTriple) {
    SFX.unlockChord();
    const r = els.noxFireCanvas.getBoundingClientRect();
    spawnFloatingPhrase(evt && evt.clientX ? evt.clientX : r.left + r.width / 2, r.top + 10, "hecho con el corazón para ti", false);
    emitGoldSparkles(r.left + r.width / 2, r.top + r.height / 2, 26);
  }
  state.noxDrawnPoints.forEach((p) => { p.heat = 1; });
  let bursts = 0;
  const maxBursts = isTriple ? 22 : 11;
  const timer = setInterval(() => {
    bursts++;
    for (let k = 0; k < (isTriple ? 9 : 6); k++) {
      const pt = state.noxDrawnPoints[Math.floor(Math.random() * state.noxDrawnPoints.length)];
      if (pt) spawnNoxAsciiFire(pt.x, pt.y, isTriple ? 3 : 2);
    }
    if (bursts >= maxBursts) clearInterval(timer);
  }, 90);
}

/* =========================================================
   7. VINILO GIRATORIO + ECUALIZADOR EN VIVO
   ========================================================= */
function updateEqualizerText(tMs, beat) {
  state.eqTick++;
  if (state.eqTick % 4 !== 0) return;
  const active = state.opened && !state.isPaused && !state.duckedForVideo;
  function buildBars(count) {
    let out = "";
    for (let i = 0; i < count; i++) {
      let v = 0;
      if (active) {
        if (state.analyser && state.freqData) v = state.freqData[Math.min(state.freqData.length - 1, i * 2 + 1)] / 255;
        if (v < 0.05) v = Math.max(0.08, Math.min(0.95, beat * 1.4 + Math.sin(tMs * 0.008 + i * 1.1) * 0.32 + 0.25));
      }
      out += EQ_BARS[Math.min(EQ_BARS.length - 1, Math.max(0, Math.floor(v * EQ_BARS.length)))];
    }
    return out;
  }
  if (els.miniEq && !els.musicDock.hidden) els.miniEq.textContent = buildBars(5);
  if (els.playerEq && els.secretModal.classList.contains("is-open")) els.playerEq.textContent = buildBars(7);
}

function startAsciiVinylLoop() {
  if (state.vinylLoopRunning) return;
  state.vinylLoopRunning = true;
  const cv = els.vinylCanvas, ctx = cv.getContext("2d"), W = cv.width, H = cv.height, cx = W / 2, cy = H / 2;
  const rings = [{ r: 44, n: 32, ch: "⣿", col: "#ff4fa3" }, { r: 34, n: 26, ch: "⣶", col: "#7aa2ff" }, { r: 24, n: 18, ch: "·", col: "#ff99cc" }, { r: 13, n: 10, ch: "@", col: "#ebcc75" }];
  function draw() {
    if (!els.secretModal.classList.contains("is-open")) { state.vinylLoopRunning = false; return; }
    if (!state.isPaused && !state.duckedForVideo) state.vinylAngle += 0.032 + state.audioEnergy * 0.025;
    ctx.clearRect(0, 0, W, H); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = '8px "JetBrains Mono", monospace';
    rings.forEach((ring, rIdx) => {
      const dir = rIdx % 2 === 0 ? 1 : -1;
      for (let i = 0; i < ring.n; i++) {
        const a = (i / ring.n) * Math.PI * 2 + state.vinylAngle * dir;
        ctx.fillStyle = i % 4 === 0 ? "#ffffff" : ring.col;
        ctx.fillText(i % 5 === 0 ? "✦" : ring.ch, cx + Math.cos(a) * ring.r, cy + Math.sin(a) * ring.r);
      }
    });
    ctx.fillStyle = "#fff"; ctx.fillText("◉", cx, cy);
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* =========================================================
   8. ANIMACIÓN DE LETRAS: DENSIDAD DE FÓSFORO + PISTAS PIN + VHS NEÓN
   ========================================================= */
function cancelPhosphorText(container) {
  const prev = state.activeTextTimers.get(container);
  if (prev) { cancelAnimationFrame(prev); state.activeTextTimers.delete(container); }
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function animatePhosphorTextFormation(container, fullText, options = {}) {
  const { charsPerSecond = 58, waveWidth = 10, isTv = false, highlights = [], pinClues = [], onComplete = null } = options;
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
      if (ch === "\n" || ch === " ") waveHtml += ch;
      else {
        const progress = 1 - (i - lockedCount) / waveWidth;
        waveHtml += `<span class="${glyphClass}">${ramp[Math.min(ramp.length - 1, Math.max(0, Math.floor(progress * ramp.length)))]}</span>`;
      }
    }

    if (lockedCount < total) {
      container.innerHTML = lockedPart + waveHtml;
      state.activeTextTimers.set(container, requestAnimationFrame(frame));
    } else {
      state.activeTextTimers.delete(container);
      let finalHtml = escapeHtml(fullText);
      highlights.forEach((h) => { finalHtml = finalHtml.replace(h.phrase, `<span class="${h.className}">${h.phrase}</span>`); });
      pinClues.forEach((c) => { finalHtml = finalHtml.replace(c.token, c.replace); });
      container.innerHTML = finalHtml;
      if (highlights.length) {
        container.querySelectorAll(".ink-underline, .ink-circle").forEach((el, idx) => setTimeout(() => el.classList.add("is-drawn"), 180 + idx * 340));
      }
      bindPinClueClicks(container);
      if (typeof onComplete === "function") onComplete();
    }
  }
  state.activeTextTimers.set(container, requestAnimationFrame(frame));
}

function bindPinClueClicks(root = document) {
  root.querySelectorAll(".pin-clue").forEach((el) => {
    if (el.dataset.clueBound) return;
    el.dataset.clueBound = "1";
    el.addEventListener("click", (evt) => {
      evt.stopPropagation();
      const msg = el.dataset.clue || el.closest("[data-clue]")?.dataset.clue || "parte del código secreto";
      const r = el.getBoundingClientRect();
      emitGoldSparkles(r.left + r.width / 2, r.top + r.height / 2, 10);
      spawnFloatingPhrase(r.left + r.width / 2, r.top - 6, msg, false);
      haptic(10); SFX.chime(820);
    });
  });
}

/* =========================================================
   9. PIN 25/11/26 VAULT (CANDADO SVG ANIMADO)
   ========================================================= */
function updatePinSlotsUI() {
  els.pinSlots.forEach((slot, i) => {
    const ch = state.pinBuffer[i];
    slot.textContent = ch != null ? ch : "_";
    slot.classList.toggle("is-filled", ch != null);
  });
}

function openPinModal() {
  if (state.albumUnlocked) { openAlbumModal(); return; }
  state.pinBuffer = "";
  updatePinSlotsUI();
  els.pinHint.classList.remove("is-error");
  els.pinHint.textContent = "Ingresa la fecha secreta escondida en los números dorados de la carta";
  els.pinLockSvg.classList.remove("is-unlocked");
  els.pinModal.classList.add("is-open");
  els.pinModal.setAttribute("aria-hidden", "false");
  els.pinScrollWrap.scrollTop = 0;
  document.body.style.overflow = "hidden";
  gsap.to(els.pinModal, { opacity: 1, duration: 0.35 });
  gsap.fromTo(els.pinCard, { scale: 0.9, y: 14 }, { scale: 1, y: 0, duration: 0.42, ease: "back.out(1.4)" });
  haptic(10); SFX.chime(560);
}

function closePinModal() {
  gsap.to(els.pinCard, { scale: 0.92, opacity: 0, duration: 0.22 });
  gsap.to(els.pinModal, {
    opacity: 0, duration: 0.26,
    onComplete: () => { els.pinModal.classList.remove("is-open"); els.pinModal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; gsap.set(els.pinCard, { opacity: 1, scale: 1 }); }
  });
}

function handlePinInput(key) {
  if (!els.pinModal.classList.contains("is-open") || state.albumUnlocked) return;
  if (key === "clear") { state.pinBuffer = ""; updatePinSlotsUI(); haptic(8); return; }
  if (key === "back") { state.pinBuffer = state.pinBuffer.slice(0, -1); updatePinSlotsUI(); haptic(8); return; }
  if (!/^\d$/.test(key) || state.pinBuffer.length >= 6) return;

  state.pinBuffer += key;
  updatePinSlotsUI();
  haptic(8); SFX.chime(500 + state.pinBuffer.length * 60);

  if (state.pinBuffer.length === 6) {
    if (state.pinBuffer === CONFIG.pinCode) {
      state.albumUnlocked = true;
      els.pinLockSvg.classList.add("is-unlocked");
      if (els.albumLockBadge) els.albumLockBadge.classList.add("is-unlocked");
      els.pinHint.classList.remove("is-error");
      els.pinHint.textContent = "Acceso concedido — revelando recuerdos...";
      SFX.unlockChord();
      haptic([18, 28, 22]);
      const r = els.pinLockSvg.getBoundingClientRect();
      emitGoldSparkles(r.left + r.width / 2, r.top + r.height / 2, 28);
      setTimeout(() => {
        els.pinModal.classList.remove("is-open");
        els.pinModal.setAttribute("aria-hidden", "true");
        gsap.set(els.pinModal, { opacity: 0 });
        openAlbumModal();
      }, 780);
    } else {
      haptic([30, 40, 30]);
      els.pinHint.classList.add("is-error");
      els.pinHint.textContent = "PIN incorrecto · busca los 3 números dorados que brillan en la carta (DD/MM/AA)";
      gsap.fromTo(els.pinDisplay, { x: -8 }, { x: 0, duration: 0.42, ease: "elastic.out(1.6, 0.25)" });
      setTimeout(() => { state.pinBuffer = ""; updatePinSlotsUI(); }, 550);
    }
  }
}

/* =========================================================
   10. MINI TELEVISOR RETRO CRT (2 VIDEOS + ESTÁTICA + ASCII VIVO + DUCKING)
   ========================================================= */
function flashTvStatic() {
  const cv = els.tvStaticCanvas, ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  cv.style.opacity = "0.95";
  SFX.tvStatic();
  let ticks = 0;
  const iv = setInterval(() => {
    const imgData = ctx.createImageData(W, H);
    const d = imgData.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.random() * 220;
      d[i] = v; d[i + 1] = v; d[i + 2] = v + 15; d[i + 3] = 235;
    }
    ctx.putImageData(imgData, 0, 0);
    ticks++;
    if (ticks >= 9) { clearInterval(iv); gsap.to(cv, { opacity: 0, duration: 0.2 }); }
  }, 36);
}

function duckBackgroundAudio(shouldDuck) {
  state.duckedForVideo = shouldDuck;
  if (!state.activeAudio || state.isPaused) return;
  if (shouldDuck) {
    gsap.to(state.activeAudio, { volume: 0, duration: 0.45 });
  } else {
    state.activeAudio.play().catch(() => {});
    gsap.to(state.activeAudio, { volume: CONFIG.targetVolume, duration: 0.7 });
  }
}

function startTvLiveAsciiLoop() {
  if (state.tvAsciiRunning) return;
  state.tvAsciiRunning = true;
  const vid = els.secretVideo, cv = els.tvAsciiCanvas, ctx = cv.getContext("2d");
  const cols = 48, rows = 34;
  const off = document.createElement("canvas");
  off.width = cols; off.height = rows;
  const octx = off.getContext("2d", { willReadFrequently: true });
  let lastDraw = 0;

  function step(now) {
    if (!state.tvAsciiMode || !els.tvModal.classList.contains("is-open")) {
      state.tvAsciiRunning = false; return;
    }
    if (now - lastDraw > 46 && vid.readyState >= 2 && vid.videoWidth > 0) {
      lastDraw = now;
      const vw = vid.videoWidth, vh = vid.videoHeight;
      const vidRatio = vw / vh;
      const W = cv.width, H = cv.height;
      const boxRatio = W / H;

      let drawW = W, drawH = H, offX = 0, offY = 0;
      if (vidRatio > boxRatio) {
        drawH = W / vidRatio;
        offY = (H - drawH) / 2;
      } else {
        drawW = H * vidRatio;
        offX = (W - drawW) / 2;
      }

      octx.drawImage(vid, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const cw = drawW / cols, ch = drawH / rows;
      ctx.fillStyle = "#050406"; ctx.fillRect(0, 0, W, H);
      ctx.font = `600 ${Math.max(5.5, Math.min(cw * 1.4, ch * 0.96)).toFixed(1)}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 4;
          const R = data[i], G = data[i + 1], B = data[i + 2];
          const lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
          const glyph = ASCII_RAMP[Math.min(ASCII_RAMP.length - 1, Math.floor(lum * ASCII_RAMP.length))];
          ctx.fillStyle = `rgb(${Math.min(255, R + 22)},${Math.min(255, G + 18)},${Math.min(255, B + 16)})`;
          ctx.fillText(glyph, offX + (c + 0.5) * cw, offY + (r + 0.5) * ch);
        }
      }
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function loadTvChannel(idx) {
  state.tvChannel = idx;
  const v = CONFIG.videos[idx];
  document.querySelectorAll(".tv-ch-btn").forEach((b) => b.classList.toggle("is-active", Number(b.dataset.ch) === idx));
  els.tvOsd.textContent = v.ch;
  els.tvCaption.textContent = v.caption;
  flashTvStatic();
  els.secretVideo.src = v.src;
  els.secretVideo.load();
  els.secretVideo.play().catch(() => {});
}

function openTvModal() {
  els.tvModal.classList.add("is-open");
  els.tvModal.setAttribute("aria-hidden", "false");
  els.tvScrollWrap.scrollTop = 0;
  els.tvCard.style.opacity = "0";
  document.body.style.overflow = "hidden";
  gsap.to(els.tvModal, { opacity: 1, duration: 0.35 });
  materializeElementSeamless(els.tvCard, {
    palette: ["#ebcc75", "#7dff9b", "#e05368"],
    density: 18, formDuration: 0.65, dissolveDuration: 0.48,
    onSolidify: () => loadTvChannel(state.tvChannel)
  });
  haptic(12);
}

function closeTvModal() {
  els.secretVideo.pause();
  duckBackgroundAudio(false);
  state.tvAsciiMode = false;
  els.tvAsciiCanvas.hidden = true;
  els.secretVideo.hidden = false;
  els.tvAsciiToggle.classList.remove("is-active");
  els.tvAsciiToggle.textContent = "Modo señal luminosa";
  gsap.to(els.tvCard, { opacity: 0, y: 12, duration: 0.24 });
  gsap.to(els.tvModal, {
    opacity: 0, duration: 0.28,
    onComplete: () => { els.tvModal.classList.remove("is-open"); els.tvModal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; gsap.set(els.tvCard, { y: 0 }); }
  });
}

/* =========================================================
   11. CARTA SECRETA 100% ASCII — LOVERS ROCK SINCRONIZADA
   ========================================================= */
function buildSyncedLyricsCard() {
  if (state.lyricsBuilt) return;
  state.lyricsBuilt = true;
  els.lyricsAsciiBody.innerHTML = "";
  state.lyricLineNodes = [];

  CONFIG.loversRockBlocks.forEach((blk) => {
    if (blk.type === "heading") {
      const h = document.createElement("div");
      h.className = "lyrics-section-head";
      h.textContent = blk.text;
      els.lyricsAsciiBody.appendChild(h);
    } else if (blk.type === "art") {
      const fig = document.createElement("figure");
      fig.className = "tv-ascii-art-figure";
      const cv = document.createElement("canvas");
      cv.className = "tv-ascii-art-canvas";
      cv.width = 320;
      cv.height = blk.height || 240;
      const cap = document.createElement("figcaption");
      cap.className = "tv-ascii-art-cap";
      cap.textContent = blk.caption;
      fig.appendChild(cv);
      fig.appendChild(cap);
      els.lyricsAsciiBody.appendChild(fig);
      renderImageToNeonAsciiCanvas(cv, blk.src, blk.cols || 48);
    } else if (blk.type === "stanza") {
      const wrap = document.createElement("div");
      wrap.className = "lyrics-stanza";
      blk.lines.forEach((ln) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lyric-line" + (ln.role ? ` ${ln.role}` : "");
        btn.textContent = ln.text;
        btn.dataset.time = String(ln.t);
        btn.addEventListener("click", () => {
          switchToTrack(2, true);
          els.audioLoversVoz.currentTime = ln.t;
          if (state.isPaused) toggleMusic();
          else els.audioLoversVoz.play().catch(() => {});
          syncLyricsToTime(ln.t, true);
          haptic(8);
        });
        wrap.appendChild(btn);
        state.lyricLineNodes.push({ t: ln.t, el: btn, fullText: ln.text });
      });
      els.lyricsAsciiBody.appendChild(wrap);
    }
  });
}

function decodeLineFlash(nodeObj) {
  const el = nodeObj.el, full = nodeObj.fullText;
  const start = performance.now();
  function anim(now) {
    const p = Math.min(1, (now - start) / 420);
    const keep = Math.floor(p * full.length);
    if (p < 1) {
      let s = full.slice(0, keep);
      for (let i = keep; i < Math.min(full.length, keep + 10); i++) s += full[i] === " " ? " " : TV_RAMP[Math.floor(Math.random() * TV_RAMP.length)];
      el.textContent = s;
      requestAnimationFrame(anim);
    } else {
      el.textContent = full;
    }
  }
  requestAnimationFrame(anim);
}

function syncLyricsToTime(curSec, forceScroll = false) {
  if (!els.lyricsModal.classList.contains("is-open")) return;
  const dur = els.audioLoversVoz.duration || 213;
  els.lyricsCurTime.textContent = formatTime(curSec);
  els.lyricsDurTime.textContent = formatTime(dur);
  els.lyricsProgressFill.style.width = `${Math.min(100, (curSec / dur) * 100).toFixed(1)}%`;

  let activeIdx = -1;
  for (let i = 0; i < state.lyricLineNodes.length; i++) {
    if (curSec >= state.lyricLineNodes[i].t) activeIdx = i;
    else break;
  }

  if (activeIdx !== state.activeLyricIdx || forceScroll) {
    state.activeLyricIdx = activeIdx;
    state.lyricLineNodes.forEach((n, idx) => {
      n.el.classList.toggle("is-active", idx === activeIdx);
      n.el.classList.toggle("is-past", idx < activeIdx);
    });
    if (activeIdx >= 0) {
      const activeNode = state.lyricLineNodes[activeIdx];
      decodeLineFlash(activeNode);
      activeNode.el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

function updateLyricsPlayButtonUI() {
  const playingLovers = state.trackIdx === 2 && !state.isPaused && !els.audioLoversVoz.paused;
  els.lyricsPlayIco.innerHTML = playingLovers ? '<use href="#ico-pause"/>' : '<use href="#ico-play"/>';
  els.lyricsPlayLabel.textContent = playingLovers ? "Pausar sincronización" : "Reproducir sincronizado";
}

function openLyricsModal() {
  state.sideBMode = true;
  buildSyncedLyricsCard();
  state.activeLyricIdx = -1;

  // Inicia TV Girl — Lovers Rock ORIGINAL CON VOZ (audioLoversVoz = track 2) sincrónicamente dentro del toque
  els.audioLoversVoz.currentTime = 0;
  if (state.isPaused) {
    state.isPaused = false;
    updateMusicButtonUI();
  }
  if (state.trackIdx === 2) {
    els.audioLoversVoz.volume = CONFIG.targetVolume;
    els.audioLoversVoz.play().catch(() => {});
  } else {
    switchToTrack(2, true);
  }
  updateLyricsPlayButtonUI();
  syncLyricsToTime(0);

  els.lyricsModal.classList.add("is-open");
  els.lyricsModal.setAttribute("aria-hidden", "false");
  els.lyricsScrollWrap.scrollTop = 0;
  els.lyricsCard.style.opacity = "0";
  document.body.style.overflow = "hidden";

  gsap.to(els.lyricsModal, { opacity: 1, duration: 0.38 });
  materializeElementSeamless(els.lyricsCard, {
    palette: ["#ff4fa3", "#7aa2ff", "#ffffff"],
    density: 22, formDuration: 0.72, dissolveDuration: 0.54, includeCross: true,
    onSolidify: () => {
      updateLyricsPlayButtonUI();
      syncLyricsToTime(els.audioLoversVoz.currentTime);
    }
  });
  haptic(14); SFX.chime(720);
}

function closeLyricsModal() {
  state.sideBMode = false;
  gsap.to(els.lyricsCard, { opacity: 0, y: 12, duration: 0.25 });
  gsap.to(els.lyricsModal, {
    opacity: 0, duration: 0.3,
    onComplete: () => { els.lyricsModal.classList.remove("is-open"); els.lyricsModal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; gsap.set(els.lyricsCard, { y: 0 }); }
  });
}

/* =========================================================
   12. CORTINA DE REVELADO + EMPALME CONTINUO + ESTELA
   ========================================================= */
function togglePhotoCurtainReveal(frameEl, showReal, isTv = false) {
  const realImg = frameEl.querySelector(".real-photo-layer");
  const bar = frameEl.querySelector(".reveal-curtain-bar");
  if (!realImg || !bar) return;
  const rect = frameEl.getBoundingClientRect();
  const proxy = { pct: showReal ? 100 : 0 };
  gsap.killTweensOf(bar);
  gsap.set(bar, { opacity: 1, top: `${100 - proxy.pct}%` });
  gsap.to(proxy, {
    pct: showReal ? 0 : 100, duration: 0.72, ease: "power2.inOut",
    onUpdate: () => {
      realImg.style.clipPath = `inset(0 0 ${proxy.pct.toFixed(1)}% 0)`;
      const barTop = 100 - proxy.pct;
      bar.style.top = `${barTop.toFixed(1)}%`;
      if (Math.random() < 0.4) {
        state.trailParticles.push({ x: rect.left + Math.random() * rect.width, y: rect.top + (barTop / 100) * rect.height, vx: (Math.random() - 0.5) * 1.1, vy: (Math.random() - 0.5) * 1.1 - 0.3, char: Math.random() < 0.5 ? "✦" : "░", life: 1, decay: 0.045, color: isTv ? (Math.random() < 0.5 ? "#ff4fa3" : "#7aa2ff") : "#ebcc75" });
        ensureFxLoop();
      }
    },
    onComplete: () => gsap.to(bar, { opacity: 0, duration: 0.25 })
  });
}

function resizeFxCanvas() { els.fxCanvas.width = window.innerWidth; els.fxCanvas.height = window.innerHeight; }
function ensureFxLoop() { if (!state.fxLoopRunning) { state.fxLoopRunning = true; runFxLoop(); } }

function materializeElementSeamless(el, options = {}) {
  const { palette = ["#ebcc75", "#e6d2ad", "#b83347"], density = 18, formDuration = 0.72, dissolveDuration = 0.55, includeCross = false, onSolidify = null, onDone = null } = options;
  const rect = el.getBoundingClientRect();
  const top = Math.max(8, rect.top), bottom = Math.min(window.innerHeight - 8, rect.bottom), vh = bottom - top;
  if (rect.width < 4 || vh < 12) { gsap.to(el, { opacity: 1, duration: 0.45, onComplete: onDone }); if (onSolidify) onSolidify(); return; }

  const pts = [];
  const addLine = (x1, y1, x2, y2, steps) => { for (let i = 0; i <= steps; i++) { const f = i / steps; pts.push({ tx: x1 + (x2 - x1) * f + (Math.random() - 0.5) * 2.5, ty: y1 + (y2 - y1) * f + (Math.random() - 0.5) * 2.5 }); } };
  const ws = Math.max(6, Math.round(density)), hs = Math.max(5, Math.round((vh / Math.max(1, rect.width)) * density));
  addLine(rect.left, top, rect.right, top, ws); addLine(rect.right, top, rect.right, bottom, hs);
  addLine(rect.right, bottom, rect.left, bottom, ws); addLine(rect.left, bottom, rect.left, top, hs);
  if (includeCross) { addLine(rect.left, top, rect.right, bottom, Math.round(density * 0.7)); addLine(rect.right, top, rect.left, bottom, Math.round(density * 0.7)); }

  const particles = pts.map((pt) => {
    const a = Math.random() * Math.PI * 2, sp = 22 + Math.random() * 52;
    return { sx: pt.tx + Math.cos(a) * sp, sy: pt.ty + Math.sin(a) * sp, tx: pt.tx, ty: pt.ty, vx: (Math.random() - 0.5) * 3.6, vy: (Math.random() - 0.5) * 3.6 - 0.6, char: ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)], color: palette[Math.floor(Math.random() * palette.length)] };
  });

  const wf = { particles, rect: { left: rect.left, right: rect.right, width: rect.width, top, bottom }, t: 0, dissolve: 0, scanY: top, scanColor: palette[0], done: false };
  state.wireframes.push(wf); ensureFxLoop();

  gsap.timeline({ onComplete: () => { wf.done = true; if (onDone) onDone(); } })
    .to(wf, { t: 1, duration: formDuration, ease: "power2.inOut" })
    .to(wf, { scanY: bottom, duration: formDuration * 0.85, ease: "sine.inOut" }, formDuration * 0.15)
    .call(() => { if (onSolidify) onSolidify(); }, null, `-=${formDuration * 0.25}`)
    .to(el, { opacity: 1, duration: dissolveDuration, ease: "power2.out" }, "<")
    .to(wf, { dissolve: 1, duration: dissolveDuration, ease: "power2.out" }, "<0.06");
}

function spawnMagicTrail(x, y) {
  const now = performance.now();
  if (now - state.lastTrailTime < 38) return;
  state.lastTrailTime = now;
  const palette = state.sideBMode ? ["#ff4fa3", "#ff99cc", "#7aa2ff", "#ffffff"] : ["#ebcc75", "#f6d98c", "#fff6d6", "#d89a42"];
  for (let i = 0; i < 2; i++) {
    state.trailParticles.push({ x: x + (Math.random() - 0.5) * 10, y: y + (Math.random() - 0.5) * 10, vx: (Math.random() - 0.5) * 0.7, vy: -0.4 - Math.random() * 0.8, char: PHOSPHOR_RAMP[Math.floor(Math.random() * PHOSPHOR_RAMP.length)], life: 1, decay: 0.03 + Math.random() * 0.02, color: palette[Math.floor(Math.random() * palette.length)] });
  }
  ensureFxLoop();
}

function runFxLoop() {
  const ctx = els.fxCanvas.getContext("2d");
  ctx.clearRect(0, 0, els.fxCanvas.width, els.fxCanvas.height);
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = '11px "JetBrains Mono", monospace';

  for (let w = state.wireframes.length - 1; w >= 0; w--) {
    const wf = state.wireframes[w];
    if (wf.done) { state.wireframes.splice(w, 1); continue; }
    const ease = 1 - Math.pow(1 - wf.t, 3);
    for (let i = 0; i < wf.particles.length; i++) {
      const p = wf.particles[i];
      let cx = p.sx + (p.tx - p.sx) * ease, cy = p.sy + (p.ty - p.sy) * ease;
      if (wf.dissolve > 0) { cx += p.vx * wf.dissolve * 16; cy += p.vy * wf.dissolve * 16; }
      if (Math.random() < 0.1 && wf.t < 0.9) p.char = ENVELOPE_GLYPHS[Math.floor(Math.random() * ENVELOPE_GLYPHS.length)];
      ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, (0.35 + ease * 0.65) * (1 - wf.dissolve));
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
    ctx.save(); ctx.strokeStyle = grad; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(st.x, st.y); ctx.lineTo(tailX, tailY); ctx.stroke();
    ctx.fillStyle = `rgba(255, 255, 255, ${st.life})`; ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText("✦", st.x, st.y); ctx.restore();
  }

  ctx.globalAlpha = 1;
  if (state.wireframes.length > 0 || state.trailParticles.length > 0 || state.fxStars.length > 0) requestAnimationFrame(runFxLoop);
  else state.fxLoopRunning = false;
}

/* =========================================================
   13. SISTEMA DE 4 PISTAS + WEB AUDIO FFT + GIROSCOPIO
   ========================================================= */
function initAudioAnalyser() {
  if (state.audioCtx) { if (state.audioCtx.state === "suspended") state.audioCtx.resume().catch(() => {}); return; }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx(), analyser = ctx.createAnalyser();
    analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.82;
    TRACKS.forEach((tr) => { try { ctx.createMediaElementSource(tr.el).connect(analyser); } catch (_) {} });
    analyser.connect(ctx.destination);
    state.audioCtx = ctx; state.analyser = analyser; state.freqData = new Uint8Array(analyser.frequencyBinCount);
  } catch (_) { state.analyser = null; }
}

function sampleAudioEnergy(tMs) {
  let raw = 0;
  if (state.analyser && state.freqData && !state.isPaused && !state.duckedForVideo && state.opened) {
    state.analyser.getByteFrequencyData(state.freqData);
    let sum = 0; const bins = Math.min(18, state.freqData.length);
    for (let i = 0; i < bins; i++) sum += state.freqData[i];
    raw = sum / (bins * 255);
  }
  if (raw < 0.01 && !state.isPaused && !state.duckedForVideo && state.opened) raw = 0.14 + Math.sin(tMs * 0.0032) * 0.08 + Math.sin(tMs * 0.0071) * 0.05;
  state.audioEnergy += (raw - state.audioEnergy) * 0.16;
  document.documentElement.style.setProperty("--beat", state.audioEnergy.toFixed(3));
  return state.audioEnergy;
}

function startInitialAudio() {
  initAudioAnalyser();
  els.musicDock.hidden = false;
  els.npTrack.textContent = TRACKS[0].name;
  gsap.fromTo(els.musicDock, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
  els.audioCarta.volume = 0;
  const p = els.audioCarta.play();
  if (p && typeof p.then === "function") {
    p.then(() => { state.isPaused = false; updateMusicButtonUI(); gsap.to(els.audioCarta, { volume: CONFIG.targetVolume, duration: CONFIG.fadeInSeconds, ease: "power2.out" }); })
     .catch(() => { state.isPaused = true; updateMusicButtonUI(); });
  }
}

function switchToTrack(newIdx, keepPlaying = true) {
  const idx = ((newIdx % TRACKS.length) + TRACKS.length) % TRACKS.length;
  if (idx === state.trackIdx && state.activeAudio === TRACKS[idx].el) return;
  const out = state.activeAudio;
  const nextTrack = TRACKS[idx];
  state.trackIdx = idx;
  state.activeAudio = nextTrack.el;

  els.musicDock.classList.toggle("is-side-b", nextTrack.sideB);
  gsap.to(els.npTrack, {
    opacity: 0, y: -4, duration: 0.22,
    onComplete: () => { els.npTrack.textContent = nextTrack.name; gsap.fromTo(els.npTrack, { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: 0.3 }); }
  });

  if (state.isPaused || state.duckedForVideo || !keepPlaying) {
    if (out) out.pause();
    nextTrack.el.volume = CONFIG.targetVolume;
    updateLyricsPlayButtonUI();
    return;
  }

  nextTrack.el.volume = 0;
  const p = nextTrack.el.play();
  if (p && typeof p.then === "function") {
    p.then(() => {
      if (out && out !== nextTrack.el) gsap.to(out, { volume: 0, duration: CONFIG.crossfadeSeconds, ease: "power2.inOut", onComplete: () => out.pause() });
      gsap.to(nextTrack.el, { volume: CONFIG.targetVolume, duration: CONFIG.crossfadeSeconds, ease: "power2.inOut" });
      updateLyricsPlayButtonUI();
    }).catch(() => {});
  }
}

function updateMusicButtonUI() {
  els.musicToggle.classList.toggle("is-playing", !state.isPaused);
  els.musicToggle.classList.toggle("is-paused", state.isPaused);
  els.musicToggle.setAttribute("aria-pressed", String(state.isPaused));
  updateLyricsPlayButtonUI();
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
  state.tiltX += (nx - state.tiltX) * 0.14; state.tiltY += (ny - state.tiltY) * 0.14;
  const sx = `${(50 + state.tiltX * 26).toFixed(1)}%`, sy = `${(50 + state.tiltY * 26).toFixed(1)}%`;
  if (els.letterSheen && !els.letterPanel.hidden) { els.letterSheen.style.setProperty("--sx", sx); els.letterSheen.style.setProperty("--sy", sy); }
  if (els.secretSheen && els.secretModal.classList.contains("is-open")) { els.secretSheen.style.setProperty("--sx", sx); els.secretSheen.style.setProperty("--sy", sy); }
}

/* =========================================================
   14. PARTÍCULAS SVG + FLUJO DE ESCENAS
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

function emitSvgIcons(x, y, symbolId, color, count = 8) {
  for (let i = 0; i < count; i++) {
    const wrap = document.createElement("span");
    wrap.className = "floating-svg-particle";
    wrap.style.left = `${x}px`; wrap.style.top = `${y}px`;
    wrap.style.color = color;
    const sz = 13 + Math.random() * 9;
    wrap.innerHTML = `<svg width="${sz}" height="${sz}" style="display:block"><use href="#${symbolId}"/></svg>`;
    els.sparkleLayer.appendChild(wrap);
    const dx = (Math.random() - 0.5) * 110, dy = -(40 + Math.random() * 75);
    gsap.fromTo(wrap, { scale: 0.4, opacity: 1, rotation: (Math.random() - 0.5) * 30 }, {
      x: dx, y: dy, scale: 1.1, opacity: 0, rotation: (Math.random() - 0.5) * 60,
      duration: 1.1 + Math.random() * 0.45, ease: "power2.out", onComplete: () => wrap.remove()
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
    onComplete: () => gsap.to(pill, { opacity: 0, y: -62, duration: 0.9, delay: 0.65, onComplete: () => pill.remove() })
  });
}

function setupScrollReveal() {
  if (typeof IntersectionObserver === "undefined") return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el === els.signatureBlock) { if (state.letterCompleted) triggerNoxSignatureIfReady(); }
      else gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" });
      io.unobserve(el);
    });
  }, { threshold: 0.22 });
  io.observe(els.hiddenNotes); io.observe(els.tactileStamps); io.observe(els.signatureBlock);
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
          charsPerSecond: 58, waveWidth: 11, isTv: false, highlights: CONFIG.highlights, pinClues: CONFIG.pinClues,
          onComplete: () => {
            state.letterCompleted = true;
            gsap.to(els.hiddenNotes, { opacity: 1, y: 0, duration: 0.6 });
            gsap.to(els.tactileStamps, { opacity: 1, y: 0, duration: 0.6, delay: 0.15 });
            setTimeout(() => {
              if (!state.signatureStarted) {
                const r = els.signatureBlock.getBoundingClientRect();
                if (r.top < window.innerHeight + 60) triggerNoxSignatureIfReady();
                else { els.signatureBlock.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => triggerNoxSignatureIfReady(), 450); }
              }
            }, 350);
          }
        });
      });
    }
  });
}

function openAlbumModal() {
  // Al entrar a los recuerdos, reproduce suavemente Her's - Harvey como soundtrack cálido
  switchToTrack(3, true);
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
        setTimeout(() => materializeElementSeamless(tile, { palette: ["#ebcc75", "#e6d2ad"], density: 11, formDuration: 0.45, dissolveDuration: 0.38 }), 180 + idx * 170);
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
  if (isFirstSideB) state.wishTriggered = true;
  // Mi deseo de Navidad siempre reproduce Lovers Rock INSTRUMENTAL (audioDeseo = track 1)
  switchToTrack(1, true);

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

  if (isFirstSideB && els.cassetteOverlay) {
    gsap.timeline()
      .to(els.cassetteOverlay, { opacity: 1, duration: 0.25, ease: "power2.out" })
      .fromTo(".cassette-box", { scale: 0.9, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.4)" }, "<")
      .to(els.cassetteOverlay, { opacity: 0, duration: 0.35, delay: 0.52, ease: "power2.in", onStart: revealSideBModal });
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
   15. INTERACCIONES & 8 EASTER EGGS
   ========================================================= */
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function bindInteractions() {
  bindPinClueClicks(document);

  // Botón de fecha arriba (pista 25)
  document.querySelectorAll(".pin-clue-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const r = btn.getBoundingClientRect();
      emitGoldSparkles(r.left + r.width / 2, r.top + r.height / 2, 10);
      spawnFloatingPhrase(r.left + r.width / 2, r.top - 4, btn.dataset.clue, false);
      haptic(10); SFX.chime(760);
    });
  });

  // 3 Notas secretas (con pistas 11 y 26 resaltadas!)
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
        onSolidify: () => animatePhosphorTextFormation(els.noteRevealBox, `“${CONFIG.hiddenNotes[idx]}”`, {
          charsPerSecond: 64, waveWidth: 10,
          pinClues: [
            { token: "11:11", replace: '<span class="pin-clue" data-clue="pista II · el mes (11)">11</span>:11' },
            { token: "2026", replace: '20<span class="pin-clue" data-clue="pista III · el año (26)">26</span>' }
          ]
        })
      });
      emitGoldSparkles(evt.clientX || btn.getBoundingClientRect().left + 30, evt.clientY || btn.getBoundingClientRect().top, 12);
      haptic(12); SFX.chime(600 + idx * 90);
    });
  });

  // Estampillas táctiles
  document.querySelectorAll(".tactile-stamp, .tactile-stamp-tv").forEach((btn) => {
    btn.addEventListener("click", (evt) => {
      const r = btn.getBoundingClientRect();
      const x = evt.clientX || r.left + r.width / 2, y = evt.clientY || r.top + r.height / 2;
      const isTv = btn.classList.contains("tactile-stamp-tv");
      gsap.fromTo(btn, { scale: 0.86 }, { scale: 1, duration: 0.4, ease: "elastic.out(1.2, 0.45)" });
      spawnFloatingPhrase(x, y, btn.dataset.phrase || "siempre tú", isTv);
      emitGoldSparkles(x, y, 12); haptic(10); SFX.chime(isTv ? 840 : 680);
    });
  });

  // Easter Egg 1: Gatito negro -> constelación dorada SVG
  if (els.catBlack) {
    els.catBlack.addEventListener("click", () => {
      const r = els.catBlack.getBoundingClientRect();
      gsap.fromTo(els.catBlack, { scale: 0.85, rotation: -8 }, { scale: 1, rotation: 0, duration: 0.55, ease: "elastic.out(1.3, 0.4)" });
      emitSvgIcons(r.left + r.width / 2, r.top + r.height / 2, "ico-star", "#ebcc75", 9);
      spawnFloatingPhrase(r.left + r.width / 2, r.top - 4, "gatito curioso", false);
      haptic(10); SFX.chime(780);
    });
  }

  // Easter Egg 2: Gatito blanco -> al 3er toque "Modo rubor máximo" (lluvia de corazones SVG)
  if (els.catWhite) {
    els.catWhite.addEventListener("click", () => {
      state.whiteCatTaps++;
      const r = els.catWhite.getBoundingClientRect();
      gsap.fromTo(els.catWhite, { scale: 0.84 }, { scale: 1, duration: 0.5, ease: "elastic.out(1.4, 0.35)" });
      const mega = state.whiteCatTaps % 3 === 0;
      emitSvgIcons(r.left + r.width / 2, r.top + r.height / 2, "ico-heart", "#ff77b7", mega ? 16 : 6);
      spawnFloatingPhrase(r.left + r.width / 2, r.top - 4, mega ? "rubor máximo por Anieerx" : "gatito sonrojado", mega);
      haptic(mega ? [14, 22, 14] : 10); SFX.chime(mega ? 920 : 720);
    });
  }

  // Easter Egg 3: Gatito con audífonos -> notas musicales SVG + atajo secreto al Televisor CRT en 2do toque
  if (els.catHeadphones) {
    els.catHeadphones.addEventListener("click", () => {
      state.headphonesTaps++;
      const r = els.catHeadphones.getBoundingClientRect();
      gsap.fromTo(els.catHeadphones, { scale: 0.85, y: 4 }, { scale: 1, y: 0, duration: 0.5, ease: "elastic.out(1.3, 0.4)" });
      emitSvgIcons(r.left + r.width / 2, r.top + r.height / 2, "ico-music", "#94b5ff", 8);
      if (state.headphonesTaps >= 2) {
        state.headphonesTaps = 0;
        openTvModal();
      } else {
        spawnFloatingPhrase(r.left + r.width / 2, r.top - 4, "toca otra vez para encender la TV", false);
        haptic(10); SFX.chime(820);
      }
    });
  }

  // Easter Egg 4: Luna Braille del cielo nocturno
  if (els.moonHotspot) {
    els.moonHotspot.addEventListener("click", () => {
      state.moonMode = (state.moonMode + 1) % 3;
      const r = els.moonHotspot.getBoundingClientRect();
      emitSvgIcons(r.left + 44, r.top + 44, "ico-moon", state.moonMode === 1 ? "#ff99cc" : "#ebcc75", 7);
      spawnFloatingPhrase(Math.max(135, r.left + 90), r.top + 60, "entre tantas estrellas, tú eres mi luna", state.moonMode === 1);
      haptic(12); SFX.chime(660 + state.moonMode * 110);
    });
  }

  // Easter Egg 5: Árbol de Navidad 3D giratorio (modo fiesta)
  if (els.treeHotspot) {
    els.treeHotspot.addEventListener("click", () => {
      state.treePartyUntil = performance.now() + 3600;
      const r = els.treeHotspot.getBoundingClientRect();
      emitGoldSparkles(r.left + 40, r.top + 60, 22);
      spawnFloatingPhrase(Math.min(window.innerWidth - 110, r.left - 20), r.top + 20, "feliz Navidad, Anieerx", false);
      SFX.unlockChord(); haptic([14, 22, 14]);
    });
  }

  // Easter Egg 6: Sello de beso SVG que deja marca translúcida en la tarjeta
  if (els.kissStampBtn) {
    els.kissStampBtn.addEventListener("click", (evt) => {
      const r = els.kissStampBtn.getBoundingClientRect();
      gsap.fromTo(els.kissStampBtn, { scale: 0.82 }, { scale: 1, duration: 0.4, ease: "elastic.out(1.3, 0.4)" });
      const cardRect = els.secretCard.getBoundingClientRect();
      const mark = document.createElement("span");
      mark.className = "kiss-mark-overlay";
      mark.innerHTML = '<svg width="44" height="32"><use href="#ico-kiss"/></svg>';
      mark.style.left = `${14 + Math.random() * 72}%`;
      mark.style.top = `${16 + Math.random() * 68}%`;
      els.secretCard.appendChild(mark);
      gsap.fromTo(mark, { scale: 1.5, opacity: 0.85, rotation: -22 + Math.random() * 44 }, {
        scale: 1, opacity: 0.65, duration: 0.3, ease: "power2.out",
        onComplete: () => gsap.to(mark, { opacity: 0, duration: 1.2, delay: 2.6, onComplete: () => mark.remove() })
      });
      spawnFloatingPhrase(evt.clientX || r.left + r.width / 2, evt.clientY || r.top, "un beso infinito, Daniela", true);
      haptic(12); SFX.chime(880);
    });
  }

  // Botón estrella fugaz
  if (els.wishStarBtn) els.wishStarBtn.addEventListener("click", () => { if (typeof window.launchWishStar === "function") window.launchWishStar(); });

  // PIN keypad + physical keyboard
  document.querySelectorAll(".pin-key").forEach((k) => k.addEventListener("click", () => handlePinInput(k.dataset.key)));

  // CRT TV Controls + Video ducking + Live ASCII toggle
  document.querySelectorAll(".tv-ch-btn").forEach((b) => b.addEventListener("click", () => loadTvChannel(Number(b.dataset.ch))));
  els.secretVideo.addEventListener("play", () => duckBackgroundAudio(true));
  els.secretVideo.addEventListener("pause", () => duckBackgroundAudio(false));
  els.secretVideo.addEventListener("ended", () => duckBackgroundAudio(false));
  els.tvAsciiToggle.addEventListener("click", () => {
    state.tvAsciiMode = !state.tvAsciiMode;
    els.tvAsciiToggle.classList.toggle("is-active", state.tvAsciiMode);
    els.tvAsciiToggle.textContent = state.tvAsciiMode ? "Ver video original" : "Modo señal luminosa";
    els.tvAsciiCanvas.hidden = !state.tvAsciiMode;
    if (state.tvAsciiMode) startTvLiveAsciiLoop();
    haptic(10); SFX.chime(760);
  });
  els.tvAsciiCanvas.addEventListener("click", () => {
    if (els.secretVideo.paused) els.secretVideo.play().catch(() => {});
    else els.secretVideo.pause();
  });

  // Synced ASCII Lyrics Player Controls (strictly synced to audioLoversVoz = TV Girl Lovers Rock ORIGINAL CON VOZ)
  els.lyricsPlayBtn.addEventListener("click", () => {
    if (state.trackIdx !== 2) switchToTrack(2, true);
    if (state.isPaused || els.audioLoversVoz.paused) {
      state.isPaused = false;
      els.audioLoversVoz.volume = CONFIG.targetVolume;
      els.audioLoversVoz.play().catch(() => {});
    } else {
      state.isPaused = true;
      els.audioLoversVoz.pause();
    }
    updateMusicButtonUI();
  });

  els.lyricsProgressTrack.addEventListener("click", (evt) => {
    const r = els.lyricsProgressTrack.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (evt.clientX - r.left) / r.width));
    const dur = els.audioLoversVoz.duration || 213;
    switchToTrack(2, true);
    els.audioLoversVoz.currentTime = frac * dur;
    syncLyricsToTime(els.audioLoversVoz.currentTime, true);
  });

  els.audioLoversVoz.addEventListener("timeupdate", () => {
    if (els.lyricsModal.classList.contains("is-open")) syncLyricsToTime(els.audioLoversVoz.currentTime);
  });
  els.audioLoversVoz.addEventListener("play", updateLyricsPlayButtonUI);
  els.audioLoversVoz.addEventListener("pause", updateLyricsPlayButtonUI);

  // Álbum fotos: cortina luminosa al tocar + ⤢ lightbox
  document.querySelectorAll(".ascii-photo-tile").forEach((tile) => {
    const tag = tile.querySelector(".tile-mode-tag");
    const frame = tile.querySelector(".photo-dual-frame");
    const zoomBtn = tile.querySelector(".tile-zoom-btn");
    tile.addEventListener("click", (evt) => {
      if (evt.target.closest(".tile-zoom-btn")) return;
      const showing = tile.classList.toggle("show-real");
      togglePhotoCurtainReveal(frame, showing, false);
      if (tag) tag.textContent = showing ? "FOTO" : "✦";
      haptic(10); SFX.chime(showing ? 820 : 640);
    });
    zoomBtn.addEventListener("click", (evt) => { evt.stopPropagation(); openLightbox(tile.dataset.img, tile.dataset.caption, false); });
  });

  // Polaroid Roblox
  els.robloxPolaroid.addEventListener("click", (evt) => {
    const flipped = els.robloxPolaroid.classList.toggle("is-flipped");
    els.robloxPolaroid.setAttribute("aria-pressed", String(flipped));
    const r = els.robloxPolaroid.getBoundingClientRect();
    emitGoldSparkles(evt.clientX || r.left + r.width / 2, evt.clientY || r.top + r.height / 2, 14);
    haptic(12); SFX.paperUnfold();
  });
  els.robloxModeBtn.addEventListener("click", () => {
    const showing = els.robloxPolaroid.classList.toggle("show-real");
    togglePhotoCurtainReveal(els.robloxPolaroid.querySelector(".roblox-img-box"), showing, true);
    els.robloxModeBtn.textContent = showing ? "volver al efecto" : "revelar foto real";
    haptic(10); SFX.chime(showing ? 840 : 660);
  });

  document.querySelector(".spotify-match-btn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    openLightbox(btn.dataset.img, btn.dataset.caption, false);
  });

  function openLightbox(src, caption, startBraille = false) {
    state.lightboxSrc = src; state.lightboxShowingBraille = startBraille;
    els.lightboxImg.src = src; els.lightboxCaption.textContent = caption || "";
    syncLightboxMode();
    els.photoLightbox.classList.add("is-open"); els.photoLightbox.setAttribute("aria-hidden", "false");
    haptic(10); SFX.paperUnfold();
    gsap.to(els.photoLightbox, { opacity: 1, duration: 0.35 });
    gsap.fromTo(els.lightboxFrame, { scale: 0.88, y: 16 }, { scale: 1, y: 0, duration: 0.42, ease: "back.out(1.4)" });
  }

  function syncLightboxMode() {
    if (state.lightboxShowingBraille) {
      els.lightboxImg.hidden = true; els.lightboxAscii.hidden = false;
      const ratio = (els.lightboxImg.naturalWidth && els.lightboxImg.naturalHeight) ? els.lightboxImg.naturalHeight / els.lightboxImg.naturalWidth : 1.15;
      els.lightboxAscii.width = 360; els.lightboxAscii.height = Math.min(540, Math.max(240, Math.round(360 * ratio)));
      renderImageToBrailleCanvas(els.lightboxAscii, state.lightboxSrc, 50, { bg: "#090708", boost: 1.25 });
      els.lightboxToggleMode.textContent = "ver foto original";
    } else {
      els.lightboxImg.hidden = false; els.lightboxAscii.hidden = true;
      els.lightboxToggleMode.textContent = "ver retrato luminoso";
    }
  }

  els.lightboxToggleMode.addEventListener("click", () => { state.lightboxShowingBraille = !state.lightboxShowingBraille; syncLightboxMode(); haptic(10); SFX.chime(740); });
  function closeLightbox() {
    gsap.to(els.lightboxFrame, { scale: 0.9, y: 12, duration: 0.25 });
    gsap.to(els.photoLightbox, { opacity: 0, duration: 0.28, onComplete: () => { els.photoLightbox.classList.remove("is-open"); els.photoLightbox.setAttribute("aria-hidden", "true"); } });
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
  els.trackNextBtn.addEventListener("click", () => {
    switchToTrack(state.trackIdx + 1, !state.isPaused);
    haptic(10); SFX.chime(700);
  });

  els.albumBtn.addEventListener("click", openPinModal);
  els.pinClose.addEventListener("click", closePinModal);
  els.pinScrollWrap.addEventListener("click", (e) => { if (e.target === els.pinScrollWrap) closePinModal(); });

  els.albumClose.addEventListener("click", closeAlbumModal);
  els.albumScrollWrap.addEventListener("click", (e) => { if (e.target === els.albumScrollWrap) closeAlbumModal(); });

  els.tvBtn.addEventListener("click", openTvModal);
  els.tvClose.addEventListener("click", closeTvModal);
  els.tvScrollWrap.addEventListener("click", (e) => { if (e.target === els.tvScrollWrap) closeTvModal(); });

  els.lyricsBtn.addEventListener("click", openLyricsModal);
  els.lyricsClose.addEventListener("click", closeLyricsModal);
  els.lyricsScrollWrap.addEventListener("click", (e) => { if (e.target === els.lyricsScrollWrap) closeLyricsModal(); });

  els.wishBtn.addEventListener("click", openSecretWish);
  els.secretClose.addEventListener("click", closeSecretWish);
  els.secretScrollWrap.addEventListener("click", (e) => { if (e.target === els.secretScrollWrap) closeSecretWish(); });

  document.addEventListener("keydown", (e) => {
    if (els.pinModal.classList.contains("is-open")) {
      if (/^\d$/.test(e.key)) handlePinInput(e.key);
      else if (e.key === "Backspace") handlePinInput("back");
      else if (e.key === "Escape") closePinModal();
      return;
    }
    if (e.key === "Escape") {
      if (els.photoLightbox.classList.contains("is-open")) els.lightboxClose.click();
      else if (els.albumModal.classList.contains("is-open")) closeAlbumModal();
      else if (els.tvModal.classList.contains("is-open")) closeTvModal();
      else if (els.lyricsModal.classList.contains("is-open")) closeLyricsModal();
      else if (els.secretModal.classList.contains("is-open")) closeSecretWish();
    }
  });
}

window.addEventListener("DOMContentLoaded", init);
