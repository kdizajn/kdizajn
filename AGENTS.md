# AGENTS.md

Uputstvo za rad u ovom repozitorijumu. Kratko i konkretno — dopunjuj samo onim što se ne vidi iz koda.

> Stanje rada i sledeći koraci su u `STATUS.md` (lokalna beleška, nije deo repozitorijuma). Pročitaj je pre nego što počneš.

## Šta je ovo

Sajt brenda **Kdizajn**, rađen u **Astro 7** (`output: 'static'`). Astro se izvršava na build-u i u browser šalje čist HTML i CSS — JS ide samo tamo gde se eksplicitno zatraži (islands).

- Node 24 LTS (`v24.22.3`), npm 11.
- Hosting: **Cloudflare Worker sa statičkim asset-ima**, konfigurisan u `wrangler.jsonc` (asset direktorijum `./dist`).
- Repo: `kdizajn` na GitHub-u, `main` se automatski deployuje.

## Okruženje (provereno)

- **Node nije na PATH-u** OpenCode procesa, iako je instaliran u `C:\Program Files\nodejs`. Na početku svake komande:

  ```powershell
  $env:Path = 'C:\Program Files\nodejs;' + $env:Path
  ```

- `npm.ps1` je blokiran execution policy → koristi `npm.cmd` i `npx.cmd`, ne `npm`/`npx`.
- **Disk je skoro pun** (~9 GB slobodno na `C:`). Ne dodavati teške zavisnosti bez pitanja; ako `npm install` padne sa `ENOSPC`, prvo proveri slobodan prostor, ne sintaksu.
- Git 2.56 je u `C:\Program Files\Git\cmd\git.exe` (isti PATH problem kao Node).

## Komande

| Komanda | Šta radi |
|---|---|
| `npm run dev` | dev server na `http://localhost:4321` (hot reload) |
| `npm run build` | statički build u `dist/` |
| `npm run preview` | pregled već izgrađenog `dist/` |
| `npm run deploy` | build + `wrangler deploy` (ručni deploy, retko potreban) |

## Struktura

- `src/pages/` — rute; `index.astro` je `/`, `o-nama.astro` je `/o-nama`.
- `src/layouts/` — `BaseLayout.astro` i slični; `<head>`, meta, header/footer se pišu jednom.
- `src/components/` — `Header`, `Footer`, `ThemeToggle`, `PageHero`, `CtaBand`.
- `src/data/site.ts` — jedno mesto za kontakt podatke, navigaciju i usluge; ne duplirati tekst po stranicama.
- `src/styles/` — globalni CSS; scoped stilovi idu u `<style>` unutar komponente.
- `src/assets/` — slike koje Astro optimizuje (`<Image />`).
- `public/` — fajlovi koji se serviraju kakvi jesu (`robots.txt`, favicon, OG slike).
- `astro.config.mjs`, `wrangler.jsonc`, `tsconfig.json`.

## Konvencije

- Sav vidljivi tekst je na srpskom (latinica). Nazivi fajlova i komponenti: `kebab-case`.
- **Bez UI frameworka** (React/Vue/Svelte) i bez Tailwind-a dok se izričito ne dogovori. Interaktivnost = mali vanilla `<script>` ili islands, svesno i retko.
- Boje, radijusi i širine samo kroz CSS varijable u `:root`; tema se bira atributom `data-theme` na `<html>`, a **tamna je default**. Izbor korisnika se pamti u `localStorage` i primenjuje skriptom u `<head>` pre prvog paint-a (bez treperenja).
- Animacije: **GSAP + ScrollTrigger**, jedina klijentska biblioteka. Elementi koji se pojavljuju nose `data-reveal` (i opciono `data-reveal-delay`); logika je u `BaseLayout`. `prefers-reduced-motion` se poštuje, a ako GSAP ne učita, `html.js` se skida i sadržaj ostaje vidljiv.
- Kartice koje se naginju na hover nose `data-tilt`; ponašanje je u `global.css` i `BaseLayout`. Ako element ima i `data-reveal`, reveal animira samo `opacity` — GSAP-ov inline `transform` bi pregazio CSS nagib.
- Slike sadržaja idu u `src/assets/images/` i kroz Astro `<Image />`; `public/` je samo za fajlove koji se serviraju kakvi jesu.
- `localStorage` pristup uvek kroz `try/catch`.
- Progresivno unapređenje: elementi koji traže JS su u HTML-u `hidden` i otkrivaju se iz skripte. Stranica mora da bude čitljiva bez JS-a.
- Pristupačnost nije opciona: semantički tagovi, `aria-*`, `:focus-visible`, `.visually-hidden`, `alt` na svakoj slici.
- Interni linkovi su root-relative (`/o-nama/`), jer se sajt build-uje i servira sa domena — ne `file://`.
- Meta tagovi (`title`, `description`, `og:*`) se postavljaju kroz props layout-a, ne kopiraju po stranicama.

## Deploy

- Push na `main` → Cloudflare Workers Builds pokreće `npm run build` pa `npx wrangler deploy`.
- **Push = objava.** Ne pushuj dok korisnik izričito ne kaže („objavi", „pusti online"). Lokalni commit je u redu i poželjan.
- Live URL se čita iz Cloudflare dashboard-a; ne pogađaj ga i ne stavljaj u sadržaj bez dogovora.

## Ne radi

- Ne commitovati `dist/`, `.astro/`, `node_modules/` (pokriveno `.gitignore`-om).
- Ne dodavati `@astrojs/cloudflare` adapter dok sajt ostaje potpuno statički — adapter je za SSR i menja način deploya.
- Ne uvoditi klijentske biblioteke za stvari koje rešava HTML/CSS. GSAP je već u projektu i tu ostaje; nove biblioteke samo uz dogovor.
