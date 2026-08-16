# Portfolio — Adewale Adjaoke

Portfolio personnel dynamique en **3D**, direction artistique *"Codex Stellaire"* (raffiné, dark & lumineux, inspiration manga/sci-fi), construit en HTML, CSS (Tailwind CDN), JavaScript pur et **Three.js** — sans build step, facile à faire évoluer.

## Structure du projet

```
portfolio/
├── index.html          → structure de la page (sections = "chapitres")
├── css/
│   └── style.css        → effets visuels custom (panels vitrés, barres, animations)
├── js/
│   ├── data.js           → CONTENU du site (compétences, projets, parcours) — à modifier ici
│   ├── scene.js           → scène 3D (Three.js) : la caméra traverse un monde qui suit les chapitres
│   └── script.js          → logique (menu, rendu du contenu, animations, nav active)
└── assets/
    └── CV_Adewale_Adjaoke.pdf
```

## La scène 3D

`js/scene.js` construit un monde 3D avec Three.js : la caméra avance le long d'un chemin en fonction du scroll, avec une station par chapitre (Profil, Compétences, Projets, Parcours, Contact). Les compétences et projets affichés en 3D sont générés automatiquement depuis `js/data.js` — modifie tes données à un seul endroit.

**Filet de sécurité intégré** : si l'appareil ne supporte pas WebGL, ou si l'utilisateur a activé "réduire les animations", le canvas 3D est automatiquement désactivé et remplacé par un fond en dégradé CSS — le site reste 100% lisible et fonctionnel.

## Modifier le contenu

Tout le contenu dynamique (compétences, projets, formation) se modifie dans **`js/data.js`**, sans toucher au HTML.

## Lancer en local

Ouvrir `index.html` avec l'extension **Live Server** de VS Code (clic droit → "Open with Live Server").

## Déploiement

Site prévu pour être hébergé gratuitement via **GitHub Pages**.
