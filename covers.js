/* =========================================================
   VISUELS ANIMÉS DES PROJETS
   Chaque projet sans capture d'écran a sa propre petite scène
   néon dessinée en <canvas>. Les scènes ne tournent que quand
   elles sont visibles à l'écran, et accélèrent au survol.
   Pour en ajouter une : écris une fonction dans SCENES, puis
   mets son nom dans cover.scene du projet (script.js).
   ========================================================= */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Petit hasard "fixe" : le même nombre donne toujours le même résultat
  const rnd = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  function fond(ctx, w, h, haut = "#120a2a", bas = "#07060d") {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, haut);
    g.addColorStop(1, bas);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function etoiles(ctx, w, h, t, n = 50) {
    for (let i = 0; i < n; i++) {
      const a = 0.25 + 0.5 * Math.abs(Math.sin(t * 0.8 + i));
      ctx.fillStyle = `rgba(230,227,255,${a})`;
      ctx.fillRect(rnd(i) * w, rnd(i + 99) * h * 0.9, 1.5, 1.5);
    }
  }

  function neon(ctx, couleur, flou) {
    ctx.shadowColor = couleur;
    ctx.shadowBlur = flou;
  }

  const SCENES = {
    /* Route synthwave infinie (InfiniteRunner3D) */
    runner(ctx, w, h, t, c) {
      fond(ctx, w, h, "#1a0833", "#07060d");
      etoiles(ctx, w, h * 0.5, t, 35);
      const horizon = h * 0.56;

      // Soleil rayé
      const r = h * 0.27;
      const sx = w / 2, sy = horizon - r * 0.25;
      const g = ctx.createLinearGradient(0, sy - r, 0, sy + r);
      g.addColorStop(0, "#f5ff3b");
      g.addColorStop(0.6, "#ff2bd6");
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = g;
      ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
      ctx.fillStyle = "#14082c";
      for (let i = 0; i < 6; i++) ctx.fillRect(sx - r, sy + i * r * 0.17, r * 2, 2 + i * 1.6);
      ctx.restore();

      ctx.fillStyle = "#07060d";
      ctx.fillRect(0, horizon, w, h - horizon);

      // Grille en perspective
      ctx.strokeStyle = c;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.55;
      neon(ctx, c, 8);
      ctx.beginPath();
      for (let i = -14; i <= 14; i++) {
        ctx.moveTo(w / 2 + i * w * 0.015, horizon);
        ctx.lineTo(w / 2 + i * w * 0.14, h);
      }
      for (let k = 0; k < 12; k++) {
        const p = ((k / 12 + t * 0.35) % 1);
        const y = horizon + (h - horizon) * p * p;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Obstacles qui arrivent
      for (let i = 0; i < 4; i++) {
        const p = (rnd(i) + t * 0.22) % 1;
        const s = p * p;
        const voie = [-1, 0, 1, -1][i];
        const taille = 6 + 70 * s;
        const x = w / 2 + voie * w * 0.32 * s - taille / 2;
        const y = horizon + (h - horizon) * s - taille;
        ctx.strokeStyle = "#00f0ff";
        neon(ctx, "#00f0ff", 12);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y, taille, taille);
      }

      // Le coureur
      const bond = Math.abs(Math.sin(t * 5)) * h * 0.04;
      ctx.fillStyle = "#fff";
      neon(ctx, c, 18);
      ctx.fillRect(w / 2 - 7, h * 0.86 - bond, 14, 22);
      ctx.shadowBlur = 0;
    },

    /* Envahisseurs en pixels (Jeu Pygame) */
    invaders(ctx, w, h, t, c) {
      fond(ctx, w, h, "#0d0820", "#07060d");
      etoiles(ctx, w, h, t, 60);
      const motifs = [
        ["00111100", "01111110", "11011011", "11111111", "00100100", "01011010"],
        ["00111100", "01111110", "11011011", "11111111", "01011010", "10000001"],
      ];
      const motif = motifs[Math.floor(t * 2) % 2];
      const px = Math.max(2, Math.round(w / 110));
      const dx = Math.sin(t * 0.9) * w * 0.08;
      const dy = ((t * 6) % (h * 0.12));
      ctx.fillStyle = c;
      neon(ctx, c, 10);
      for (let ligne = 0; ligne < 3; ligne++) {
        for (let col = 0; col < 6; col++) {
          const ox = w * 0.14 + col * px * 11 + dx;
          const oy = h * 0.12 + ligne * px * 9 + dy;
          motif.forEach((rang, y) => {
            [...rang].forEach((v, x) => { if (v === "1") ctx.fillRect(ox + x * px, oy + y * px, px, px); });
          });
        }
      }
      // Vaisseau + tirs
      const vx = w / 2 + Math.sin(t * 1.4) * w * 0.3;
      const vy = h * 0.86;
      ctx.fillStyle = "#00f0ff";
      neon(ctx, "#00f0ff", 12);
      ctx.fillRect(vx - px * 4, vy, px * 8, px * 2);
      ctx.fillRect(vx - px, vy - px * 2, px * 2, px * 2);
      for (let i = 0; i < 3; i++) {
        const p = (t * 1.6 + i / 3) % 1;
        const bx = w / 2 + Math.sin((t - p * 0.6) * 1.4) * w * 0.3;
        ctx.fillRect(bx - 1, vy - p * h * 0.7, 2, px * 3);
      }
      ctx.shadowBlur = 0;
    },

    /* Blocs qui tombent sous une lune (Ploe Games, en Lua = "lune") */
    blocks(ctx, w, h, t, c) {
      fond(ctx, w, h, "#150a2e", "#07060d");
      etoiles(ctx, w, h, t, 40);
      // Lune
      const lx = w * 0.8, ly = h * 0.22, lr = h * 0.12;
      ctx.fillStyle = "#f5ff3b";
      neon(ctx, "#f5ff3b", 25);
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#150a2e";
      ctx.beginPath();
      ctx.arc(lx + lr * 0.45, ly - lr * 0.2, lr * 0.9, 0, Math.PI * 2);
      ctx.fill();
      // Blocs
      const cote = w / 14;
      for (let col = 0; col < 14; col++) {
        for (let k = 0; k < 2; k++) {
          const vitesse = 0.12 + rnd(col * 7 + k) * 0.2;
          const p = (rnd(col + k * 50) + t * vitesse) % 1;
          const y = -cote + p * (h + cote);
          ctx.globalAlpha = 0.2 + rnd(col + k) * 0.6;
          ctx.fillStyle = c;
          neon(ctx, c, 10);
          ctx.fillRect(col * cote + 3, y, cote - 6, cote - 6);
        }
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      // Sol en pixels
      ctx.fillStyle = c;
      ctx.globalAlpha = 0.35;
      for (let col = 0; col < 14; col++) {
        const haut = 1 + Math.floor(rnd(col * 3) * 3);
        ctx.fillRect(col * cote + 3, h - haut * cote, cote - 6, haut * cote);
      }
      ctx.globalAlpha = 1;
    },

    /* Planning qui s'allume (Festiplan) */
    calendar(ctx, w, h, t, c) {
      fond(ctx, w, h, "#0b1026", "#07060d");
      const cols = 7, lignes = 5;
      const marge = w * 0.07;
      const cw = (w - marge * 2) / cols;
      const ch = (h - marge * 2 - 18) / lignes;
      // En-tête
      ctx.fillStyle = c;
      ctx.globalAlpha = 0.8;
      ctx.fillRect(marge, marge, w - marge * 2, 6);
      ctx.globalAlpha = 1;
      for (let l = 0; l < lignes; l++) {
        for (let k = 0; k < cols; k++) {
          const x = marge + k * cw, y = marge + 18 + l * ch;
          const on = Math.sin(t * 1.5 + rnd(l * 9 + k) * 12) > 0.55;
          ctx.strokeStyle = "rgba(0,240,255,0.18)";
          ctx.strokeRect(x + 2, y + 2, cw - 4, ch - 4);
          if (on) {
            ctx.fillStyle = c;
            ctx.globalAlpha = 0.25;
            ctx.fillRect(x + 2, y + 2, cw - 4, ch - 4);
            ctx.globalAlpha = 1;
          }
        }
      }
      // Événements qui glissent
      ["#ff2bd6", "#f5ff3b", c].forEach((couleur, i) => {
        const l = [1, 2, 4][i];
        const largeur = cw * (1.5 + i);
        const x = marge + ((t * 0.12 + i * 0.37) % 1) * (w - marge * 2 + largeur) - largeur;
        const y = marge + 18 + l * ch + ch * 0.3;
        ctx.save();
        ctx.beginPath();
        ctx.rect(marge, 0, w - marge * 2, h);
        ctx.clip();
        ctx.fillStyle = couleur;
        neon(ctx, couleur, 14);
        ctx.fillRect(x, y, largeur, ch * 0.4);
        ctx.restore();
      });
      ctx.shadowBlur = 0;
    },

    /* Piste d'athlétisme avec coureurs (Olympique) */
    track(ctx, w, h, t, c) {
      fond(ctx, w, h, "#0a1424", "#07060d");
      const cx = w / 2, cy = h / 2;
      const couleurs = [c, "#ff2bd6", "#f5ff3b", "#3bff8a"];
      for (let i = 0; i < 4; i++) {
        const rx = w * 0.42 - i * w * 0.05, ry = h * 0.36 - i * h * 0.06;
        ctx.strokeStyle = "rgba(0,240,255,0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Coureur + traînée
        const vitesse = 0.55 + rnd(i) * 0.4;
        for (let k = 0; k < 14; k++) {
          const a = t * vitesse - k * 0.04 + i;
          ctx.globalAlpha = 1 - k / 14;
          ctx.fillStyle = couleurs[i];
          neon(ctx, couleurs[i], k === 0 ? 16 : 0);
          ctx.beginPath();
          ctx.arc(cx + rx * Math.cos(a), cy + ry * Math.sin(a), k === 0 ? 5 : 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      // Ligne d'arrivée
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.fillRect(cx - 1, cy + h * 0.17, 2, h * 0.2);
    },

    /* Vinyle qui tourne (Groupie Tracker) */
    vinyl(ctx, w, h, t, c) {
      fond(ctx, w, h, "#1a0a26", "#07060d");
      const cx = w * 0.4, cy = h * 0.5, r = h * 0.4;
      ctx.fillStyle = "#0b0a12";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      for (let i = 1; i < 14; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, r * (0.35 + i * 0.045), 0, Math.PI * 2);
        ctx.stroke();
      }
      // Reflet qui tourne
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 1.8);
      const reflet = ctx.createLinearGradient(-r, 0, r, 0);
      reflet.addColorStop(0.4, "rgba(255,255,255,0)");
      reflet.addColorStop(0.5, "rgba(255,255,255,0.12)");
      reflet.addColorStop(0.6, "rgba(255,255,255,0)");
      ctx.fillStyle = reflet;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      // Étiquette
      ctx.fillStyle = c;
      neon(ctx, c, 20);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#07060d";
      ctx.fillRect(-r * 0.2, -2, r * 0.4, 4);
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Bras de lecture
      ctx.strokeStyle = "#e6e3ff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx + r * 1.05, cy - r * 0.95);
      ctx.lineTo(cx + r * 0.55, cy - r * 0.15);
      ctx.stroke();
      // Onde sonore
      ctx.strokeStyle = "#ff2bd6";
      ctx.lineWidth = 2;
      neon(ctx, "#ff2bd6", 10);
      ctx.beginPath();
      for (let x = w * 0.72; x < w * 0.95; x += 2) {
        const k = (x - w * 0.72) / (w * 0.23);
        const y = cy + Math.sin(x * 0.12 + t * 6) * Math.sin(k * Math.PI) * h * 0.18 * (0.6 + 0.4 * Math.sin(t * 2));
        x === w * 0.72 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    },

    /* Égaliseur + onde (Générateur de musique) */
    equalizer(ctx, w, h, t, c) {
      fond(ctx, w, h, "#1a1a08", "#07060d");
      const n = 30;
      const largeur = w / n;
      const base = h * 0.62;
      for (let i = 0; i < n; i++) {
        const v = (0.5 + 0.5 * Math.sin(t * 3 + i * 0.55)) * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i * 0.21 + rnd(i) * 3)));
        const hauteur = v * h * 0.45;
        const x = i * largeur + 2;
        const g = ctx.createLinearGradient(0, base - hauteur, 0, base);
        g.addColorStop(0, "#ff2bd6");
        g.addColorStop(1, c);
        ctx.fillStyle = g;
        neon(ctx, c, 8);
        ctx.fillRect(x, base - hauteur, largeur - 4, hauteur);
        // Reflet
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 0.18;
        ctx.fillRect(x, base + 4, largeur - 4, hauteur * 0.5);
        ctx.globalAlpha = 1;
      }
      // Onde
      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 2;
      neon(ctx, "#00f0ff", 10);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const y = h * 0.18 + Math.sin(x * 0.04 + t * 4) * h * 0.05 + Math.sin(x * 0.013 - t * 2) * h * 0.04;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    },
  };

  /* ----- Moteur : une seule boucle pour toutes les scènes ----- */
  let actifs = [];
  let dernier = performance.now();

  const visibles = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => { e.target._visible = e.isIntersecting; });
  });

  function dimensionner(cv) {
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.round(r.width * dpr));
    cv.height = Math.max(1, Math.round(r.height * dpr));
    cv._dpr = dpr;
    cv._w = r.width;
    cv._h = r.height;
  }

  function dessiner(cv) {
    const scene = SCENES[cv.dataset.scene];
    if (!scene || !cv._w) return;
    const ctx = cv.getContext("2d");
    const carte = cv.closest(".project");
    const accent = getComputedStyle(carte).getPropertyValue("--accent").trim() || "#00f0ff";
    ctx.setTransform(cv._dpr, 0, 0, cv._dpr, 0, 0);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    scene(ctx, cv._w, cv._h, cv._t, accent);
  }

  const redim = new ResizeObserver((entrees) => {
    entrees.forEach((e) => { dimensionner(e.target); dessiner(e.target); });
  });

  function boucle(maintenant) {
    const dt = Math.min(0.05, (maintenant - dernier) / 1000);
    dernier = maintenant;
    actifs = actifs.filter((cv) => cv.isConnected);
    for (const cv of actifs) {
      if (!cv._visible || cv.closest(".is-hidden")) continue;
      const survol = cv.closest(".project").matches(":hover");
      cv._vitesse += ((survol ? 2.6 : 1) - cv._vitesse) * 0.08; // accélère en douceur au survol
      cv._t += dt * cv._vitesse;
      dessiner(cv);
    }
    if (!document.hidden) requestAnimationFrame(boucle);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reduce) { dernier = performance.now(); requestAnimationFrame(boucle); }
  });

  // Appelée par script.js à chaque fois que les cartes sont (re)dessinées
  window.mountCovers = function (racine = document) {
    racine.querySelectorAll("canvas.cover-canvas").forEach((cv, i) => {
      cv._t = 3 + i * 1.7; // chaque scène démarre à un moment différent
      cv._vitesse = 1;
      dimensionner(cv);
      dessiner(cv);
      visibles.observe(cv);
      redim.observe(cv);
      actifs.push(cv);
    });
  };

  if (!reduce) requestAnimationFrame(boucle);
})();
