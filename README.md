# Velvet 2.0 — Two-Theme Edition

A completely hand-crafted, zero-dependency web project with **two full themes** — **Noir** (dark) and **Ivoire** (light). Pure HTML, CSS and vanilla JavaScript: no frameworks, no build step, no `node_modules`.

## ✨ What's inside

| Area | Details |
|---|---|
| **Themes** | 2 complete themes, each with its own palette, shadows, glows, gradients and photography |
| **Sections** | Sticky nav, hero (theme-swapped imagery + live chips), marquee, features, showcase gallery, pricing, testimonials, CTA, footer |
| **Components** | Buttons (primary/ghost/light/outline), cards, eyebrow labels, badges, chips, quote blocks, price tables |
| **Motion** | Scroll reveals (IntersectionObserver), hover micro-interactions, marquee, theme crossfade — all disabled under `prefers-reduced-motion` |
| **A11y** | Contrast-checked palettes, visible focus rings, ARIA labels, keyboard-friendly menu, `aria-pressed` theme toggle |
| **Responsive** | Mobile-first, breakpoints at 960 / 720 / 420 px |

## 🎨 The two themes

- **Noir** — deep charcoal `#0C0A10`, violet accents, glowing gradients, dark velvet hero photography.
- **Ivoire** — warm cream `#F7F4EE`, richer violet for contrast, soft daylight photography.

Switching is instant and persistent:

- Toggle in the nav (or the hero "Switch theme" button).
- Choice saved to `localStorage` (`velvet-theme`).
- First visit honors `prefers-color-scheme`.
- An inline head script applies the stored theme **before first paint** — no flash of the wrong theme.
- `theme-color` meta updates so the browser chrome matches.

## 📁 Structure

```
velvet/
├── index.html          # Single page, all sections
├── css/style.css       # Design tokens + both themes + components
├── js/main.js          # Theme switch, mobile nav, scroll reveals
├── assets/img/
│   ├── hero-noir.jpg       # Noir hero (velvet, dramatic light)
│   ├── hero-ivoire.jpg     # Ivoire hero (velvet, daylight)
│   ├── showcase-emerald.jpg
│   └── showcase-ivory.jpg
└── README.md
```

## 🚀 Run locally

Any static server works:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
# or
npx serve .
```

Then open `http://localhost:4173`. Opening `index.html` directly also works.

## 🛠 Customize

- **Colors:** edit the `[data-theme="noir"]` and `[data-theme="ivoire"]` token blocks at the top of `css/style.css`.
- **Fonts:** Fraunces (display) + Inter (body), loaded from Google Fonts with system fallbacks.
- **Content:** all copy lives in `index.html`.

## 📄 License

MIT — use it for anything.
