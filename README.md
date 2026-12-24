# Umor Faruk Supto — portfolio

Personal portfolio of [Umor Faruk Supto](https://github.com/suptoo): developer, builder and co-founder & CTO of Chakri.ai.

A fast, static site: plain HTML and CSS, plus a small script for the contact form. No framework, no build step, no animations.

## Features

- **One fixed palette** taken from the portrait: night green, leaf green and lamp yellow.
- **Responsive** from small phones to wide desktop screens.
- **Self-hosted font** (Schibsted Grotesk), so nothing loads from a third party.
- **Accessible**: skip link, visible focus rings, semantic landmarks, labelled form with inline validation. Everything is readable without JavaScript.
- **SEO** — canonical URL, Open Graph / Twitter tags, JSON-LD `Person`, `robots.txt`, `sitemap.xml`, custom `404.html`.
- **Contact form** — posts to [Formspree](https://formspree.io) with a honeypot field and friendly error handling.

## Structure

```
index.html        page content, metadata and structured data
styles.css        design tokens, layout, components
script.js         footer year and contact form
404.html          error page
assets/           font, knitted band and favicon (SVG)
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

- **Colours:** edit the variables under `:root` in `styles.css`.
- **Content:** projects live in the `#work` section of `index.html`. The download and install numbers there were last checked in December 2026.
- **Contact form:** change the Formspree endpoint in the `<form action>` of `index.html`.
- **Domain:** the canonical URL, Open Graph tags, `robots.txt` and `sitemap.xml` use `https://umorfaruksupto.dev/` — update them if you deploy elsewhere.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify, Cloudflare Pages). There is no build step: publish the repository root.

## Credits

Font: Schibsted Grotesk (SIL OFL, licence in `assets/`). The knitted band is a nod to the _Knitted Page_ artifact.

## License

[MIT](LICENSE)
