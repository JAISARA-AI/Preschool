# Sunshine Kids Academy — Preschool Landing Page

A modern, premium, fully responsive preschool landing page built with plain HTML, CSS and JavaScript — no frameworks, no build step.

## Preview locally

Just open `index.html` in a browser, or serve it with any static server for a closer-to-production preview (needed for `fetch`/CORS-sensitive testing, not required for this page):

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Project structure

```
.
├── index.html          Page markup (semantic HTML5, SEO meta, ARIA, JSON-LD)
├── css/style.css        Design system, layout, responsive breakpoints
├── js/script.js         Sticky nav, mobile menu, counters, slider, accordion, form validation
├── assets/               Drop real photos here (see assets/README.md)
└── README.md
```

## Replacing placeholder content

- **Images**: every gallery/hero/about image is a labeled gradient placeholder with an HTML comment showing the exact `<img>` tag to swap in — see `assets/README.md`.
- **Section background photos**: the Hero, Achievements and Admissions sections use free-license photos hotlinked from `images.unsplash.com` (see "External image dependency" below) layered under a CSS gradient tint. To change them, edit the `background:` rule for `.hero`, `.achievements`, or `.admissions` in `css/style.css` and swap the `url(...)`.
- **Google Map**: replace the `.map-placeholder` div in the Contact section with a real Google Maps `<iframe>` embed (comment included in `index.html`).
- **Contact form**: `initContactForm()` in `js/script.js` currently validates client-side and shows a success message with no backend. Wire the `fetch()` call of your choice (own API, Formspree, etc.) where noted in the comment.
- **Brand details**: school name, address, phone, email and social links are used consistently across the header, footer, contact section and JSON-LD — search-and-replace as needed.

## External image dependency

The Hero, Achievements and Admissions section backgrounds hotlink three photos from `images.unsplash.com` (free Unsplash License, no attribution required, but the site now depends on that host being reachable). For a fully self-hosted, offline-capable build, download the three images into `assets/` and swap the `url("https://images.unsplash.com/...")` references in `css/style.css` for local paths (e.g. `url("../assets/hero-bg.jpg")`).

## Deploy

**GitHub Pages**
1. Push this repo to GitHub.
2. Settings → Pages → Deploy from branch → select `main` and `/ (root)`.

**Vercel**
1. Import the repo at [vercel.com/new](https://vercel.com/new).
2. Framework preset: "Other" (static site) — no build command needed, output directory is the repo root.

## Accessibility & performance notes

- Semantic landmarks, skip-to-content link, ARIA labels on all interactive controls, visible focus states.
- Respects `prefers-reduced-motion` (disables scroll-reveal/counter animations).
- Images use `loading="lazy"` once real photos are added.
- No external JS dependencies; only Google Fonts (Poppins) is loaded from a CDN.
