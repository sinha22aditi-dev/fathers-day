/* ==========================================================================
   FOR DAD — A TRIBUTE — script.js
   --------------------------------------------------------------------------
   HOW TO EDIT THIS SITE (read me first!)
   Almost everything you'll want to personalize lives in the CONFIG object
   directly below: your dad's photos, the captions, the quotes, the secret
   letters, the timeline, the videos, and the counters. Find the part you
   want to change, edit the text between the quote marks, save the file,
   and refresh the page. You do not need to touch anything below the line
   that says "DO NOT EDIT BELOW THIS LINE" unless you want to change how
   the site behaves, not just what it says.
   ========================================================================== */

const CONFIG = {
  // ---- Names & hero ----
  authorName: "Chikki-papa ki pari",          // shown at the very end ("Made with love, by ___")
  heroImage: "assets/images/hero.jpg",
  heroTitle: "My Superhero",
  heroTagline: "The strongest man I know. The kindest heart I've ever met.",

  // The paragraph revealed when "Play Tribute" is pressed on the hero banner.
  tributeMessage:
    "Some heroes wear capes. Mine wore his broken oh so okay shoes, drove me to school " +
    "every morning, and never once complained about how long that took. Every page " +
    "of this website is a small thank you for a lifetime of big things you " +
    "made look small. This one's for you, Papa.",

  // ---- Memory Collections ----
  // Each row needs an id (used for the section anchor), a title, and a list
  // of cards. Each card needs: img (path to a photo in assets/images),
  // title (short caption shown on hover), and message (the longer note
  // shown when the card is opened).
  rows: [
    {
      id: "childhood",
      title: "Childhood Memories",
      cards: [
        { img: "assets/images/childhood-1.jpg", title: "New year day", message: "You bringing me the newest clothes and yourself wearing those same clothes for years." },
        { img: "assets/images/childhood-2.jpg", title: "Theatre days", message: "You took to places everytime making me feel the happiest." },
        { img: "assets/images/childhood-3.jpg", title: "My Birthday", message: "Thank you for maiking them so special, making me feel celebrated." },
        { img: "assets/images/childhood-4.jpg", title: "The Jammu trip", message: "Ofcourse the most cherished and remebered trip" },
        { img: "assets/images/childhood-5.jpg", title: "Your birthday", message: "See? Even on your birthday I am wearing new clothes... uff yes you have spoiled me" },
        { img: "assets/images/childhood-6.jpg", title: "Navratri nights", message: "Always wanted to stay up late and you always stayed there with me even though you had to wake up ealry the next day." },
      ],
    },
    {
      id: "adventures",
      title: "Our Adventures",
      cards: [
        { img: "assets/images/adventures-1.jpg", title: "The somnath trip", message: "Those waves felt like taking away the land from below my foot but I wasn't scared cuz I had you" },
        { img: "assets/images/adventures-2.jpg", title: "Mussoorie Hiking", message: "I don't know how I reached there last time!!" },
        { img: "assets/images/adventures-3.jpg", title: "The beach again", message: "Couldn't be any safer in the situation of 'pairon tale zameen khisakna'" },
        { img: "assets/images/adventures-4.jpg", title: "Mount Abu", message: "How were those stairs climbing easier than the mussoorie hill climbing? see where we are!!" },
        { img: "assets/images/adventures-5.jpg", title: "Reached the shikhar", message: "We made it to the top and it was all worth it." },
        { img: "assets/images/adventures-6.jpg", title: "My zidd", message: "Fua ke chhod ke aane ke baad waala constant 'papa jhoola jhoole thoda der?' 'haan chalo hum toh bolte hain tumko neeche aane ko tum hi nahi aati'" },
      ],
    },
    {
      id: "funny",
      title: "Funniest Moments",
      cards: [
        { img: "assets/images/funny-1.jpg", title: "Holi flower-shower", message: "You really made me feel like a princes now didn't you?" },
        { img: "assets/images/funny-2.jpg", title: "hahahhaah", message: "Mummy ka timing photo lene ka... bwahahahah" },
        { img: "assets/images/funny-3.jpg", title: "Science city", message: "Our poses feel like hum sach me usko ghumaane ka try kar rahe hain" },
        { img: "assets/images/funny-4.jpg", title: "Photobombing", message: "Iss photobombing koooo kyaa naam doooooonnnnn" },
        { img: "assets/images/funny-5.jpg", title: "Diwali vibes", message: "You would've said something fun like always" },
        { img: "assets/images/funny-6.jpg", title: "Durga Puja", message: "hum haste huye saath me acche lagte hain naa :)" },
      ],
    },
    {
      id: "lessons",
      title: "Lessons You Taught Me",
      cards: [
        { img: "assets/images/lessons-1.jpg", title: "Good things take time", message: "You never said it. You just did it and I've always looked up to you." },
        { img: "assets/images/lessons-2.jpg", title: "Feeling my best", message: "You showed me how we just have to be real and that's it." },
        { img: "assets/images/lessons-3.jpg", title: "Giving respect", message: "I know at this point I am very respectful towards everyone and it is all because you are that." },
        { img: "assets/images/lessons-4.jpg", title: "You're the kindest", message: "Would I even be your daughter if I was not kind?" },
        { img: "assets/images/lessons-5.jpg", title: "Empathy make us human", message: "You've always been happy with me.. even cried with me...  " },
        { img: "assets/images/lessons-6.jpg", title: "Your humility needs to be studied", message: "Can't be your level of humble cause it takes lots of maturity and im just an immature kid." },
      ],
    },
    {
      id: "love",
      title: "Reasons I Love You",
      cards: [
        { img: "assets/images/love-1.jpg", title: "You always show up", message: "Every recital, every game, every small thing that mattered to me, mattered to you too." },
        { img: "assets/images/love-2.jpg", title: "You believe in me", message: "Even when I didn't believe in myself, you somehow always did." },
        { img: "assets/images/love-3.jpg", title: "You make everyone feel welcome", message: "My friends still ask about you. That says everything." },
        { img: "assets/images/love-4.jpg", title: "You never stopped learning how to be better", message: "You changed and grew right alongside me, and that took real courage." },
        { img: "assets/images/love-5.jpg", title: "You love without conditions", message: "I never once had to earn it. It was just always there." },
        { img: "assets/images/love-6.jpg", title: "You're still my hero", message: "Capes are overrated. You never needed one." },
      ],
    },
  ],

  // ---- Quote Vault ----
  // Front of the card is blank (just an icon); back reveals the quote.
  quotes: [
    "A father is someone you look up to no matter how tall you grow(I'm still your height).",
    "A father's love is forever imprinted on his child's heart.",
    "Any man can be a father. It takes someone special to be a papa that too like you.",
    "The strength of a man isn't seen in the size of his hands, but the gentleness of his heart and I can proudly say i never found anyone gentler than you.",
    "A good father is one of the most unsung, unpraised, unnoticed, and yet one of the most valuable part of life(I'm trying to correct that mistake).",
    "Papa, I hope you never leave my back, it's really easy for me to fall. you know how trippy I am.",
    "When my father didn't have my hand, he had my back.",
    "My father gave me the greatest gift anyone could give another person: he believed in me.",
  ],

  // ---- Secret Letters ----
  // Add as many as you like; an envelope is generated for each one.
  letters: [
    {
      title: "Letter One",
      body:
        "Papa\n\nThere are things I've never said out loud, so I'm writing them down " +
        "instead. Thank you for every sacrifice I didn't see at the time and only " +
        "understand now. I hope this small website makes you smile even a fraction of " +
        "what you've given me.\n\nLove you always.",
    },
    {
      title: "Letter Two",
      body:
        "Papa,\n\nI used to think you knew everything. Now I know you didn't, and you " +
        "showed up anyway, every single day, figuring it out as you went. That's " +
        "braver than knowing everything ever was.\n\nWith love.",
    },
    {
      title: "Letter Three",
      body:
        "Dad,\n\nHappy Father's Day. Thank you for being the kind of person I still " +
        "want to make proud. I love you more than this page " +
        "could ever say.\n\nAlways yours.",
    },
  ],

  // ---- Superpowers / Achievements ----
  powers: [
    { id: "hardworker", name: "Hard Worker", icon: "hammer", message: "Up before sunrise, home after sunset, and somehow still had energy left for me.", img: "assets/images/power-hardworker.jpg" },
    { id: "problemsolver", name: "Problem Solver", icon: "bulb", message: "There has never been a flat tire, broken toy, or last-minute crisis you couldn't fix.", img: "assets/images/power-problemsolver.jpg" },
    { id: "protector", name: "Protector", icon: "shield", message: "I always knew that as long as you were nearby, nothing could really go wrong.", img: "assets/images/power-protector.jpg" },
    { id: "teacher", name: "Teacher", icon: "book", message: "You taught me more by example than anyone ever taught me with words.", img: "assets/images/power-teacher.jpg" },
    { id: "bestfriend", name: "Best Friend", icon: "heart", message: "Somewhere along the way, 'Papa' and 'best friend' became the same word.", img: "assets/images/power-bestfriend.jpg" },
  ],

  // ---- Timeline ----
  // Edit the years, titles, and descriptions to match your own family's story.
  timeline: [
    { year: "2009", title: "Mama's shaadi", description: "We all look soooo cuteee", img: "assets/images/timeline-1.jpg" },
    { year: "2012", title: "Diwali vibes 2.0", description: "The promising photograph ritual of Diwali", img: "assets/images/timeline-2.jpg" },
    { year: "2015", title: "Dinner party", description: "Our casual dinner outings before looked hapenning.", img: "assets/images/timeline-3.jpg" },
    { year: "2016", title: "Science city", description: "Us trying to understand all those projects", img: "assets/images/timeline-4.jpg" },
    { year: "2018", title: "The mussoorie trip 2.0", description: "We leaned on each other through things neither of us expected.", img: "assets/images/timeline-5.jpg" },
    { year: "2024", title: "Still my hero", description: "Some things don't change. This is one of them.", img: "assets/images/timeline-6.jpg" },
  ],

  // ---- Video Tribute ----
  // Add the path to your own video file in "src". If the file doesn't exist
  // yet, the player will show a friendly note instead of breaking.
  videos: [
    { title: "A Message For You", poster: "assets/images/video-poster.jpg", src: "assets/videos/tribute-1.mp4" },
    { title: "Family Highlights", poster: "assets/images/video-poster.jpg", src: "assets/videos/tribute-2.mp4" },
  ],

  // ---- Gratitude Counters ----
  // "target" is the number it counts up to. "suffix" is shown after it
  // (e.g. "+"). Edit freely — these don't have to be literally accurate!
  counters: [
    { label: "Hugs Shared", target: 18250, suffix: "+" },
    { label: "Lessons Taught", target: 742, suffix: "" },
    { label: "Smiles Created", target: 99999, suffix: "+" },
    { label: "Sacrifices Made", target: 365, suffix: "/yr" },
  ],

  // ---- Easter egg messages ----
  // Shown one at a time when a hidden twinkling star is clicked.
  eggMessages: [
    "Psst — I'm so glad you're my father.",
    "You once stayed up all night just to stay with me",
    "You've never missed a single birthday. Not one.",
    "I still call you when I don't know what to do. I think I always will.",
    "Thank you for teaching me how to be brave by just watching you do it.",
  ],
  // Shown when the hero photo is double-clicked / double-tapped.
  heroSurpriseMessage: "This photo is one of my favorites of us. I look at it more than you know.",
};

/* ==========================================================================
   DO NOT EDIT BELOW THIS LINE
   (unless you want to change how the site behaves, not just what it says)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  registerServiceWorker();
  renderRows();
  renderVault();
  renderLetters();
  renderPowers();
  renderTimeline();
  renderVideos();
  renderCounters();
  document.getElementById("author-name").textContent = CONFIG.authorName;

  initSplash();
  initNav();
  initHeroTribute();
  initMemoryModal();
  initVault();
  initLetters();
  initPowers();
  initTimelineObserver();
  initVideos();
  initCounterObserver();
  initEasterEggs();
  initFinale();
  initModalGenerics();
  initMusic();
});

/* ---------------- helpers ---------------- */
function el(tag, className, html) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

function trapImgError(img) {
  img.addEventListener("error", () => {
    img.style.background = "linear-gradient(155deg, #182542, #0b1220)";
  });
}

/* ==========================================================================
   LOADER + SPLASH
   ========================================================================== */
function initSplash() {
  const splash = document.getElementById("splash");
  const enterBtn = document.getElementById("enter-btn");
  startParticleField(document.getElementById("splash-canvas"), { density: 0.00012, twinkle: true });

  enterBtn.addEventListener("click", () => {
    splash.classList.add("hidden");
    document.body.style.overflow = "";
    document.getElementById("app").style.display = "block";
    // small delay so the hero entrance feels deliberate, not instant
    requestAnimationFrame(() => document.getElementById("hero").classList.add("ready"));
  }, { once: false });

  document.body.style.overflow = "hidden";
}

/* Generic lightweight starfield canvas, reused for splash + finale */
function startParticleField(canvas, opts) {
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  let w, h, particles = [];
  const density = (opts && opts.density) || 0.00009;

  function resize() {
    w = canvas.width = canvas.offsetWidth * devicePixelRatio;
    h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    const count = Math.floor(w * h * density);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.3,
      a: Math.random() * 0.6 + 0.2,
      d: (Math.random() - 0.5) * 0.15,
      tw: Math.random() * Math.PI * 2,
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function frame() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.tw += 0.02;
      const alpha = opts.twinkle ? p.a * (0.6 + 0.4 * Math.sin(p.tw)) : p.a;
      ctx.beginPath();
      ctx.fillStyle = `rgba(180, 220, 235, ${alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      if (!reduceMotion) p.y += p.d;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;
    });
    requestAnimationFrame(frame);
  }
  frame();
  return { resize };
}

/* ==========================================================================
   NAV
   ========================================================================== */
function initNav() {
  const nav = document.getElementById("site-nav");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });
}

/* ==========================================================================
   HERO + TRIBUTE MODAL
   ========================================================================== */
function initHeroTribute() {
  trapImgError(document.getElementById("hero-image"));
  document.getElementById("hero-title").textContent = CONFIG.heroTitle;
  document.getElementById("hero-tagline").textContent = CONFIG.heroTagline;

  const modal = document.getElementById("tribute-modal");
  const textEl = document.getElementById("tribute-text");
  const playBtn = document.getElementById("play-tribute");
  const continueBtn = document.getElementById("tribute-continue");

  // Build the word-by-word reveal markup once
  textEl.innerHTML = CONFIG.tributeMessage
    .split(" ")
    .map((word) => `<span class="reveal-word">${word}</span>`)
    .join(" ");

  playBtn.addEventListener("click", () => {
    openModal(modal);
    const words = textEl.querySelectorAll(".reveal-word");
    words.forEach((w) => w.classList.remove("shown"));
    words.forEach((w, i) => setTimeout(() => w.classList.add("shown"), 60 * i));
  });

  continueBtn.addEventListener("click", () => {
    closeModal(modal);
    document.getElementById("row-childhood")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Double-click / double-tap easter egg on the hero photo
  let lastTap = 0;
  const heroImg = document.getElementById("hero-image");
  heroImg.addEventListener("dblclick", () => showEgg(CONFIG.heroSurpriseMessage));
  heroImg.addEventListener("touchend", () => {
    const now = Date.now();
    if (now - lastTap < 320) showEgg(CONFIG.heroSurpriseMessage);
    lastTap = now;
  });
}

/* ==========================================================================
   MEMORY ROWS
   ========================================================================== */
let flatMemories = []; // flattened list for the modal's prev/next navigation
let currentMemoryIndex = 0;

function renderRows() {
  const container = document.getElementById("rows-container");
  CONFIG.rows.forEach((row) => {
    const section = el("section", "row");
    section.id = `row-${row.id}`;
    section.appendChild(el("h2", "row-title", `${row.title} <small>${row.cards.length} memories</small>`));
    const track = el("div", "row-track");

    row.cards.forEach((card) => {
      const cardEl = el("div", "card");
      cardEl.tabIndex = 0;
      cardEl.setAttribute("role", "button");
      cardEl.setAttribute("aria-label", card.title);
      const img = el("img");
      img.src = card.img;
      img.alt = card.title;
      img.loading = "lazy";
      trapImgError(img);
      cardEl.appendChild(img);
      cardEl.appendChild(el("div", "card-overlay", `<span>${card.title}</span>`));

      const flatIndex = flatMemories.length;
      flatMemories.push(card);
      const openIt = () => openMemoryModal(flatIndex);
      cardEl.addEventListener("click", openIt);
      cardEl.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); } });

      track.appendChild(cardEl);
    });

    section.appendChild(track);
    container.appendChild(section);
  });
}

function initMemoryModal() {
  document.getElementById("memory-modal-img").parentElement
    .querySelector(".heart-btn").addEventListener("click", (e) => {
      e.currentTarget.classList.remove("beat");
      void e.currentTarget.offsetWidth; // restart animation
      e.currentTarget.classList.add("beat");
      spawnFloatingHeart(e.clientX, e.clientY);
    });

  document.querySelector("#memory-modal .modal-prev").addEventListener("click", () => navigateMemory(-1));
  document.querySelector("#memory-modal .modal-next").addEventListener("click", () => navigateMemory(1));

  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("memory-modal");
    if (!modal.classList.contains("open")) return;
    if (e.key === "ArrowLeft") navigateMemory(-1);
    if (e.key === "ArrowRight") navigateMemory(1);
  });
}

function openMemoryModal(index) {
  currentMemoryIndex = index;
  renderMemoryModal();
  openModal(document.getElementById("memory-modal"));
}

function renderMemoryModal() {
  const card = flatMemories[currentMemoryIndex];
  const img = document.getElementById("memory-modal-img");
  img.src = card.img;
  img.alt = card.title;
  document.getElementById("memory-modal-title").textContent = card.title;
  document.getElementById("memory-modal-message").textContent = card.message;
}

function navigateMemory(delta) {
  currentMemoryIndex = (currentMemoryIndex + delta + flatMemories.length) % flatMemories.length;
  renderMemoryModal();
}

function spawnFloatingHeart(x, y) {
  const heart = el("div", "floating-heart", "&#10084;");
  heart.style.left = `${x - 11}px`;
  heart.style.top = `${y - 11}px`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1900);
}

/* ==========================================================================
   QUOTE VAULT
   ========================================================================== */
function renderVault() {
  const grid = document.getElementById("vault-grid");
  CONFIG.quotes.forEach((quote) => {
    const card = el("div", "vault-card");
    const inner = el("div", "vault-card-inner");
    inner.appendChild(el("div", "vault-face vault-front",
      `<svg viewBox="0 0 24 24" width="34" height="34"><path d="M7 11V7a4 4 0 014-4M7 11h4v4H7a4 4 0 01-4-4V7m12 4V7a4 4 0 014-4M15 11h4v4h-4a4 4 0 01-4-4V7" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`));
    inner.appendChild(el("div", "vault-face vault-back", `<p>${quote}</p>`));
    card.appendChild(inner);
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    grid.appendChild(card);
  });
}

function initVault() { /* click handlers attached during render */ }

/* ==========================================================================
   SECRET LETTERS
   ========================================================================== */
function renderLetters() {
  const row = document.getElementById("letters-row");
  CONFIG.letters.forEach((letter, i) => {
    const env = el("div", "envelope");
    env.tabIndex = 0;
    env.setAttribute("role", "button");
    env.setAttribute("aria-label", `Open ${letter.title}`);
    env.innerHTML = `
      <div class="envelope-body"></div>
      <div class="envelope-flap"></div>
      <div class="envelope-seal">&#10084;</div>
      <div class="envelope-label">${letter.title}</div>`;
    const openIt = () => openLetter(i);
    env.addEventListener("click", openIt);
    env.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); } });
    row.appendChild(env);
  });
}

function openLetter(i) {
  const letter = CONFIG.letters[i];
  document.getElementById("letter-modal-title").textContent = letter.title;
  document.getElementById("letter-modal-body").textContent = letter.body;
  openModal(document.getElementById("letter-modal"));
}

function initLetters() { /* click handlers attached during render */ }

/* ==========================================================================
   SUPERPOWERS
   ========================================================================== */
const POWER_ICONS = {
  hammer: `<svg viewBox="0 0 24 24"><path d="M14.7 6.3l3 3-7.4 7.4-3-3 7.4-7.4zM3 21l5-1.5L4.5 16 3 21z" /></svg>`,
  bulb: `<svg viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.2 1 2.3h6c0-1.1.4-1.8 1-2.3A7 7 0 0012 2z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>`,
  book: `<svg viewBox="0 0 24 24"><path d="M4 4h7a3 3 0 013 3v13a3 3 0 00-3-2H4V4zM20 4h-7a3 3 0 00-3 3v13a3 3 0 013-2h7V4z"/></svg>`,
  heart: `<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-5-10-9.5C-0.5 6.5 3 3 6.5 4.5 9 5.5 12 8 12 8s3-2.5 5.5-3.5C21 3 24.5 6.5 22 11.5 19.5 16 12 21 12 21z"/></svg>`,
};

function renderPowers() {
  const grid = document.getElementById("powers-grid");
  CONFIG.powers.forEach((power) => {
    const card = el("div", "power-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.innerHTML = `
      <div class="power-icon">${POWER_ICONS[power.icon] || POWER_ICONS.heart}</div>
      <h3 class="power-name">${power.name}</h3>
      <p class="power-message">${power.message}</p>`;
    const toggle = () => card.classList.toggle("active");
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    grid.appendChild(card);
  });
}

function initPowers() { /* click handlers attached during render */ }

/* ==========================================================================
   TIMELINE
   ========================================================================== */
function renderTimeline() {
  const track = document.getElementById("timeline-track");
  CONFIG.timeline.forEach((item) => {
    const node = el("div", "timeline-item");
    node.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-year">${item.year}</div>
      <div class="timeline-title">${item.title}</div>
      <div class="timeline-desc">${item.description}</div>
      ${item.img ? `<div class="timeline-img"><img src="${item.img}" alt="${item.title}" loading="lazy"></div>` : ""}`;
    track.appendChild(node);
  });
}

function initTimelineObserver() {
  const items = document.querySelectorAll(".timeline-item");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.25 });
  items.forEach((i) => obs.observe(i));
}

/* ==========================================================================
   VIDEO TRIBUTE
   ========================================================================== */
function renderVideos() {
  const grid = document.getElementById("video-grid");
  CONFIG.videos.forEach((video, i) => {
    const card = el("div", "video-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.innerHTML = `
      <img src="${video.poster}" alt="${video.title}" loading="lazy">
      <div class="video-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5z"/></svg></div>
      <div class="video-title">${video.title}</div>`;
    const openIt = () => openVideo(i);
    card.addEventListener("click", openIt);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIt(); } });
    grid.appendChild(card);
  });
}

function openVideo(i) {
  const video = CONFIG.videos[i];
  const player = document.getElementById("video-modal-player");
  const note = document.getElementById("video-missing-note");
  note.hidden = true;
  player.hidden = false;
  player.src = video.src;
  player.onerror = () => { player.hidden = true; note.hidden = false; };
  openModal(document.getElementById("video-modal"));
  player.play().catch(() => { /* autoplay may be blocked; that's fine */ });
}

function initVideos() {
  document.getElementById("video-modal").querySelector("[data-close]").addEventListener("click", () => {
    document.getElementById("video-modal-player").pause();
  });
}

/* ==========================================================================
   GRATITUDE COUNTERS
   ========================================================================== */
function renderCounters() {
  const grid = document.getElementById("counters-grid");
  CONFIG.counters.forEach((c) => {
    const card = el("div", "counter-card");
    card.innerHTML = `<div class="counter-num" data-target="${c.target}" data-suffix="${c.suffix || ""}">0</div><div class="counter-label">${c.label}</div>`;
    grid.appendChild(card);
  });
}

function initCounterObserver() {
  const nums = document.querySelectorAll(".counter-num");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  nums.forEach((n) => obs.observe(n));
}

function animateCounter(node) {
  const target = parseInt(node.dataset.target, 10);
  const suffix = node.dataset.suffix || "";
  const duration = 1600;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    node.textContent = Math.floor(eased * target).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   EASTER EGGS
   ========================================================================== */
function initEasterEggs() {
  const spots = [
    { top: "12%", left: "8%" }, { top: "30%", left: "92%" }, { top: "55%", left: "5%" },
    { top: "70%", left: "88%" }, { top: "90%", left: "15%" },
  ];
  spots.forEach((pos, i) => {
    const star = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    star.setAttribute("viewBox", "0 0 24 24");
    star.classList.add("easter-star");
    star.style.top = pos.top;
    star.style.left = pos.left;
    star.style.animationDelay = `${i * 0.4}s`;
    star.innerHTML = '<polygon points="12,1 14.7,8.5 23,8.5 16.3,13.5 18.8,21 12,16.3 5.2,21 7.7,13.5 1,8.5 9.3,8.5"/>';
    star.addEventListener("click", () => {
      const msg = CONFIG.eggMessages[i % CONFIG.eggMessages.length];
      showEgg(msg);
    });
    document.getElementById("app").appendChild(star);
  });

  // Secret: click the nav logo star 5 times fast for a bonus message
  let clicks = 0, clickTimer = null;
  document.querySelector(".nav-logo").addEventListener("click", () => {
    clicks++;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => (clicks = 0), 1200);
    if (clicks >= 5) {
      clicks = 0;
      showEgg("You found the secret. I love you more than five clicks could ever measure.");
    }
  });
}

let eggTimeout = null;
function showEgg(message) {
  const popup = document.getElementById("egg-popup");
  popup.textContent = message;
  popup.classList.add("show");
  clearTimeout(eggTimeout);
  eggTimeout = setTimeout(() => popup.classList.remove("show"), 4200);
}

/* ==========================================================================
   FINALE
   ========================================================================== */
function initFinale() {
  document.getElementById("finale-line1").textContent = "Everything I am today is because of you.";
  const canvas = document.getElementById("finale-canvas");
  let started = false;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !started) {
        started = true;
        startParticleField(canvas, { density: 0.00018, twinkle: true });
        startFallingStars(canvas);
        obs.disconnect();
      }
    });
  }, { threshold: 0.2 });
  obs.observe(document.getElementById("finale"));

  document.getElementById("replay-btn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      document.getElementById("app").style.display = "none";
      document.body.style.overflow = "hidden";
      document.getElementById("splash").classList.remove("hidden");
    }, 500);
  });
}

function startFallingStars(canvas) {
  const ctx = canvas.getContext("2d");
  let stars = [];
  function spawn() {
    stars.push({
      x: Math.random() * canvas.width,
      y: -10,
      len: 60 + Math.random() * 60,
      speed: 4 + Math.random() * 5,
      angle: Math.PI / 4,
      life: 1,
    });
  }
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;
  setInterval(spawn, 900);
  function frame() {
    stars.forEach((s) => {
      const dx = Math.cos(s.angle) * s.speed;
      const dy = Math.sin(s.angle) * s.speed;
      ctx.beginPath();
      ctx.strokeStyle = `rgba(232, 182, 90, ${s.life})`;
      ctx.lineWidth = 2;
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - dx * 6, s.y - dy * 6);
      ctx.stroke();
      s.x += dx; s.y += dy; s.life -= 0.01;
    });
    stars = stars.filter((s) => s.life > 0 && s.y < canvas.height + 50);
    requestAnimationFrame(frame);
  }
  frame();
}

/* ==========================================================================
   GENERIC MODAL OPEN/CLOSE
   ========================================================================== */
function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
function initModalGenerics() {
  document.querySelectorAll(".modal").forEach((modal) => {
    modal.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(modal));
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach((m) => closeModal(m));
    }
  });
}

/* ==========================================================================
   MUSIC TOGGLE (splash + nav both control the same <audio> element)
   ========================================================================== */
function initMusic() {
  const audio = document.getElementById("bg-audio");
  const buttons = [document.getElementById("sound-toggle"), document.getElementById("nav-music")];
  let playing = false;

  function setState(isPlaying) {
    playing = isPlaying;
    buttons.forEach((b) => b && b.setAttribute("aria-pressed", String(isPlaying)));
    const label = document.querySelector("#sound-toggle span");
    if (label) label.textContent = `Music: ${isPlaying ? "On" : "Off"}`;
  }

  buttons.forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (playing) {
        audio.pause();
        setState(false);
      } else {
        audio.play().catch(() => { /* file may not exist yet — that's OK */ });
        setState(true);
      }
    });
  });
}

/* ==========================================================================
   PWA: register the service worker
   ========================================================================== */
function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("service-worker.js").catch(() => {
        // Service workers require HTTPS (or localhost). This will fail
        // harmlessly if you're just double-clicking the file open — that's
        // expected, see the instructions guide.
      });
    });
  }
}
