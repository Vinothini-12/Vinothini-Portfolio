# Vinothini S — Portfolio

Personal portfolio built with React + Vite.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content
- Home page text (profile, stack, experience, education): `src/data.js`
- BorrowBuddy case study (`/work/borrowbuddy`): `src/work/borrowbuddy.js`, screenshots in `public/work/borrowbuddy/`
Put your résumé at `public/Vinothini_resume.pdf` so the Résumé button can download it.

## Deploy
Push to GitHub and import the repo on Vercel or Netlify (build: `npm run build`, output: `dist`).

## Docker
Multi-stage build: Node builds the site, nginx serves the static files.

```bash
docker compose up -d --build   # http://localhost:8080
docker compose down
```

Or without compose:
```bash
docker build -t vinothini-portfolio .
docker run -d -p 8080:80 vinothini-portfolio
```
