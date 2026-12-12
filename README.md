# Mahmoud Doma portfolio, "The dark room"

Angular 21 + Three.js (lazy loaded) + GSAP. English / Arabic with real RTL.

## Run
    npm i --legacy-peer-deps
    npx ng serve          # dev, http://localhost:4200
    npx ng build          # output: dist/site/browser (static, host anywhere)

## Accent colour (one line)
`src/styles.scss`, bottom:  `:root{--accent:#ff5a1f;--on-accent:#ffffff}`
Amber: `--accent:#e0b64a; --on-accent:#111111`. Everything (UI, canvas sparklines, 3D edges, text cards) reads this variable.

## Structure
    src/app/app.ts               shell: progress bar, cursor, wipe, canvas, global scroll effects
    src/app/data.ts              ALL content (EN + AR): projects, texts, skills, experience
    src/app/core/                i18n service (lang, dir=rtl), UI state, env helpers, scene.ts (WebGL, lazy chunk)
    src/app/gl/gl-controller.ts  loads three on demand, drives hero light + pinned showcase
    src/app/sections/            nav, hero, showcase, systems, about, contact (component + scss each)
    public/img/                  portrait + project screenshots

## Behaviour
- Three.js loads as a separate chunk after first paint (initial JS ~90 kB gzip).
- `prefers-reduced-motion`, no WebGL, or `?nogl` -> plain DOM version (no animation).
- Rendering pauses when the tab is hidden and once the Systems section covers the canvas.
- Placeholders ("Link coming soon"): projects with no live URL (Zytonaa, DEVORA, Da3wa, UFAP, ATLO). Add `live: 'https://...'` and `img: 'img/x.jpg'` in data.ts.

## Case studies and captures
Each project in `src/app/data.ts` can carry `desc` (what it is), `did` (EN/AR bullets: what I did), `stack`, `outcome`.
Missing role or outcome text shows a marked gap only in dev or with `?gaps`; production hides it.

### Moving captures
Drop files in `public/media/` and set two fields on the project:
`img: 'media/<id>.jpg'` (poster, also the reduced-motion/slow-connection fallback) and `video: 'media/<id>.mp4'`.
The 3D screen draws them inside a browser frame with the project URL. Only the front screen plays; no video loads on data saver / 2g or with reduced motion.

Spec per clip: 16:9 screen recording, 1920x1080 or 1600x900, MP4 H.264, no audio, 5 to 8 s seamless loop, under 3 MB. Poster JPG, same ratio, under 400 kB.

Make one from a live URL: `node scripts/capture.mjs https://example.com <id> 6` (needs puppeteer-core, Chrome, ffmpeg).
