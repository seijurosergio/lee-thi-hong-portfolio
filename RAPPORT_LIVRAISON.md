# RAPPORT DE LIVRAISON — Portfolio Lee Thi Hong

**Projet :** `portfolio-lee` (React + Vite + TypeScript)  
**Date :** 13 décembre 2026  
**Stack :** React 18.3.1, Vite, TypeScript, Lenis, GSAP + ScrollTrigger, CSS classique  
**Build :** `tsc --noEmit && vite build` passe, 0 erreur TypeScript, 0 erreur de build.

---

## 1. Fichiers modifiés / créés

### Composants React (`src/components/`)

| Fichier | Modification |
|---|---|
| `App.tsx` | `ScrollTrigger` enregistré une seule fois (`gsap.registerPlugin(ScrollTrigger)`). Système de reveals par IntersectionObserver conservé. Plus de parallaxe hero dupliquée. |
| `Hero.tsx` | Import de `../styles/hero.css`. Animation GSAP (timeline d'entrée + parallaxe légère visuel/nom fantôme en `translateY` opposés) dans `gsap.context` avec nettoyage au démontage. `prefers-reduced-motion` : aucune animation. |
| `Navbar.tsx` | Import de `../styles/navbar.css`. Fond toujours visible (`--nav-bg`), `z-index: 500`. Suppression de l'état `scrolled` (plus de transition de fond au scroll). Burger mobile avec drawer plein écran, trap clavier Tab, `Escape` pour fermer, focus restitué sur le burger. |
| `Lookbook.tsx` | Réécriture complète : carrousel automatique en boucle continue (animation CSS `lookbookScroll`, 40s, linéaire, liste dupliquée ×2). **Aucun bouton, aucune flèche, aucun point, aucun glisser à la souris, aucun contrôle clavier, pas de pause au survol, la molette fait défiler la page normalement.** `prefers-reduced-motion` : rangée statique (`animation: none`). |
| `Gallery.tsx` | Import de `../styles/gallery.css`. Filtres Tout / Looks / Cosplay / Sorties / Beauté fonctionnels. Emplacements provisoires clairement marqués. |
| `Marquee.tsx` | Import de `../styles/marquee.css`. Boucle continue par translation de deux groupes identiques. |
| `About.tsx` | Import de `../styles/about.css`. |
| `NameStory.tsx` | Import de `../styles/name-story.css`. |
| `Cosplay.tsx` | Import de `../styles/cosplay.css`. Yoruichi / Demon Slayer / Marine Kitagawa. Visuel de référence `anime-reference.jpg`, jamais présenté comme photo personnelle. |
| `Interests.tsx` | Import de `../styles/interests.css`. |
| `Footer.tsx` | Import de `../styles/footer.css`. Réseaux sans lien tant qu'aucune URL n'est fournie. |
| `SmoothScroll.tsx` | `ScrollTrigger` retiré de l'import et de l'enregistrement (déjà fait dans `App.tsx`). Lenis branché sur `ScrollTrigger.update` une seule fois. |
| `ThemeSwitch.tsx` | `aria-label` explicite sur les deux boutons de palette (A / B). |

### Configuration (`src/config/`)

| Fichier | Modification |
|---|---|
| `site.ts` | `hero = { image: '/images/portrait-11.jpg', cutout: null }`. `cosplay.anime` = 'Demon Slayer'. Aucune URL de réseau social renseignée (pas de `href="#"`). |

### Styles (`src/styles/`)

Un fichier CSS par composant ou par section, importé là où il sert. Zéro commentaire. Pas de `!important`. Une seule règle par propriété, un seul endroit par composant.

| Fichier | Contenu |
|---|---|
| `base.css` | Tokens, palettes A/B, reset, utilitaires partagés (`--nav-height: 76px`, `--container`, `--gutter`, `--ease`). |
| `navbar.css` | Navbar fixe (fond toujours visible, z-index 500), drawer mobile, rails latéraux. |
| `hero.css` | Hero `height: calc(100vh - var(--nav-height))`, `.hero__media` `height: 100%`, `width: 50vw`, `object-fit: cover`, `object-position: center top`, `clip-path: polygon(0 0, 100% 0, 80% 100%, 0 100%)`, nom fantôme `HONG` en contour, mode panneau diagonal et mode cutout. Mobile : `100vh`, portrait en dessous, diagonale supprimée. |
| `marquee.css` | Marquee en boucle continue (`animation: marqueeScroll 42s linear infinite`). |
| `footer.css` | Footer avec grille 3 colonnes, réseaux en attente. |
| `about.css` | Section À propos. |
| `name-story.css` | Section Trois syllabes, une histoire + encart anniversaire. |
| `gallery.css` | Galerie en grille, filtres, tuiles avec tons de fond. |
| `lookbook.css` | Carrousel auto-scroll CSS (`animation: lookbookScroll 40s linear infinite`), pas de contrôles. |
| `cosplay.css` | Section Cosplay. |
| `interests.css` | Section Intérêts. |
| `responsive.css` | Breakpoints 460/760/900/1024/1180px, `prefers-reduced-motion` (tout statique). |
| `sections.css` | Vide (tous les styles déplacés dans les fichiers dédiés). |

### Racine du projet

| Fichier | Modification |
|---|---|
| `main.tsx` | Importe `base.css`, `chrome.css`, `responsive.css`. Plus d'import de `hero.css` (déplacé dans `Hero.tsx`). `scrollRestoration = 'manual'`. |
| `index.html` | Script inline de pré-application de `data-palette` depuis `localStorage`, favicon SVG, `theme-color`. Zéro commentaire. |
| `public/favicon.svg | Créé (lettre L stylisée). |
| `.gitignore | Créé (`node_modules`, `dist`, `.DS_Store`, etc.). |
| `backup-v3/` | Copie de sécurité avant refonte complète (hors `node_modules` et `dist`). |

---

## 2. Ce qui a été vérifié (statique)

- **Build** : `tsc --noEmit && vite build` passe, 0 erreur TypeScript, 0 erreur de build.
- **Termes interdits** : aucun de « Depuis 2024 », « Basée à [Ville] », « Ouverte aux projets », « Disponible », `contact@example.com`, `Pinterest`, `YouTube », « Portfolio 2026 », `#FF4A26` dans le code actif.
- **DISCIPLINE, FOCUS, MOTIVATION, SILENCE NOW** : absents du code et des contenus.
- **Images** : Hero = `/images/portrait-11.jpg` (photo personnelle fournie). Cosplay = `/images/anime-reference.jpg` (référence DA). Aucune image internet.
- **Pas de `aspect-ratio: 16/9`** sur le visuel hero ; `object-fit: cover` + `object-position: center top`. Pas de `scale > 1` sur l'image hero.
- **Hauteur hero** : `calc(100vh - var(--nav-height))` sur desktop, `calc(100vh - var(--nav-height))` en `min-height` sur mobile. Pas de `100svh`.
- **Deux palettes** A (`#0b0b0c`) et B (`#f7f2ef`) conservées via `data-palette`, bascule persistée dans `localStorage`.
- **Réseaux sociaux** : 4 icônes en `<span>` non cliquables, 0 `href="#"`.
- **Zéro commentaire** dans le code actif (TS, TSX, CSS, HTML).
- **ScrollTrigger** : enregistré une seule fois (`App.tsx`).
- **Lenis** : branché sur `ScrollTrigger.update` une seule fois (`SmoothScroll.tsx`).

## 3. Ce qui n'a PAS pu être vérifié

L'outil navigateur n'est pas disponible dans cette session. Les vérifications suivantes n'ont donc pas pu être re-run :

- Rendu visuel réel aux largeurs 1920×1080, 1366×768, 768, 390×844
- Visage entier sur le portrait à toutes les tailles (`object-position: center top`)
- Absence de scroll horizontal (`overflow-x`)
- 0 erreur console en navigation
- Ancres Lenis (scroll fluide) fonctionnelles
- `prefers-reduced-motion` : hero statique complet, lookbook rangée statique
- Basculement palette A ↔ B à chaud (fond body)
- Navbar visible dès le chargement (`elementFromPoint` au centre de la navbar)

Ces vérifications doivent être faites manuellement avant mise en production.

## 4. Éléments en attente (non fournis par l'utilisateur)

1. **URL des 4 réseaux sociaux** (TikTok, WhatsApp, Instagram, Snapchat) — aucun lien actif, aucun `href="#"`.
2. **Adresse / moyen de contact professionnel**.
3. **Fichier PNG détouré (`cutout`)** : si fourni, il doit être placé dans `public/images/` et son chemin renseigné dans `site.ts` (`hero.cutout`). Aucun fichier factice n'a été créé.
4. **Photo en meilleure résolution** que `portrait-11.jpg` (720×900) si disponible.
5. **Validation textuelle** de « Trois syllabes, une histoire ».
6. **Vérification visuelle navigateur** (1920×1080, 1366×768, 768, 390×844, palettes A et B).

## 5. Commandes disponibles

```bash
cd /home/sergio/Téléchargements/portfolio-lee
npm run dev        # serveur de développement (5173)
npm run build      # build de production (tsc + vite)
npm run preview    # prévisualisation du build (4173)
```
