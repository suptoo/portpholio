# Umor Faruk Supto — portfolio

Personal portfolio of [Umor Faruk Supto](https://github.com/suptoo): developer, builder and co-founder & CTO of Chakri.ai.

A static, **zero-runtime-dependency** site (HTML, CSS and a little vanilla JS), designed as a _knitted page_:
a wood-grain table, a stitched cloth, sewn patches for cards, pixel-font labels and a yarn-colour switcher that re-themes the whole page.

## Features

- **Yarn themes** — four colourways (cream/navy, navy/cream, red/cream, green/cream), remembered between visits.
- **Knit-in reveal** — sections appear row by row; disabled for `prefers-reduced-motion` and never hides content when JavaScript is off.
- **Auto colour cycling** — the yarn colourway changes by itself every few seconds, cross-fading the whole page (registered CSS colours) while the headline letters spin in 3D. Picking a swatch stops it and is remembered; the **Auto** button resumes it. Off for `prefers-reduced-motion`.
- **Ticker ribbon** — a slowly scrolling stitched strip of what I work with (pauses on hover, static for reduced motion).
- **Motion layer** — letter-by-letter headline flip, 3D tilt on cards and portrait (fine pointers only), a stitched scroll-progress line and dividers that knit in horizontally.
- **Accessible by default** — skip link, visible focus rings, keyboard-friendly mobile menu, labelled form with inline validation, semantic landmarks.
- **Fast** — no framework; one small script, one stylesheet. The pixel font is embedded; Outfit loads from Google Fonts with `display=swap`.
- **SEO** — canonical URL, Open Graph / Twitter tags, JSON-LD `Person`, `robots.txt`, `sitemap.xml`, custom `404.html`.
- **Contact form** — posts to [Formspree](https://formspree.io) with a honeypot field and friendly error handling.

## Structure

```
index.html        page content, metadata and structured data
styles.css        design tokens (yarn colours), layout, components
script.js         theme switcher + auto cycling, nav, reveal, counters, motion layer, contact form
404.html          "dropped a stitch" error page
assets/           knit + wood textures (SVG), favicon
image.jpeg        portrait
```

## Develop

Requires Node 18+ (only for tooling — the site itself needs no build).

```bash
npm install          # installs prettier (the only dev dependency)
npm start            # serve the site at http://localhost:3000
npm run format       # format everything with Prettier
npm run check        # format check + HTML validation
```

You can also just open `index.html` in a browser.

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
