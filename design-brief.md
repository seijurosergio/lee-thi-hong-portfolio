# PORTFOLIO — LEE THI HONG
## Note de direction artistique (version livrée — après refonte complète)

> Direction retenue : **« Personal Archive »** — un éditorial de mode qui emprunte la grammaire graphique des fiches personnage anime.
> Le vermillon `#FF4A26` de la première proposition est **abandonné** : il n'apparaît nulle part dans le site. Deux palettes commutables le remplacent.
> Aucune information personnelle n'a été inventée. Les visuels fournis servent de **références de direction artistique**, jamais de photos personnelles.

---

## 1. Concept

Lee n'est pas présentée comme une candidate sur un CV, mais comme **un univers** : un archivage personnel où la mode, le lookbook, le cosplay et les obsessions culturelles deviennent des chapitres de magazine.

Gestes retenus des références :

| Référence | Geste conservé |
|---|---|
| KATO MEGUMI | Navbar éditoriale, nom fantôme géant, split texte / visuel en 2 colonnes, portrait pleine hauteur avec arête diagonale. |
| NOBARA | Hiérarchie nette, blocs d'infos, respiration blanche. |
| KAFKA / CARLOTTA | Galerie en cartes, filtres en pills. |
| HU TAO | Typographie en contour, rails verticaux, accent unique. |
| SHIZUKO | Contraste radical, typo massive — **aucun mot DISCIPLINE/FOCUS/MOTIVATION sur le site**. |
| AZIZI | Portrait traité, composition verticale. |
| MARIN | Énergie collage, rail social — dosée, en ponctuation. |
| NAKANO | Trame et calligraphie en surcouche, avec retenue. |

**Synthèse :** socle éditorial, typographie poster condensée, un seul accent fort par palette, quelques marques graphiques anime comme ponctuation.

---

## 2. Deux palettes

Le sélecteur de palette est visible dans la navbar et le choix est persisté (`localStorage`). L'attribut `data-palette="a" | "b"` est posé sur `<html>`.

### Palette A — photographique sombre

| Rôle | Valeur |
|---|---|
| Fond | `#0b0b0c` |
| Surface | `#141416` |
| Encre / texte | `#f3eee8` |
| Texte discret | `#9d938a` |
| Accent | `#b95468` (bordeaux rosé) |
| Ligne | `rgba(242,238,232,0.14)` |

### Palette B — anime / éditorial clair

| Rôle | Valeur |
|---|---|
| Fond | `#f7f2ef` |
| Surface | `#efe6e2` |
| Encre / texte | `#16100f` |
| Texte discret | `#6d5f58` |
| Accent | `#7b2340` (bordeaux profond) |
| Ligne | `rgba(22,16,15,0.18)` |

> Un accent par palette, appliqué aux boutons, index et micro-détails. Aucune nouvelle couleur n'est ajoutée.

---

## 3. Hero — structure livrée

**Desktop (1180 px+) : 2 colonnes.**
- **Gauche** : eyebrow, nom `LEE / THI / HONG` en Anton très grand, phrase d'intro, méta (Sénégal · 22 mars · Journée mondiale de l'eau), 2 CTA, réseaux sociaux.
- **Droite** : portrait pleine hauteur (`calc(100vh - var(--nav-height))`), touche le bord droit de l'écran, arête diagonale via `clip-path: polygon(0 0, 100% 0, 80% 100%, 0 100%)`.
- **Nom fantôme** `HONG` en contour (`-webkit-text-stroke`), géant, derrière le texte et derrière le visuel.
- **Pas de recadrage 16:9** : `object-fit: cover`, `object-position: center top` pour que le visage reste entier à toutes les tailles. Pas de `scale > 1` sur l'image.

**Mobile (320–900 px) :** texte d'abord, portrait en dessous, diagonale supprimée, nom fantôme masqué sous 560 px, aucun débordement horizontal.

**Deux modes pilotés par `src/config/site.ts` :**
- `hero.cutout = null` (actuel) : panneau diagonal avec la photo `portrait-11.jpg`.
- `hero.cutout = 'chemin/vers/sujet.png'` (à fournir) : le sujet découpé chevauche le nom fantôme (nom derrière lui). Aucun fichier factice créé.

---

## 4. Typographie

| Usage | Fonte | Détail |
|---|---|---|
| Titres poster / nom | Anton | Condensée, capitales, `line-height` serré |
| UI / navigation / labels | Space Grotesk | Capitales espacées pour les labels |
| Corps de texte | Space Grotesk | mesure limitée pour le confort |
| Accent éditorial | Instrument Serif (italique) | mots-clés, citations |
| Kanji décoratif | Noto Sans JP | sous-titres japonais discrets |

Échelle fluide en `clamp()` : nom hero jusqu'à ~12 rem, titres de section ~2.4–6 rem.

---

## 5. Grille & largeurs

- Conteneur éditorial : **1280 px** max (fourchette 1200–1400).
- Conteneur large (galerie) : **1560 px** max.
- Sections full-bleed : Hero, Galerie, Lookbook, Cosplay, Footer.
- Gouttière latérale : `clamp(18px, 4.2vw, 56px)`.

---

## 6. Responsive

| Palier | Comportement |
|---|---|
| **< 460 px** | Drawer plein écran, hero empilé (texte d'abord), galerie 1 colonne, lookbook statique, nom fantôme masqué. |
| **460–760 px** | Galerie 2 colonnes, hero empilé large. |
| **760–1180 px** | Galerie 3 colonnes, rails masqués, hero 2 colonnes. |
| **1180–1440 px** | Hero 2 colonnes, galerie 4 colonnes, rails visibles. |
| **> 1440 px** | Conteneurs plafonnés, gouttières généreuses. |

`prefers-reduced-motion` : Lenis désactivé, aucune animation hero, lookbook rangée statique, tout statique.

---

## 7. Structure livrée

1. **Navbar** — monogramme, liens d'ancre (Accueil, À propos, Le nom, Galerie, Lookbook, Cosplay), sélecteur A/B, burger mobile accessible (Escape, focus trap). Fond toujours visible, z-index au-dessus de tout.
2. **Hero** — nom poster, nom fantôme HONG en contour, phrase d'intro, méta, 2 CTA, réseaux, portrait pleine hauteur avec diagonale (panneau ou sujet découpé).
3. **Marquee** — MODE ✦ COSPLAY ✦ ANIME ✦ MANGA ✦ MUSIQUE ✦ SPORT ✦ BEAUTÉ ✦ CUISINE ✦ SORTIES ✦ LECTURE ✦ VLOGS. Boucle continue.
4. **À propos** — statement éditorial + repères autorisés (Sénégal, 22 mars).
5. **Trois syllabes, une histoire** — LEE / THI / HONG, interprétation personnelle assumée, encart 22 mars / Journée mondiale de l'eau.
6. **Galerie** — colonnes équilibrées, filtres fonctionnels, emplacements provisoires clairement marqués (aucune photo inventée).
7. **Lookbook** — carrousel automatique continu en boucle, **sans aucun contrôle** (pas de bouton, pas de flèche, pas de point, pas de glisser, pas de clavier, pas de pause au survol, molette non captée). Vitesse lente et régulière.
8. **Cosplay** — fiche Yoruichi / Demon Slayer / Marine Kitagawa, visuel de référence.
9. **Intérêts** — liste éditoriale des centres d'intérêt confirmés.
10. **Footer** — contact, réseaux en attente d'URL, drapeaux en repère affectif.

---

## 8. Animations

- **Lenis** : scroll fluide global, désactivé si `prefers-reduced-motion`. Branché sur `ScrollTrigger.update` une seule fois (`SmoothScroll.tsx`).
- **GSAP + ScrollTrigger** :
  - timeline d'entrée courte du hero (eyebrow, lignes du nom, texte, visuel, pied de page),
  - parallaxe légère au scroll : visuel et nom fantôme bougent en `translateY` dans des sens opposés, faible amplitude, sans `scale` qui fait déborder,
  - tout dans `gsap.context` avec nettoyage au démontage.
  - `ScrollTrigger` enregistré une seule fois (`App.tsx`).
- **Reveals** : entrées de section au scroll (IntersectionObserver dans `App.tsx`), une seule fois, repli robuste après lien profond.
- **Marquee** : boucle continue par translation de deux groupes identiques.
- **Lookbook** : auto-défilement continu par animation CSS (`lookbookScroll`, 40s, linéaire, `translateX(-50%)`), boucle sans à-coup grâce à la liste dupliquée.

---

## 9. Stack

`React 18.3.1 + Vite + TypeScript`, CSS classique (custom properties, un fichier CSS par composant importé là où il sert), `Lenis`, `GSAP`, `ScrollTrigger`. Composants séparés, configuration centralisée dans `src/config/site.ts`. Zéro commentaire dans le code. Pas de `!important`.

---

## 10. Contraintes de contenu respectées

- **Visuels** : `portrait-11.jpg` (photo personnelle fournée, 720×900) en hero. `anime-reference.jpg` (référence DA) dans Cosplay. Aucune image internet.
- Les personnages illustrés et les visuels fournis sont explicitement présentés comme des **références de direction artistique**, pas comme des photos de Hong.
- **Supprimés** : « Depuis 2024 », « Basée à [Ville] », « Ouverte aux projets », « Disponible », `contact@example.com`, statistiques et cosplays fictifs, DISCIPLINE, FOCUS, MOTIVATION, SILENCE NOW.
- **Réseaux** : TikTok, WhatsApp, Instagram, Snapchat centralisés ; aucune URL fournie, donc aucun lien actif et aucun `href="#"`.
- Captures WhatsApp non publiées.
- Drapeaux 🇸🇳 🇻🇳 discrets, sans affirmation de nationalité ou d'origine.

---

## 11. Éléments en attente

1. **PNG détouré (`cutout`)** : à placer dans `public/images/` et référencer dans `site.ts` (`hero.cutout`). Aucun fichier factice créé.
2. **Photo en meilleure résolution** que `portrait-11.jpg` si disponible.
3. **URL des quatre réseaux sociaux**.
4. **Adresse / moyen de contact professionnel**.
5. Validation textuelle de « Trois syllabes, une histoire ».
6. Vérification visuelle navigateur (1920×1080, 1366×768, 768, 390×844, palettes A et B) — outil indisponible dans cette session.
