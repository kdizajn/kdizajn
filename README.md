# Kdizajn — sajt

Statički sajt u [Astro](https://astro.build)-u, hostovan na Cloudflare Workers.

## Pokretanje

```powershell
npm install
npm run dev      # http://localhost:4321
```

## Build i deploy

```powershell
npm run build    # rezultat u dist/
npm run preview  # pregled izgradjenog sajta
npm run deploy   # build + wrangler deploy
```

Push na `main` pokreće automatski deploy preko Cloudflare Workers Builds
(build: `npm run build`, deploy: `npx wrangler deploy`).

## Struktura

```
src/pages/       rute (fajl = URL)
src/layouts/     <head>, header, footer
src/components/  delovi interfejsa
src/styles/      globalni CSS
src/assets/      slike koje Astro optimizuje
public/          fajlovi koji se serviraju kakvi jesu
```

Detaljnija pravila rada su u `AGENTS.md`.
