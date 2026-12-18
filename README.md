# Kavin Eksith — Full-Stack Developer, Cybersecurity & Automation Expert

🔗 **Live site:** [kavineksith.github.io](https://kavineksith.github.io)

A premium, light "liquid glass" themed personal portfolio showcasing full-stack web development, cybersecurity, and cloud infrastructure experience — complete with a technology grid, project showcase, credentials/certifications section, and a searchable multi-page project catalog spanning live web projects, CLI/sysadmin tools, frameworks & libraries, and GitHub repositories.

---

## ✨ Features

- **Liquid glass UI** — soft white/blue background with blurred gradient accents and frosted glassmorphism panels (cards, tabs, nav) throughout
- **Animated Canvas background** for the hero section, with time-of-day and festival-aware color themes
- **Project showcase** on the homepage with hover-interactive, glass-tinted cards — including **tech-stack chips** on every card — plus a dedicated multi-page catalog for the full project list
- **Four project divisions**, each with its own searchable, filterable page under `pages/`:
  - **Live Web Projects** — real-world client sites, dummy/concept landing pages (React/Vite/TypeScript), and static templates
  - **CLI & Sysadmin Tools** — networking, sysadmin, privacy-focused, and CTF tools built with Python, Shell and Rust
  - **GitHub Projects** — custom frameworks & libraries (JS/TS/SCSS), static sites (incl. Frontend Mentor challenges), and tutorials
  - **Portfolio Projects** — featured work with role, year, tech stack and highlights (`pages/portfolio-projects.html`, `data/portfolio/`)
- **Tech stack on every project** — each card lists the frameworks, libraries and tools actually used (verified against each repo's README / dependency manifests)
- **Search & filter** on every catalog page — filter by category, language, and live-preview/source-code availability, with input validation and XSS-safe rendering
- **JSON-driven content** — each division's projects, the technology grid, technical skills, and the credentials section all live in JSON files under `data/`, loaded at runtime (no HTML edits to update them)
- **100% self-hosted assets** — Google Fonts (Sora, DM Serif Display, Raleway), Bootstrap Icons and jQuery are vendored under `vendor/`; **no CDN dependencies** (the only external image API is skillicons.dev for the technology grid)
- **Static Tailwind CSS build** — compiled by the Tailwind CLI (`npm run build:tailwind`), no CDN runtime
- **SCSS architecture (7-1 inspired)** — `abstracts/` (tokens, mixins, em-based breakpoints), `base/`, `components/`, `layout/`, `utilities/`
- **Relative CSS units everywhere** — `em`/`rem` for type and spacing, `vh`/`vw` plus `dvh`/`dvw` for viewport sizing, `clamp()` fluid typography; em-based breakpoints that respect the user's browser font-size setting; **zero `px` values** in the custom CSS layer
- **Accessibility-first** — skip-to-content link on every page, ARIA tabs pattern with full keyboard navigation (Arrow/Home/End) for credentials, `aria-expanded`/`aria-controls` on the mobile menu, `role="status"` live-region toast, alt text on every image, `aria-hidden` on decorative layers, visible `:focus-visible` rings, WCAG-friendly contrast, and `prefers-reduced-motion` support
- **Security-hardened by default** — ships with a strict `Content-Security-Policy` (self-only sources), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` meta tags
- **SEO-ready** — Open Graph & Twitter Card meta tags, canonical URL, JSON-LD structured data, descriptive keywords
- **One shared footer on every page** — `partials/footer.html` is loaded into the homepage and all `pages/*.html` by `assets/js/footer.js`, so it is edited in a single place
- Built with **Tailwind CSS (CLI build)**, **custom SCSS**, **Bootstrap Icons**, and **jQuery**

## 🗂️ Project Structure

```
.
├── index.html                     # Main portfolio page (Hero, About, Tech, Projects, Credentials, Connect)
├── pages/                         # Multi-page project catalog
│   ├── projects.html                # Hub page linking the four project divisions
│   ├── web-projects.html            # Division 1: live web projects (searchable/filterable)
│   ├── cli-projects.html            # Division 2: CLI & sysadmin tools (searchable/filterable)
│   ├── github-projects.html         # Division 3: frameworks, libraries, static sites, tutorials
│   └── portfolio-projects.html      # Division 4: featured portfolio projects (searchable/filterable)
├── data/                          # JSON data consumed by the homepage and catalog pages
│   ├── site/                        # technologies.json, skills.json, credentials.json, about.json, socials.json
│   ├── web/                         # real-world.json, personal.json, templates.json, dummy.json, manifest.json
│   ├── portfolio/                   # portfolio.json, manifest.json (POS projects)
│   ├── cli/                         # networking.json, sysadmin.json, privacy.json, ctf.json, manifest.json
│   └── github/                      # frameworks.json, static-site.json, tutorials.json, manifest.json
├── partials/
│   └── footer.html                # Shared footer, injected on every page by assets/js/footer.js
├── assets/
│   ├── css/
│   │   ├── tailwind.css             # Compiled Tailwind (CLI) — DO NOT edit by hand
│   │   ├── tailwind.src.css         # Tailwind source entry (@tailwind directives)
│   │   └── styles.css               # Compiled from assets/scss/styles.scss
│   ├── scss/                        # SCSS sources (7-1 inspired)
│   │   ├── styles.scss              # Entry — imports the layers below
│   │   ├── abstracts/_tokens.scss   # Design tokens, em breakpoints, mixins (respond-from, fluid-type, focus-ring…)
│   │   ├── base/_base.scss          # html/body, selection, scrollbar, reduced motion, focus-visible
│   │   ├── components/_components.scss  # glass-panel, tech-card, tabs, cards, buttons
│   │   ├── layout/_layout.scss      # navbar, hero, grid pattern, blobs, reveal, catalog layout
│   │   └── utilities/_utilities.scss    # skip-link, sr-only, fluid type helpers, tap targets
│   └── js/
│       ├── main.js                  # Homepage interactivity: nav, reveals, canvas background, dynamic rendering
│       ├── footer.js                # Loads partials/footer.html + socials into <div id="site-footer">
│       ├── project-core.js          # Shared: JSON loading, status model, GitHub language detection
│       ├── project-catalog.js       # Shared search/filter/render logic for all pages/*.html
│       └── icon-map.js              # Bootstrap Icons aliases + legacy fa-* → bi-* translator
├── vendor/                        # Self-hosted third-party assets (no CDN)
│   ├── fonts/                       # Sora, DM Serif Display, Raleway (woff2 + fonts.css)
│   ├── bootstrap-icons/             # Bootstrap Icons 1.11.3 (CSS + woff/woff2)
│   └── jquery/                      # jQuery 3.7.1
├── tailwind.config.js             # Tailwind theme (brand palette, EM breakpoints, safelist)
├── package.json                   # build scripts (build / watch / serve)
├── images/                        # OG/social share images & favicons
├── LICENSE
└── README.md
```

Each `data/<division>/manifest.json` lists that division's category files by filename only; `project-catalog.js` resolves each one relative to the manifest's own location, so the data folder stays portable regardless of how deeply a page is nested.

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Markup | HTML5 (semantic, ARIA-annotated) |
| Styling | Tailwind CSS 3.4 (static CLI build) + custom SCSS (7-1, relative units only) |
| Icons | Bootstrap Icons 1.11.3 (self-hosted) |
| Fonts | Sora, DM Serif Display, Raleway (self-hosted woff2) |
| Interactivity | jQuery 3.7.1 (self-hosted), Canvas API |
| Data | Static JSON, fetched client-side (projects per division, plus technologies & credentials) |
| Hosting | GitHub Pages |

## 🚀 Getting Started

Clone the repo and serve it locally (the catalog pages fetch JSON via `fetch`/`$.getJSON`, which requires `http://` rather than `file://`):

```bash
git clone https://github.com/kavineksith/kavineksith.github.io.git
cd kavineksith.github.io
python3 -m http.server 8000
# then open http://localhost:8000/
```

### Building the styles

Both stylesheets are compiled — never edit `assets/css/*.css` by hand:

```bash
npm install          # pulls sass + tailwindcss devDependencies
npm run build        # compiles tailwind.css + styles.css
npm run watch:scss   # SCSS live-recompile while editing
```

- **Tailwind**: edit `tailwind.config.js` (theme, breakpoints, safelist), classes live in the HTML/JS, entry is `assets/css/tailwind.src.css`
- **SCSS**: edit the partials under `assets/scss/` — tokens & mixins in `abstracts/_tokens.scss`, components in `components/`, etc.

### Adding or editing a project

1. Open the relevant category file under `data/web/`, `data/cli/`, or `data/github/`.
2. Add a project object with `id`, `title`, `category`, `tags`, `lang`, `description`, `source_code`, `live_preview`, `icon` (Bootstrap Icons class like `bi bi-globe2`), `stack` (array of technologies), and optionally `highlights` (array of bullet points). Use `""` for either link if it doesn't apply — the UI hides that button automatically.
3. Update the `count` in the matching `data/<division>/manifest.json` entry.
4. No HTML or JS changes are needed; the corresponding `pages/*.html` page picks it up automatically via its manifest.

> `data/portfolio/` (the POS projects) and the `lucky-bookshop-pos` entry are maintained separately — leave them untouched when refreshing the other divisions.

## 📄 License

[![License: MIT](https://img.shields.io/badge/License-MIT-3B82F6.svg)](LICENSE)

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for the full text. You're free to use, modify, and distribute this code (including as a starting point for your own portfolio), with attribution appreciated but not required.

## 📬 Contact

**Kavin Eksith**
Full-Stack Developer · Cybersecurity & Automation Enthusiast

Feel free to reach out about collaborations, freelance work, or just to talk shop on any of the platforms below.

| Platform | Link |
|---|---|
| 💼 LinkedIn | [linkedin.com/in/kavin-eksith](https://linkedin.com/in/kavin-eksith) |
| 💻 GitHub | [github.com/kavineksith](https://github.com/kavineksith) |
| 🌐 Portfolio | [kavineksith.github.io](https://kavineksith.github.io) |
| ✍️ Medium | [kavineksith.medium.com](https://kavineksith.medium.com) |

---

<p align="center">
  <sub>Built with care by Kavin Eksith — if this project helped you, consider leaving a ⭐</sub>
</p>
