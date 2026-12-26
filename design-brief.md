# Portfolio de Lee Thi Hong : règles de design

Ce document décrit le site tel qu'il est dans le code. À lire avant toute modification, et à mettre à jour avec elle.

## Point de départ

Les vraies photos et vidéos de Lee portent la page. Le rouge vient de son nom : Hong (紅) veut dire rouge. Tout le reste doit rester discret.

## Couleurs

| Rôle | Valeur |
|---|---|
| Fond | `#f6f2ec` |
| Fond secondaire | `#ede6dc` |
| Texte | `#15110f` |
| Texte secondaire | `#3a322e` |
| Texte discret | `#847870` |
| Rouge | `#b2213a` |
| Rouge clair, sur fond sombre | `#ff8a9b` |
| Fond sombre (cosplay, pied de page) | `#0e0b0b` |

Les cartes de réseaux sociaux gardent les couleurs de leurs marques.

## Typographie

- Inter pour tout : titres en 700 et serrés, texte en 400.
- Noto Serif JP uniquement pour le caractère 紅.

## À ne pas remettre

- Petite étiquette au-dessus d'un titre.
- Numéros 01, 02, 03 : rien dans la page n'est une suite d'étapes.
- Mots en italique ou dans une autre police pour décorer un titre.
- Étiquettes en capitales espacées.
- Fondu à l'apparition de chaque section.
- Date à côté des chiffres, faux « en direct », chiffre non fourni par Lee.

## Animations conservées

- Ouverture : le nom apparaît, puis la photo se pose en carte au défilement.
- Chiffres : compteur et cœurs.
- Phrase « À propos » : les mots s'allument au défilement.
- Bandeau des centres d'intérêt.
- Galerie : les photos se mettent en place au changement de filtre, et la visionneuse suit le doigt.

Tout est neutralisé avec `prefers-reduced-motion`.

## Contenu

Les textes, chiffres, liens et photos sont dans `src/config/site.ts`. Le sens de Lee, Thi et Hong, le 22 mars (Journée mondiale de l'eau) et les centres d'intérêt viennent de Lee : ne pas les retirer ni les réécrire sans son accord.

## Technique

React 19, Vite, TypeScript, un seul fichier de styles (`src/styles/app.css`), aucune bibliothèque d'animation.
