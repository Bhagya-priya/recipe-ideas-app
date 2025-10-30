# Recipe Ideas — Taylor

A small React + Vite + Tailwind application that helps a busy professional (Taylor) find recipes from TheMealDB API based on ingredients, mood, or saved favorites.

## Features
- Search meals by ingredient using TheMealDB API.
- View meal details (ingredients, instructions, YouTube link).
- Mood filters (Quick / Comfort).
- Save favorites (stored in localStorage).
- Responsive UI with Tailwind CSS.
- Graceful error handling and loading state.

## How to run locally (ready to deploy)
1. Ensure Node.js (>=16) and npm are installed.
2. Install dependencies:
```bash
npm install
```
3. Run the dev server:
```bash
npm run dev
```
4. Build for production:
```bash
npm run build
```
5. Preview production build:
```bash
npm run preview
```

## Deploy
This project can be deployed to Vercel, Netlify, or any static host. For Vercel: connect your GitHub repo and deploy; the build command is `npm run build` and the output directory is `dist/`.

## Notes
- API used: TheMealDB (https://www.themealdb.com)
- No backend is required; all data is fetched client-side.
- If you want a GitHub repo and a deployed demo (CodeSandbox/StackBlitz/Vercel), push the folder to GitHub and connect to your preferred host.

