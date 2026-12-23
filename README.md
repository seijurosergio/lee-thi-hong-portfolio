# Lee Thi Hong · Portfolio

Site vitrine de Lee Thi Hong, créatrice de contenu au Sénégal.
React + Vite + TypeScript, sans dépendance superflue.

## Lancer le site

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Mettre en ligne

```bash
npm run build
```

Le dossier `dist/` contient le site prêt à publier (Netlify, Vercel, Cloudflare Pages…).

## Modifier le contenu

Tout le texte, les chiffres, les réseaux et la liste des photos sont dans **`src/config/site.ts`**.
Pour ajouter une photo : la déposer dans `public/images/` puis l'ajouter au tableau `photos`.

## Structure

- `src/components/Chrome.tsx` : barre de navigation, contact, pied de page
- `src/components/Hero.tsx` : ouverture, chiffres, manifeste
- `src/components/Story.tsx` : le nom, les contenus, cosplay, centres d'intérêt
- `src/components/Gallery.tsx` : galerie filtrable et visionneuse (glisser au doigt, flèches du clavier, Échap)
- `src/styles/app.css` : tout le style
