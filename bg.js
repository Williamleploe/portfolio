/* =========================================================
   FOND ANIMÉ — pluie de code néon sur les côtés
   Elle ne s'affiche que dans les bandes vides à gauche et à
   droite du contenu (grands écrans), pour ne pas gêner la
   lecture. Les signes s'allument autour de la souris et la
   pluie accélère quand on fait défiler la page.
   ========================================================= */
(() => {
  const canvas = document.getElementById("bg-rain");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SIGNES = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ<>/{}[]#$%&*+=;:ΣΔΛΞ".split("");
  const LARGEUR_CONTENU = 1200; // même largeur max que les sections
  const TAILLE = 16;            // taille d'un signe
  const MARGE_MIN = 90;         // en dessous, pas de pluie (écran trop étroit)

  let w, h, dpr, colonnes = [];
  let souris = { x: -999, y: -999 };
  let elan = 0;                 // vitesse en plus quand on scrolle
  let dernierScroll = window.scrollY;

  function couleurs() {
    const s = getComputedStyle(document.body);
    return { cyan: s.getPropertyValue("--cyan").trim() || "#00f0ff", magenta: s.getPropertyValue("--magenta").trim() || "#ff2bd6" };
  }

  function preparer() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const marge = (w - LARGEUR_CONTENU) / 2;
    colonnes = [];
    if (marge < MARGE_MIN) return;
    const nb = Math.floor(marge / TAILLE);
    for (let i = 0; i < nb; i++) {
      // Plus on s'éloigne du contenu, plus la pluie est visible
      const force = 0.35 + 0.65 * (1 - i / nb);
      colonnes.push(nouvelleColonne(i * TAILLE + 4, force));
      colonnes.push(nouvelleColonne(w - (i + 1) * TAILLE + 4, force));
    }
  }

  function nouvelleColonne(x, force) {
    return {
      x,
      force,
      y: Math.random() * h,
      vitesse: 30 + Math.random() * 70,     // pixels par seconde
      longueur: 12 + Math.floor(Math.random() * 20),
      magenta: Math.random() < 0.18,
      signes: Array.from({ length: 30 }, () => SIGNES[(Math.random() * SIGNES.length) | 0]),
    };
  }

  function dessiner(dt) {
    ctx.clearRect(0, 0, w, h);
    if (!colonnes.length) return;
    const { cyan, magenta } = couleurs();
    ctx.font = `${TAILLE - 2}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";

    for (const c of colonnes) {
      c.y += (c.vitesse + elan) * dt;
      if (c.y - c.longueur * TAILLE > h) {
        c.y = -Math.random() * h * 0.3;
        c.vitesse = 30 + Math.random() * 70;
      }
      // De temps en temps, un signe change
      if (Math.random() < 0.04) c.signes[(Math.random() * c.signes.length) | 0] = SIGNES[(Math.random() * SIGNES.length) | 0];

      for (let k = 0; k < c.longueur; k++) {
        const y = c.y - k * TAILLE;
        if (y < -TAILLE || y > h + TAILLE) continue;
        const distance = Math.hypot(c.x - souris.x, y - souris.y);
        const proche = Math.max(0, 1 - distance / 140);  // 1 = juste sous la souris
        const queue = 1 - k / c.longueur;                 // la tête brille, la queue s'efface
        let alpha = (k === 0 ? 1 : 0.38 * queue) * c.force + proche * 0.8;
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillStyle = k === 0 || proche > 0.3 ? "#ffffff" : c.magenta ? magenta : cyan;
        ctx.shadowColor = c.magenta ? magenta : cyan;
        ctx.shadowBlur = k === 0 || proche > 0.3 ? 12 : k < 4 ? 6 : 0;
        ctx.fillText(c.signes[k % c.signes.length], c.x, y);
      }
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  let avant = performance.now();
  let accumule = 0;
  function boucle(maintenant) {
    const dt = Math.min(0.1, (maintenant - avant) / 1000);
    avant = maintenant;
    accumule += dt;
    elan *= 0.92; // l'élan du scroll retombe doucement
    // ~40 images par seconde suffisent pour un fond
    if (accumule >= 1 / 40) {
      dessiner(accumule);
      accumule = 0;
    }
    if (!document.hidden) requestAnimationFrame(boucle);
  }

  window.addEventListener("resize", () => { preparer(); if (reduce) dessiner(0); });
  window.addEventListener("pointermove", (e) => { souris = { x: e.clientX, y: e.clientY }; }, { passive: true });
  document.addEventListener("pointerleave", () => { souris = { x: -999, y: -999 }; });
  window.addEventListener("scroll", () => {
    const delta = Math.abs(window.scrollY - dernierScroll);
    dernierScroll = window.scrollY;
    elan = Math.min(600, elan + delta * 4);
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reduce) { avant = performance.now(); requestAnimationFrame(boucle); }
  });

  preparer();
  if (reduce) dessiner(0); // image fixe si on préfère moins d'animations
  else requestAnimationFrame(boucle);
})();
