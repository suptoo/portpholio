# Umor Faruk Supto — portfolio

Personal portfolio of [Umor Faruk Supto](https://github.com/suptoo): developer, builder and co-founder & CTO of Chakri.ai.

A fast, static site: plain HTML and CSS, plus a small script for the contact form. No framework, no build step, no animations.

## Features

- **Clean and fixed**: white page, ink text and one blue. No theme switching, no animation.
- **Real project visuals**: screenshots of QScope and uxelle, and an actual learnstat session.
- **Responsive** from small phones to wide desktop screens.
- **Self-hosted fonts** (Instrument Sans, JetBrains Mono), so nothing loads from a third party.
- **Accessible**: skip link, visible focus rings, semantic landmarks, labelled form with inline validation. Everything is readable without JavaScript.
- **SEO** — canonical URL, Open Graph / Twitter tags, JSON-LD `Person`, `robots.txt`, `sitemap.xml`, custom `404.html`.
- **Contact form** — posts to [Formspree](https://formspree.io) with a honeypot field and friendly error handling.

## Structure

```
index.html        page content, metadata and structured data
styles.css        design tokens, layout, components
script.js         footer year and contact form
404.html          error page
assets/           fonts, project screenshots, portrait, share image, favicon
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
- **Content:** projects live in the `#work` and "More projects" sections of `index.html`. The download and install numbers there were last checked in December 2026.
- **Contact form:** change the Formspree endpoint in the `<form action>` of `index.html`.
- **Domain:** the canonical URL, Open Graph tags, `robots.txt` and `sitemap.xml` use `https://umorfaruksupto.dev/` — update them if you deploy elsewhere.

## Deploy

Any static host works (GitHub Pages, Vercel, Netlify, Cloudflare Pages). There is no build step: publish the repository root.

## Credits

Fonts: Instrument Sans and JetBrains Mono (SIL OFL, licences in `assets/FONT-LICENSES.txt`).

## License

[MIT](LICENSE)
