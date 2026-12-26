<p align="center">
  <a href="https://zvirox.in">
    <img src="assets/images/zvirox-logo.png" alt="Zvirox Logo" width="280" height="104">
  </a>
</p>

<h1 align="center">Zvirox Web (<code>zvirox-tech-dev</code>)</h1>

<p align="center">
  <b>Official Website &amp; Documentation Hub for <a href="https://zvirox.in">zvirox.in</a></b>
  <br>
  <i>Local-First Linux Apps · Android TV · Agent Skills · Climin AI</i>
</p>

<p align="center">
  <a href="https://zvirox.in"><img src="https://img.shields.io/website?url=https%3A%2F%2Fzvirox.in&label=zvirox.in&style=flat-square&labelColor=111213" alt="Site Status"></a>
  <a href="https://zvirox.in/downloads/"><img src="https://img.shields.io/badge/auto--synced-9%20products-00A3D9?style=flat-square&labelColor=111213" alt="Downloads Hub"></a>
  <a href="https://github.com/zvirox"><img src="https://img.shields.io/badge/maintainer-@zvirox-0B3D91?style=flat-square&labelColor=111213" alt="Maintainer"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-10b981?style=flat-square&labelColor=111213" alt="License: MIT"></a>
</p>

> Static Jekyll 4 site powering **[zvirox.in](https://zvirox.in)** across three pillars: the **Zvirox Apps Suite**, **Agent Skills (`hey-hi-hello`)**, and **Climin AI**. Maintained by **Prakashpuri Gauswami** (`@zvirox`).

---

## Live Release Directory

`.github/workflows/update-downloads.yml` runs daily at **06:00 AM IST** (`30 0 * * *` UTC) to update `_data/release_manifest.json` from GitHub Releases with verified SHA-256 checksums for all 9 synced products:

| App | Pillar / Category | Current Release | Pages | License |
| :--- | :--- | :--- | :--- | :--- |
| **Starship Control** (`sc`) | Zvirox Suite / Linux | `v0.1.0-beta.9` (Beta) | [Project](https://zvirox.in/projects/sc/) · [Downloads](https://zvirox.in/downloads/sc/) | Apache-2.0 |
| **Screen Studio Pro** (`ssp`) | Zvirox Suite / Linux | `v0.1.0-beta.12` (Beta) | [Project](https://zvirox.in/projects/ssp/) · [Downloads](https://zvirox.in/downloads/ssp/) | MIT |
| **Easy Edits Pro** (`eep`) | Zvirox Suite / Linux | `v0.1.3-beta.7` (Beta) | [Project](https://zvirox.in/projects/eep/) · [Downloads](https://zvirox.in/downloads/eep/) | AGPL-3.0 |
| **Audio Labs Pro** (`alp`) | Zvirox Suite / Linux | `v0.1.0-beta.12` (Beta) | [Project](https://zvirox.in/projects/alp/) · [Downloads](https://zvirox.in/downloads/alp/) | Apache-2.0 |
| **Agentic Tuneup Pro** (`atp`) | Zvirox Suite / Linux | `v0.1.0-beta.5` (Beta) | [Project](https://zvirox.in/projects/atp/) · [Downloads](https://zvirox.in/downloads/atp/) | AGPL-3.0 |
| **Net Watch Pro** (`nwp`) | Zvirox Suite / Linux | `v0.9.2-beta.8` (Beta) | [Project](https://zvirox.in/projects/nwp/) · [Downloads](https://zvirox.in/downloads/nwp/) | AGPL-3.0 |
| **Your TV Friend** (`ytf`) | Zvirox Suite / Android TV | `v0.0.3` (Stable) | [Project](https://zvirox.in/projects/ytf/) · [Downloads](https://zvirox.in/downloads/ytf/) | MIT |
| **Mothership Vibe** (`msv`) | Climin AI / Linux | `v0.4.0` (Stable) | [Overview](https://zvirox.in/climin-ai/mothership-vibe/) · [Downloads](https://zvirox.in/downloads/msv/) | MIT |
| **hey-hi-hello** (`hhh`) | Agent Skills / npm CLI | `v1.3.0` (Stable) | [Guide](https://zvirox.in/skills/hey-hi-hello/) · [Downloads](https://zvirox.in/downloads/#skills) | MIT |

Additional ecosystem pages:
- **Capture Event Track (`cet`):** Open `.cet.jsonl` telemetry spec (`v0.1-draft`, Apache-2.0 / CC BY 4.0) — [zvirox.in/projects/cet/](https://zvirox.in/projects/cet/)
- **Mothership Code:** Self-hosted VPS coding agent (`v1.0.0`, MIT) — [zvirox.in/climin-ai/mothership-code/](https://zvirox.in/climin-ai/mothership-code/)
- **Climin AI Gateway:** Pre-launch commercial SaaS specification — [zvirox.in/climin-ai/gateway/](https://zvirox.in/climin-ai/gateway/)

---

## Architecture & Stack

- **Generator & Host:** Jekyll 4 on GitHub Pages (`CNAME`: `zvirox.in`, HTTPS enforced)
- **Theme:** Dual-mode palette following OS `prefers-color-scheme` with manual toggle (`zvirox-theme` in `localStorage` only):
  - Light mode: Halftone Cyan (`#FFFFFF` / `#EEF6FF` / `#00A3D9` / `#0B3D91` / `#FF5CAE`)
  - Dark mode: Crimson (`#160709` / `#251012` / `#E8263C` / `#F2D7B6` / `#FBECEE`)
- **Security:** Strict `script-src 'self';` CSP (no inline executable JS; theme init lives in `assets/js/theme-init.js`), vendored local JS (`lenis`, `gsap`, `ScrollTrigger`), SHA-pinned GitHub Actions, repo-scoped download URL validation, and zero third-party analytics/telemetry
- **Plugins:** `jekyll-feed`, `jekyll-sitemap`, `jekyll-seo-tag`, `jekyll-redirect-from`
- **Tests:** Python stdlib `unittest` suite in `tests/` (release manifest logic, security allowlists, atomic writes, and local post image checks)

---

## Repository Structure

```text
zvirox-tech-dev/
├── _config.yml                # Jekyll configuration, plugins & excludes
├── CNAME                      # Custom domain (zvirox.in)
├── LICENSE                    # MIT License (website source & content)
├── robots.txt                 # Crawler directives & /sitemap.xml pointer
├── llms.txt                   # Structured index for AI assistants
├── .github/workflows/
│   └── update-downloads.yml   # Daily 06:00 AM IST manifest sync (SHA-pinned)
├── _data/
│   ├── download_products.json # Product catalog (9 synced products)
│   ├── release_manifest.json  # Auto-generated tags, URLs & SHA-256 digests
│   ├── climin_ai.json         # Climin AI stack, profiles & planned pricing
│   ├── skills.json            # hey-hi-hello metadata
│   └── specs.json             # Capture Event Track metadata
├── _includes/
│   ├── downloads/             # app-download-page.html, project-section.html
│   ├── projects/              # hero-motion-stage.html, project-hero.html
│   └── v2/                    # copy-box.html, section-head.html, share-strip.html
├── _layouts/                  # default.html, post.html, category.html
├── assets/
│   ├── css/style.scss         # Master stylesheet (Light/Dark tokens)
│   ├── fonts/                 # Self-hosted WOFF2 fonts
│   ├── images/                # Brand logos & WebP article heroes
│   ├── js/                    # theme-init.js, halftone.js, v2.js
│   └── vendor/                # Vendored lenis, gsap, ScrollTrigger
├── climin-ai/                 # Hub, Gateway spec, Mothership Code & Vibe pages
├── downloads/                 # Portal index + 8 per-app download pages
├── projects/                  # Suite hub, 7 app pages & CET spec page
├── skills/                    # Skills hub & hey-hi-hello guide
├── guides/, categories/, faq/ # Documentation & archive pages
├── _posts/                    # Published technical articles
├── scripts/
│   └── update_release_manifest.py
└── tests/
    ├── test_update_release_manifest.py
    └── test_local_post_images.py
```

---

## Local Development & Verification

```bash
# Run all unit tests (stdlib Python 3)
python3 -m unittest discover tests -v

# Preview live release manifest without modifying _data/release_manifest.json
python3 scripts/update_release_manifest.py --check

# Build site via Docker (matches Jekyll 4)
docker run --rm \
  -v "$PWD":/srv/jekyll:ro \
  -v /tmp/zvirox_out:/tmp/out \
  jekyll/jekyll:4 \
  jekyll build --destination /tmp/out --disable-disk-cache --strict_front_matter
```

---

## Licensing & Maintainer

- **Website Source & Content:** Copyright © 2026 Prakashpuri Gauswami. Released under the [MIT License](LICENSE).
- **Linked Projects:** Each app keeps its own license (Apache-2.0, MIT, AGPL-3.0, or CC BY 4.0); see [zvirox.in/licensing/](https://zvirox.in/licensing/).
- **Maintainer:** Prakashpuri Gauswami (`@zvirox`) · Patan, Gujarat, India · [info@zvirox.in](mailto:info@zvirox.in) · [github.com/zvirox](https://github.com/zvirox)
