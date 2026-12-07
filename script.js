/* =========================================================
   PORTFOLIO — logique
   - PROJECTS : modifie la liste de tes projets ici
   - I18N     : tous les textes FR / EN
   ========================================================= */

// ---------- Tes projets (modifie librement) ----------
// cat : "game" | "web" | "soft"
// featured : true = mis en avant (badge "À la une")
// demo     : lien vers le site en ligne (bouton "Voir le site")
// private  : true = dépôt privé, on n'affiche pas le lien vers le code
const PROJECTS = [
  {
    repo: "CodeZero", cat: "web", icon: "🤖", tags: ["HTML / CSS", "JavaScript", "Pyodide"],
    featured: true, private: true, demo: "https://codezero-bk5f.netlify.app", cover: { img: "assets/projets/codezero.jpg" },
    title: { fr: "CodeZéro", en: "CodeZéro" },
    desc: {
      fr: "Site ludique pour apprendre à coder depuis zéro (HTML/CSS, JavaScript, Python). Bip le robot explique tout simplement, puis on réussit des missions dans un éditeur intégré : Python tourne dans le navigateur, erreurs traduites en français simple, XP, niveaux et badges.",
      en: "A playful website to learn coding from scratch (HTML/CSS, JavaScript, Python). Bip the robot explains everything simply, then you complete missions in a built-in editor: Python runs in the browser, errors explained in plain words, XP, levels and badges."
    }
  },
  {
    repo: "Salle-de-jeux", cat: "game", icon: "🕹️", tags: ["JavaScript", "Canvas", "Web Audio"],
    featured: true, cover: { img: "assets/projets/salle-de-jeux.jpg" },
    title: { fr: "Salle de jeux", en: "Game Room" },
    desc: {
      fr: "Plateforme de 6 mini-jeux originaux jouables dans le navigateur (serpent, casse-briques, mémoire, morpion avec IA minimax…). JS pur, sons générés, records sauvegardés, jouable sur mobile.",
      en: "A platform of 6 original browser mini-games (snake, breakout, memory, tic-tac-toe with minimax AI…). Vanilla JS, generated sounds, saved high scores, mobile-friendly."
    }
  },
  {
    repo: "ploe-games", cat: "game", icon: "🎮", tags: ["Lua"], cover: { scene: "blocks" },
    title: { fr: "Ploe Games", en: "Ploe Games" },
    desc: {
      fr: "Mes jeux développés en Lua : prototypes, mécaniques de gameplay et expérimentations.",
      en: "My games built in Lua: prototypes, gameplay mechanics and experiments."
    }
  },
  {
    repo: "PyGame-", cat: "game", icon: "👾", tags: ["Python", "Pygame"], cover: { scene: "invaders" },
    title: { fr: "Jeu Pygame", en: "Pygame Game" },
    desc: {
      fr: "Création d'un jeu vidéo en Python avec Pygame : boucle de jeu, sprites et collisions.",
      en: "A video game made in Python with Pygame: game loop, sprites and collisions."
    }
  },
  {
    repo: "tpgameprog", cat: "game", icon: "🏃", tags: ["C#", "3D"], cover: { scene: "runner" },
    title: { fr: "InfiniteRunner3D", en: "InfiniteRunner3D" },
    desc: {
      fr: "Un runner infini en 3D développé en C# : cours, esquive les obstacles et va le plus loin possible.",
      en: "A 3D endless runner built in C#: run, dodge obstacles and go as far as you can."
    }
  },
  {
    repo: "Festiplan", cat: "web", icon: "🎪", tags: ["Python"], cover: { scene: "calendar" },
    title: { fr: "Festiplan", en: "Festiplan" },
    desc: {
      fr: "Application de planification de festivals développée en Python.",
      en: "A festival planning application built in Python."
    }
  },
  {
    repo: "Olympique", cat: "web", icon: "🏅", tags: ["JavaScript"], cover: { scene: "track" },
    title: { fr: "Olympique", en: "Olympique" },
    desc: {
      fr: "Projet web en JavaScript autour des Jeux Olympiques.",
      en: "A JavaScript web project about the Olympic Games."
    }
  },
  {
    repo: "Groupie-traker", cat: "web", icon: "🎸", tags: ["Web", "API"], cover: { scene: "vinyl" },
    title: { fr: "Groupie Tracker", en: "Groupie Tracker" },
    desc: {
      fr: "Site qui récupère et affiche les infos d'artistes et de concerts depuis une API.",
      en: "A website that fetches and displays artist and concert data from an API."
    }
  },
  {
    repo: "generateurdemusique", cat: "soft", icon: "🎵", tags: ["C++"], cover: { scene: "equalizer" },
    title: { fr: "Générateur de musique", en: "Music Generator" },
    desc: {
      fr: "Générateur de musique procédurale écrit en C++.",
      en: "A procedural music generator written in C++."
    }
  },
];

const GITHUB_USER = "Williamleploe";

// ---------- Textes FR / EN ----------
const I18N = {
  fr: {
    "nav.about": "Profil", "nav.projects": "Projets", "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.status": "EN LIGNE — DISPONIBLE POUR UNE ALTERNANCE / UN STAGE",
    "hero.desc": "Étudiant en 3<sup>e</sup> année Développement chez Ynov. Je code des applis, des outils… et des jeux.",
    "hero.cta1": "Voir mes projets", "hero.cta2": "Me contacter",
    "about.title": "Profil joueur",
    "about.class": "Classe", "about.classValue": "Développeur",
    "about.guild": "Guilde", "about.year": "Année", "about.yearValue": "Bachelor 3",
    "about.quest": "Quête", "about.questValue": "Alternance / Stage",
    "about.p1": "Salut, moi c'est William — alias <strong class=\"neon-c\">Ploe</strong>. Je suis en 3<sup>e</sup> année de la filière Développement chez Ynov, et je navigue entre le dev web, le logiciel, le réseau et… le jeu vidéo.",
    "about.fav": "Jeux favoris",
    "about.p2": "Ce qui me motive : <strong class=\"neon-c\">apprendre, découvrir et construire</strong>. J'aime comprendre comment les choses fonctionnent sous le capot, tester de nouvelles technos et passer de l'idée au prototype qui tourne — que ce soit une appli web, un outil en Python ou un petit jeu en Lua ou en C#. Curieux, autonome et à l'aise en équipe.",
    "about.games": "Côté manette, je suis fan de <strong class=\"neon-m\">Titanfall</strong> pour son gameplay nerveux et ses mouvements ultra fluides, et de <strong class=\"neon-m\">Cyberpunk 2077</strong> pour son univers, ses personnages et ses possibilités de gameplay, ce qui a d'ailleurs inspiré le style de ce portfolio. Et quand je ne joue pas, je passe souvent mon temps libre à <strong class=\"neon-c\">coder des petits jeux</strong> pour tester mes propres idées de gameplay.",
    "about.p3": "Je cherche actuellement une <strong class=\"neon-m\">alternance ou un stage</strong> où je pourrai monter en niveau sur des projets concrets.",
    "projects.title": "Quêtes accomplies",
    "projects.all": "Tout", "projects.game": "Jeux", "projects.web": "Web", "projects.soft": "Logiciel & Infra",
    "projects.more": "Tous mes repos sur GitHub →", "projects.view": "Voir le code →",
    "projects.demo": "Voir le site ↗", "projects.featured": "★ À la une",
    "projects.shot": "Capture d'écran de", "cursor.demo": "Voir le site", "cursor.code": "Voir le code",
    "cat.game": "Jeu", "cat.web": "Web", "cat.soft": "Logiciel",
    "skills.title": "Arbre de compétences",
    "skills.lang": "// Langages", "skills.tools": "// Outils & Infra", "skills.game": "// Game dev", "skills.soft": "// Soft skills",
    "skills.network": "Réseau", "skills.vm": "Machines virtuelles", "skills.gameplay": "Gameplay", "skills.leveldesign": "Level design",
    "skills.team": "Travail en équipe", "skills.curious": "Curiosité", "skills.autonomy": "Autonomie",
    "contact.title": "Rejoindre la partie",
    "contact.text": "Une alternance, un stage, un projet ou juste envie de parler dev & jeux ? Envoie-moi un message.",
    "contact.mail": "M'écrire", "contact.cv": "Télécharger mon CV",
    "footer.hint": "↑ ↑ ↓ ↓ ← → ← → B A",
    "typed": ["Développeur full-stack en devenir", "Game dev à mes heures", "Python · JS · C# · Lua · Java", "Étudiant B3 @ Ynov"],
    "konami": "🕹️ CHEAT CODE ACTIVÉ — MODE OVERDRIVE",
    "boot": ["> INITIALISATION DU SYSTÈME...", "> CHARGEMENT DU PROFIL : WILLIAM_KROMMER", "> MODULES : DEV [OK]  GAMING [OK]  NÉON [OK]", "> CONNEXION ÉTABLIE", "> BIENVENUE, VOYAGEUR."]
  },
  en: {
    "nav.about": "Profile", "nav.projects": "Projects", "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.status": "ONLINE — OPEN TO WORK-STUDY / INTERNSHIP",
    "hero.desc": "3<sup>rd</sup>-year Software Development student at Ynov. I build apps, tools… and games.",
    "hero.cta1": "See my projects", "hero.cta2": "Contact me",
    "about.title": "Player profile",
    "about.class": "Class", "about.classValue": "Developer",
    "about.guild": "Guild", "about.year": "Year", "about.yearValue": "Bachelor 3",
    "about.quest": "Quest", "about.questValue": "Work-study / Internship",
    "about.p1": "Hi, I'm William — aka <strong class=\"neon-c\">Ploe</strong>. I'm a 3<sup>rd</sup>-year Software Development student at Ynov, moving between web dev, software, networking and… video games.",
    "about.fav": "Favorite games",
    "about.p2": "What drives me: <strong class=\"neon-c\">learning, discovering and building</strong>. I love understanding how things work under the hood, trying out new tech and going from idea to working prototype — whether it's a web app, a Python tool or a small game in Lua or C#. Curious, self-driven and a team player.",
    "about.games": "When I pick up a controller, I'm a big fan of <strong class=\"neon-m\">Titanfall</strong> for its fast-paced gameplay and ultra-smooth movement, and <strong class=\"neon-m\">Cyberpunk 2077</strong> for its world, its characters and its gameplay possibilities, which actually inspired the look of this portfolio. And when I'm not playing, I often spend my free time <strong class=\"neon-c\">coding small games</strong> to try out my own gameplay ideas.",
    "about.p3": "I'm currently looking for a <strong class=\"neon-m\">work-study position or internship</strong> where I can level up on real projects.",
    "projects.title": "Completed quests",
    "projects.all": "All", "projects.game": "Games", "projects.web": "Web", "projects.soft": "Software & Infra",
    "projects.more": "All my repos on GitHub →", "projects.view": "View code →",
    "projects.demo": "Live site ↗", "projects.featured": "★ Featured",
    "projects.shot": "Screenshot of", "cursor.demo": "Live site", "cursor.code": "View code",
    "cat.game": "Game", "cat.web": "Web", "cat.soft": "Software",
    "skills.title": "Skill tree",
    "skills.lang": "// Languages", "skills.tools": "// Tools & Infra", "skills.game": "// Game dev", "skills.soft": "// Soft skills",
    "skills.network": "Networking", "skills.vm": "Virtual machines", "skills.gameplay": "Gameplay", "skills.leveldesign": "Level design",
    "skills.team": "Teamwork", "skills.curious": "Curiosity", "skills.autonomy": "Autonomy",
    "contact.title": "Join the party",
    "contact.text": "A work-study role, an internship, a project or just want to talk dev & games? Send me a message.",
    "contact.mail": "Email me", "contact.cv": "Download my resume",
    "footer.hint": "↑ ↑ ↓ ↓ ← → ← → B A",
    "typed": ["Aspiring full-stack developer", "Game dev in my spare time", "Python · JS · C# · Lua · Java", "B3 student @ Ynov"],
    "konami": "🕹️ CHEAT CODE ACTIVATED — OVERDRIVE MODE",
    "boot": ["> SYSTEM INITIALIZING...", "> LOADING PROFILE: WILLIAM_KROMMER", "> MODULES: DEV [OK]  GAMING [OK]  NEON [OK]", "> CONNECTION ESTABLISHED", "> WELCOME, TRAVELER."]
  }
};

// ---------- Helpers ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};

let lang = store.get("lang") || ((navigator.language || "fr").startsWith("fr") ? "fr" : "en");

// ---------- Projets ----------
function renderProjects() {
  const t = I18N[lang];
  $("#projects-grid").innerHTML = PROJECTS.map((p, i) => {
    const code = p.private ? "" : `https://github.com/${GITHUB_USER}/${p.repo}`;
    const lien = p.demo || code; // où mène un clic sur le visuel
    const visuel = p.cover?.img
      ? `<img src="${p.cover.img}" alt="${t["projects.shot"]} ${p.title[lang]}" loading="lazy" decoding="async" />`
      : `<canvas class="cover-canvas" data-scene="${p.cover?.scene || ""}" aria-hidden="true"></canvas>`;
    const num = String(i + 1).padStart(2, "0");
    const cover = lien
      ? `<a class="project__cover" href="${lien}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true" data-cursor="${p.demo ? t["cursor.demo"] : t["cursor.code"]}">${visuel}<span class="project__num">${num}</span></a>`
      : `<div class="project__cover">${visuel}<span class="project__num">${num}</span></div>`;
    return `
    <article class="project reveal${p.featured ? " project--featured" : ""}" data-cat="${p.cat}" style="--i:${i % 3}">
      ${cover}
      <div class="project__body">
        <div class="project__head">
          <span class="project__cat">${t["cat." + p.cat]}</span>
          ${p.featured ? `<span class="project__badge">${t["projects.featured"]}</span>` : ""}
          <span class="project__icon" aria-hidden="true">${p.icon}</span>
        </div>
        <h3>${p.title[lang]}</h3>
        <p>${p.desc[lang]}</p>
        <div class="project__tags">${p.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
        <div class="project__links">
          ${p.demo ? `<a class="project__link project__link--demo" href="${p.demo}" target="_blank" rel="noopener">${t["projects.demo"]}</a>` : ""}
          ${code ? `<a class="project__link" href="${code}" target="_blank" rel="noopener">${t["projects.view"]}</a>` : ""}
        </div>
      </div>
    </article>`;
  }).join("");
  applyFilter(currentFilter);
  observeReveals();
  bindTilt();
  if (window.mountCovers) window.mountCovers($("#projects-grid"));
}

let currentFilter = "all";
function applyFilter(f) {
  currentFilter = f;
  $$(".filter").forEach(b => b.classList.toggle("is-active", b.dataset.filter === f));
  $$(".project").forEach(card => card.classList.toggle("is-hidden", f !== "all" && card.dataset.cat !== f));
}
$$(".filter").forEach(b => b.addEventListener("click", () => applyFilter(b.dataset.filter)));

// Effet tilt 3D sur les cartes
function bindTilt() {
  if (reduceMotion || !window.matchMedia("(hover: hover)").matches) return;
  $$(".project").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const k = card.classList.contains("project--featured") ? 3 : 8; // les grandes cartes bougent moins
      card.style.transform = `perspective(1000px) rotateY(${x * k}deg) rotateX(${-y * k}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}

// ---------- Langue ----------
function setLang(l) {
  lang = l;
  store.set("lang", l);
  document.documentElement.lang = l;
  const t = I18N[l];
  $$("[data-i18n]").forEach(el => {
    const v = t[el.dataset.i18n];
    if (typeof v === "string") el.innerHTML = v;
  });
  $$(".lang-toggle [data-lang]").forEach(s => s.classList.toggle("is-on", s.dataset.lang === l));
  renderProjects();
  restartTyping();
}
$("#lang-toggle").addEventListener("click", () => setLang(lang === "fr" ? "en" : "fr"));

// ---------- Effet machine à écrire ----------
let typingTimer;
function restartTyping() {
  clearTimeout(typingTimer);
  const el = $("#typed");
  const words = I18N[lang].typed;
  if (reduceMotion) { el.textContent = words[0]; return; }
  let w = 0, i = 0, deleting = false;
  const tick = () => {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (!deleting && i < word.length) { i++; typingTimer = setTimeout(tick, 60); }
    else if (!deleting) { deleting = true; typingTimer = setTimeout(tick, 1600); }
    else if (i > 0) { i--; typingTimer = setTimeout(tick, 30); }
    else { deleting = false; w = (w + 1) % words.length; typingTimer = setTimeout(tick, 300); }
  };
  tick();
}

// ---------- Apparition au scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
function observeReveals() { $$(".reveal:not(.is-visible)").forEach(el => io.observe(el)); }
$$(".about__card, .about__text, .skills__group, .contact, .section__title").forEach(el => el.classList.add("reveal"));

// Lien actif dans la nav
const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) $$(".nav__links a, .hud__lien").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => navObs.observe(s));

// ---------- Barres latérales HUD : progression + horloge ----------
const hudProgress = $("#hud-progress"), hudScroll = $("#hud-scroll"), hudHeure = $("#hud-heure");
function majHud() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
  if (hudProgress) hudProgress.style.height = (p * 100).toFixed(1) + "%";
  if (hudScroll) hudScroll.textContent = String(Math.round(p * 100)).padStart(3, "0") + "%";
}
window.addEventListener("scroll", majHud, { passive: true });
window.addEventListener("resize", majHud);
majHud();
function majHeure() {
  if (hudHeure) hudHeure.textContent = new Date().toLocaleTimeString("fr-FR", { hour12: false });
}
setInterval(majHeure, 1000);
majHeure();

// ---------- Menu mobile ----------
const burger = $("#burger"), links = $("#nav-links");
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!open));
  links.classList.toggle("is-open", !open);
});
$$("#nav-links a").forEach(a => a.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", "false"); links.classList.remove("is-open");
}));

// ---------- Halo qui suit la souris ----------
const glow = $(".cursor-glow");
window.addEventListener("pointermove", e => {
  glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
}, { passive: true });

// ---------- Curseur "VOIR" sur les visuels des projets ----------
const cursorLabel = $("#cursor-label");
if (cursorLabel && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
  let cible = { x: 0, y: 0 }, pos = { x: 0, y: 0 };
  window.addEventListener("pointermove", e => { cible = { x: e.clientX, y: e.clientY }; }, { passive: true });
  (function suivre() {
    pos.x += (cible.x - pos.x) * 0.2;
    pos.y += (cible.y - pos.y) * 0.2;
    cursorLabel.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    requestAnimationFrame(suivre);
  })();
  const grille = $("#projects-grid");
  grille.addEventListener("pointerover", e => {
    const c = e.target.closest(".project__cover[data-cursor]");
    if (!c) return;
    cursorLabel.textContent = c.dataset.cursor;
    cursorLabel.style.setProperty("--accent", getComputedStyle(c).getPropertyValue("--accent"));
    cursorLabel.classList.add("is-on");
  });
  grille.addEventListener("pointerout", e => {
    const c = e.target.closest(".project__cover");
    if (c && !c.contains(e.relatedTarget)) cursorLabel.classList.remove("is-on");
  });
}

// ---------- Konami code (easter egg gaming) ----------
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let kIdx = 0;
window.addEventListener("keydown", e => {
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  kIdx = key === KONAMI[kIdx] ? kIdx + 1 : (key === KONAMI[0] ? 1 : 0);
  if (kIdx === KONAMI.length) {
    kIdx = 0;
    document.body.classList.toggle("overdrive");
    toast(I18N[lang].konami);
  }
});
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("is-on");
  setTimeout(() => t.classList.remove("is-on"), 3000);
}

// ---------- Boot screen ----------
function boot() {
  const box = $("#boot"), log = $("#boot-log");
  const seen = (() => { try { return sessionStorage.getItem("booted"); } catch { return null; } })();
  if (reduceMotion || seen) { box.classList.add("is-done"); return; }
  document.body.classList.add("is-booting");
  const lines = I18N[lang].boot;
  let n = 0;
  const next = () => {
    if (n < lines.length) { log.textContent += lines[n++] + "\n"; setTimeout(next, 260); }
    else setTimeout(() => {
      box.classList.add("is-done");
      document.body.classList.remove("is-booting");
      try { sessionStorage.setItem("booted", "1"); } catch {}
    }, 400);
  };
  next();
}

// ---------- Init ----------
$("#year").textContent = new Date().getFullYear();
setLang(lang);
boot();
