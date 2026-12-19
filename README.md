# Carnet : Blog personnel (Frontend React + Vite)

## Lancer en local
```bash
npm install
npm run dev
```
Ouvrir l'adresse affichée (souvent http://localhost:5173). Le **backend doit tourner** sur http://localhost:5000.

## Adresse de l'API
Elle est dans le fichier `.env` :
```
VITE_API_URL=http://localhost:5000/api
```
Pour la mise en ligne, crée un fichier `.env.production` avec l'URL du backend hébergé :
```
VITE_API_URL=https://ton-backend.onrender.com/api
```

## Structure
```
src/
├── api/axios.js            connexion à l'API (ajoute le token)
├── context/AuthContext.jsx utilisateur connecté (login, register, logout)
├── components/             Navbar, Layout, ProtectedRoute, ArticleCard,
│                           ArticleForm, CommentList, Avatar, Loader, EmptyState, AuthLayout
├── pages/                  Login, Register, Dashboard, MyArticles, NewArticle,
│                           EditArticle, ArticleDetail, Friends
├── App.jsx                 les routes
├── main.jsx                point d'entrée
└── index.css               le thème
```

## Photos
Le bandeau utilise 3 photos libres de droits (Unsplash), listées dans `src/images.js`.
Si internet est coupé, des illustrations locales (`public/hero/`) s'affichent à la place.

## Mettre tes propres photos
Le bandeau du haut utilise 3 images dans `public/hero/` (`hero-1.svg`, `hero-2.svg`, `hero-3.svg`).
Mets tes photos dans `public/hero/` puis change les lignes `url` dans `src/images.js` (par exemple `hero/ma-photo.jpg`).

## Déployer sur GitHub Pages
1. Mets en ligne le backend d'abord (voir le README du backend) et note son adresse.
2. Ouvre `.env.production` et remplace l'adresse par la tienne (garde `/api` à la fin).
3. Crée un dépôt GitHub `blog-frontend` (vide) puis, dans ce dossier :
```bash
git init
git add .
git commit -m "Frontend blog"
git branch -M main
git remote add origin https://github.com/TON_COMPTE/blog-frontend.git
git push -u origin main
npm run deploy
```
4. Sur GitHub : Settings > Pages > Branch `gh-pages` > dossier `/ (root)` > Save.
5. Ton blog est en ligne sur `https://TON_COMPTE.github.io/blog-frontend/` (1 à 2 minutes).
