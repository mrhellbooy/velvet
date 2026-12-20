# Theme 01 — velvet. interactive wireframe

This workspace is **Theme 01: velvet.** It preserves the existing responsive React + Vite prototype and its six-page flow. Treat the other Arena comparison result as **Theme 02**; that separate preview is managed in its own workspace and is not changed, copied, or overwritten here. Both can remain available as distinct directions for further development.

## Pages and routes

| Page | URL hash | Working interactions |
| --- | --- | --- |
| Discover | `#/` | Featured film, curated picks, categories, sorting, creators, editorial story, Premium CTA |
| Films | `#/films` | Full searchable catalog, mood filters, sorting, three curated collections, film detail previews, saved-list buttons |
| Creators | `#/creators` | Four profiles with biographies; creator links filter the film library |
| My List | `#/list` | Saved films and recommended titles; persists in browser localStorage |
| Premium | `#/premium` | Benefits, monthly/yearly pricing toggle, FAQ accordion, sign-up demo flow |
| About | `#/about` | Story, values, and local-demo contact form |
| Journal | `#/journal` | Four original editorial articles with full reading views and related stories |
| Help | `#/help` | Searchable, grouped help topics, accessible accordions, and local-demo contact form |

Global navigation, browser back/forward hash navigation, smooth scrolling, scroll progress, reveal motion, back-to-top, mobile navigation, age confirmation, keyboard-closeable dialogs, sign-in demo, and responsive layout are implemented. The scroll indicator updates without re-rendering the page on every animation frame, and smooth scrolling pauses while a dialog is open. Reduced-motion preferences disable the scroll/reveal effects.

The library now contains 16 richly described sample films across Romance, Cinematic, Solo, and Couples. Discover includes a three-card mood guide and a Journal teaser; the For You filter favors categories represented in the viewer’s locally saved list. Four original Journal articles and nine searchable Help answers provide distinct, non-repeated editorial and support content. The newsletter confirmation is local and no longer masquerades as sign-in.

## Content/data notes

The catalog includes realistic **illustrative** film metadata, descriptions, categories, durations, creator biographies, and view counts for wireframing. These are not claims about actual productions or people. Images are licensed stock photos served by Pexels, and the modal plays category-specific Pexels mood footage with an explicit sample-footage notice. No explicit media, backend, account service, payment processor, or message delivery is connected. Age confirmation, saved films, and demo email are saved locally in the browser. The contact form confirms locally only.
