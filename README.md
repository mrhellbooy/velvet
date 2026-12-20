# velvet. — interactive wireframe

A React/Vite prototype of an editorial streaming experience. Includes Discover, Films, Creators, My List, Premium, About, Journal and Help routes.

## Run locally

```sh
npm ci
npm run dev
npm run build
```

## Prototype and media notes

- Titles, creators, view counts, film durations and membership claims are illustrative, not production catalog data. The video player streams category-based 1080p Pexels stock footage, not the named films. Its availability depends on the external host. Check the Pexels license and obtain appropriate rights before production use.
- The listening room streams SoundHelix Song 1 as a sample; verify licensing with the rights holder before production use. Media is remotely hosted, not bundled or available offline.
- Account, newsletter, payments and support interactions are UI demonstrations without a server. Saved items and mock sign-in are stored locally in the browser; age confirmation is not identity verification.
- One Lenis instance handles wheel smoothing; reduced-motion users receive native scrolling. No CSS smooth scroll is layered on top.
- Theme 02 is a separate recreation based on the supplied screenshot, not the original source. Use the on-screen switch to move between designs.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` type-checks, builds, and deploys pushes to `main` using GitHub Pages. In the repository settings, set Pages → Build and deployment → Source to **GitHub Actions**. For `mrhellbooy/velvet`, the intended URL is `https://mrhellbooy.github.io/velvet/` after a successful run. Change the `base` in `vite.config.ts` if the repository name changes.

Theme 02 includes reconstructed Browse, Creators, Live, Originals, Pricing, About, Help and demo account/application views, based on the supplied partial source and screenshot. Its persistent audio player streams a sample track. The Eros palette control is in its footer. These views are not the original missing source files. All accounts, live streams, pricing, creator applications, and safety operations are nonfunctional prototypes; no forms are transmitted or stored. Do not enter sensitive personal data.

Theme 02 uses one Lenis instance for wheel scrolling, with a native reduced-motion fallback and automatic cleanup when switching designs. Its Field Notes are original editorial copy, not a real publication. Stock reels and SoundHelix audio are externally hosted; verify rights before production use.

## Premium motion layer

An original animation layer on top of the prototype:

- **WebGL ambient shader** (`src/VelvetShader.tsx`) — hand-written domain-warped FBM GLSL in the velvet ember/rose palette. Mounts in the Theme 01 hero (screen-blended over the photo), the membership panel, and the Theme 02 editor's-quote section. Pauses off screen, renders one static frame under `prefers-reduced-motion`, DPR-capped, full WebGL cleanup on unmount.
- **Silk reveals** — all scroll reveals upgraded to rise + blur with expo easing, column cascades on film grids, perk/card staggers in both themes.
- **Scroll parallax** — hero photo and copy drift at different rates, driven by the Lenis scroll callback (`--hero-y` / `--hero-copy-y`).
- **Micro-interactions** — CTA light sweep, arrow slides, nav underline draw-in, film-card lift, theme-swap crossfade, slim ember scrollbar.
- **Type** — Clash Display (free, [Fontshare](https://fontshare.com)) for kickers, labels and strips.

Design inspiration for the motion language: [godly.website](https://godly.website) and the shader/component catalogs at [scrolltide.co](https://scrolltide.co). All shader code here is original.

## Content & premium additions

- **Intro splash** — "velvet." wordmark blur-in, once per session, skipped under reduced motion
- **Film grain** — animated SVG-noise overlay across both themes (cinema texture)
- **Marquee ticker** — infinite dual-track strip under the hero, pauses on hover
- **Concept press strip** — fictional outlets (Nocturne, The Midnight Post, frame&co…), labeled as concept
- **Stats band** — animated count-up figures (IntersectionObserver, cubic easing), labeled concept figures
- **Testimonials** — three illustrative member quotes, fictional, clearly marked
- **Theme 02 numbers** — gold stats grid before the editor's-quote section
- **Magnetic CTAs** — pointer-following micro-transform on primary buttons (fine pointers only)
