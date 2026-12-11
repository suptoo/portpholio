# Umor Faruk Supto — portfolio

Personal portfolio of [Umor Faruk Supto](https://github.com/suptoo): developer, builder and co-founder & CTO of Chakri.ai.

A static site with **no runtime dependencies** (HTML, CSS, vanilla JS and one self-contained, lazily loaded 3D bundle), designed as a _knitted page_:
a wood-grain table, a stitched cloth, sewn patches for cards, pixel-font labels and a yarn-colour switcher that re-themes the whole page.

## Features

- **Yarn themes** — four colourways (cream/navy, navy/cream, red/cream, green/cream), remembered between visits.
- **Knit-in reveal** — sections appear row by row; disabled for `prefers-reduced-motion` and never hides content when JavaScript is off.
- **3D yarn ball** — a Three.js scene that winds a single strand into a ball, follows the pointer, rolls as you scroll and takes the active yarn colour. Loaded lazily; skipped when WebGL is unavailable, and drawn as one static frame for `prefers-reduced-motion`.
- **Motion layer** — letter-by-letter headline flip, 3D tilt on cards and portrait (fine pointers only), a stitched scroll-progress line and dividers that knit in horizontally.
- **Accessible by default** — skip link, visible focus rings, keyboard-friendly mobile menu, labelled form with inline validation, semantic landmarks.
- **Fast** — no framework; the page itself is one small script and one stylesheet, and the 3D bundle (~139 kB gzipped) loads only after first paint. The pixel font is embedded; Outfit loads from Google Fonts with `display=swap`.
- **SEO** — canonical URL, Open Graph / Twitter tags, JSON-LD `Person`, `robots.txt`, `sitemap.xml`, custom `404.html`.
- **Contact form** — posts to [Formspree](https://formspree.io) with a honeypot field and friendly error handling.

## Structure

```
index.html        page content, metadata and structured data
styles.css        design tokens (yarn colours), layout, components
script.js         theme switcher, nav, reveal, counters, motion layer, contact form
src/hero3d.js     source of the 3D yarn ball (imports three)
404.html          "dropped a stitch" error page
assets/           knit + wood textures (SVG), favicon, hero3d.js (built bundle — committed)
image.jpeg        portrait
```

## Develop

Requires Node 18+. The built `assets/hero3d.js` is committed, so deploying needs no build step; rebuild only after editing `src/hero3d.js`.

```bash
npm install          # prettier, three, esbuild (dev dependencies only)
npm run build        # bundle src/hero3d.js -> assets/hero3d.js
npm start            # serve the site at http://localhost:3000
npm run format       # format everything with Prettier
npm run check        # format check + HTML validation
```

Serve the folder over HTTP (`npm start`) to see the 3D ball — browsers block ES modules on `file://`. Opening `index.html` directly still works; the 3D ball is simply left out.

## Customise

- **Colours:** edit the `--bg`, `--ink`, `--accent` values under `:root[data-yarn="…"]` in `styles.css`.
- **Content:** projects live in the `#work` section of `index.html`; numbers in the `.numbers` block.
- **Contact form:** change the Formspree endpoint in the `<form action>` of `index.html`.
- **Domain:** the canonical URL, Open Graph tags, `robots.txt` and `sitemap.xml` use `https://umorfaruksupto.dev/` — update them if you deploy elsewhere.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify, Cloudflare Pages). There is no build step: publish the repository root.

## Credits

Visual language inspired by the _Knitted Page_ artifact. Fonts: Outfit (SIL OFL) and Stitch Five.

## License

[MIT](LICENSE)
