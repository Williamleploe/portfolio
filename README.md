# Portfolio — William Krommer (Ploe)

Portfolio cyberpunk / néon, dev & gaming. HTML / CSS / JS pur, FR + EN.

## Fichiers
| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `style.css` | Design (couleurs en haut du fichier, dans `:root`) |
| `script.js` | Projets (`PROJECTS`), textes FR/EN (`I18N`), animations |
| `netlify.toml` | Config Netlify |
| `assets/cv.pdf` | **À ajouter** : ton CV |

## À personnaliser avant de publier
- [ ] `index.html` : ton e-mail (`mailto:`) et ton URL LinkedIn (cherche `TODO`)
- [ ] Mets ton CV dans `assets/cv.pdf`
- [ ] `script.js` → `PROJECTS` : corrige les descriptions de tes projets
- [ ] `index.html` → section Skills : ajuste les niveaux (`--lvl:80%`)

## Mettre en ligne sur Netlify
1. Crée un repo GitHub (ex. `portfolio`) et pousse ces fichiers :
   ```powershell
   git init
   git add .
   git commit -m "Portfolio v1"
   git branch -M main
   git remote add origin https://github.com/Williamleploe/portfolio.git
   git push -u origin main
   ```
2. Sur netlify.com → **Add new site → Import an existing project → GitHub** → choisis le repo.
3. Build command : *(vide)* · Publish directory : `.` → **Deploy**.
4. Chaque `git push` met le site à jour automatiquement.
5. Optionnel : **Site configuration → Change site name** pour avoir `ploe.netlify.app`.

## Easter egg
Tape le Konami code sur le site : ↑ ↑ ↓ ↓ ← → ← → B A 🕹️
