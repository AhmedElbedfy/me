<p align="center">
  <img src="assets/img/favicon.svg" alt="Site icon" width="88">
</p>

<h1 align="center">Ahmed Khaled Elbedfy · Personal Site</h1>

<p align="center">
  Network Security Engineer and FortiGate specialist in Egypt. Experience, skills, projects, CV and hands-on security notes.<br><br>
  <a href="https://ahmedelbedfy.github.io/me/"><strong>Visit the live site →</strong></a>
</p>

---

## What's on the site

| Page | What it shows | Link |
|---|---|---|
| Home | About, experience, core competencies, projects, blog highlights, certifications, contact | [Open](https://ahmedelbedfy.github.io/me/) |
| Apps | Fanar, Najm and Dabbasa: pictures, downloads, guides, stars, news and feedback | [Open](https://ahmedelbedfy.github.io/me/pages/apps.html) |
| Blog | All posts | [Open](https://ahmedelbedfy.github.io/me/pages/blog.html) |
| Article | Switch Management Is Not Only CLI: Which Platform Suits a Small Business? | [English](https://ahmedelbedfy.github.io/me/pages/switch-management.html) · [Arabic](https://ahmedelbedfy.github.io/me/pages/switch-management-ar.html) |
| Article | VoIP over a FortiGate VPN: No Audio, Then One-Way Audio, and How We Fixed Both | [Open](https://ahmedelbedfy.github.io/me/pages/sip-problem.html) |
| CV | Downloadable PDF (Dec 2026) | [`Ahmed_Khaled_Network_Security_Engineer_CV.pdf`](Ahmed_Khaled_Network_Security_Engineer_CV.pdf) |

## Features

- **Plain HTML, CSS and JavaScript.** No framework and no build step; GitHub Pages serves the files as they are.
- **Follows the device theme** (light or dark) until a visitor picks one with the toggle, then remembers that choice.
- **Responsive** layout with a mobile menu, built for phones first.
- **Readable articles** with styled code blocks and a one-click Copy button on every CLI snippet.
- **The shield logo** in the header floats gently. Point at the name and the A lifts the shield, holds it while a red dot bounces off, and puts it back when you leave. It stays still for visitors who turn animations off.
- **Soft fade between pages** (the browser's own view transitions, in CSS). Browsers without it open pages as usual.
- **Typing terminal** in the hero and **fade-in on scroll** for sections and cards (both switched off when the visitor's device asks for reduced motion).
- **Share preview image** (`assets/img/og-image.png`, 1200x630) so links on LinkedIn, WhatsApp and X show a card.
- **Interactive terminal** on the home page: visitors can type commands (`help`, `whoami`, `skills`, `certs`, `ping`, `contact`, `cd projects` and more) or tap the quick buttons on a phone.
- **Hover touches**: a spotlight that follows the pointer on cards and in the hero, lifting cards, chips and timeline dots that light up, section labels that "decode" like a terminal, a scroll progress line, and a Copy button on the email address. Hover effects only run with a mouse or trackpad, keyboard focus gets the same highlight, and movement switches off with reduced motion.
- **Fast**: no third-party requests apart from the two visitor counters, GoatCounter and Athar. The three fonts are self-hosted and cut down to the characters the site uses (about 32 KB in total, see `assets/fonts/README.md`).
- **SEO**: title, description, canonical URL, Open Graph and X cards, structured data (Person, ProfilePage, Blog, BlogPosting, Article for each case study, breadcrumbs) and `sitemap.xml`.
- **Home-screen icons**: `site.webmanifest` plus PNG icons (`assets/img/apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) drawn from the shield favicon.
- **Security**: a strict Content-Security-Policy and referrer policy on every page (see **Security** below).
- **Custom 404 page** in the site's style.
- **Accessible**: skip link, keyboard focus styles, muted text that meets the 4.5:1 contrast minimum in both themes, link names screen readers can tell apart, and reduced-motion support.
- **Print**: printing or "Save as PDF" gives a black-on-white page without the header, buttons or terminal prompt, with the address of each outside link written after it.

## Structure

```text
me/
├── index.html              # Home page
├── pages/
│   ├── apps.html           # Apps: Fanar, Najm and Dabbasa
│   ├── blog.html           # Blog index
│   ├── switch-management.html, switch-management-ar.html   # Switch management comparison, English and Arabic
│   └── sip-problem.html    # FortiGate VoIP over IPsec troubleshooting article
├── assets/
│   ├── css/style.css       # All styles (theme colours live in :root)
│   ├── css/case-studies.css # Case study cards and write-ups
│   ├── css/cut-line.css, js/cut-line.js   # "Cut the line", the interactive diagram on the VPN failover case study
│   ├── css/apps.css        # Apps page and the app cards on the home page
│   ├── css/article.css     # Figures, tables and callouts for the VoIP article
│   ├── js/main.js          # Theme, menu, terminal, hover spotlight, copy buttons
│   ├── fonts/              # Self-hosted subset fonts (Inter, JetBrains Mono, Poppins)
│   └── img/                # favicon.svg (teal shield), home-screen PNG icons, og-image.png share card, apps/ (app icons, screenshots and share card)
├── 404.html                # "Dropped by the firewall" page for broken links
├── sitemap.xml             # Page list for search engines
├── google3079a167fb381fac.html # Google Search Console check file; keep it, or the site loses its verification
├── site.webmanifest        # Name, colours and icons for "Add to home screen"
├── SECURITY.md             # How to report a security problem
├── logo.svg                # Same icon, kept at the root for the README
└── Ahmed_Khaled_Network_Security_Engineer_CV.pdf   # CV linked from "Download CV"
```

## Add a blog post

1. Copy `pages/sip-problem.html` and give it a new name, for example `pages/my-post.html`.
2. Change the `<title>`, the meta description, the `<h1>`, the date line and the content inside `<article class="prose">`.
3. Add a card for it in `pages/blog.html`, and on the home page under **Security notes** if you want it featured.
4. Add its address to `sitemap.xml`, and update the `BlogPosting` structured data in the new page's `<head>`.

Code blocks are plain `<pre><code>…</code></pre>`; the Copy button is added automatically.

## Add or update an app

Everything is in `pages/apps.html`. The download buttons open each app's Releases page, and Najm's main button opens the Microsoft Store, so they never go out of date.

**A new version of an app:**

1. Change the version and date in its **Version** line, and `softwareVersion`, `dateModified` and `releaseNotes` in the structured data in the `<head>`.
2. Add an entry at the top of **What's new** and take the oldest one off when there are more than five or six.
3. If the app looks different, replace its pictures in `assets/img/apps/` under the same names: `NAME-light.webp` and `NAME-dark.webp` (about 1900 px wide), the same with `-1000` (1000 px wide), and `-phone` (a close crop).
4. Update the date of the page in `sitemap.xml`.

**A new app:**

1. Copy one `<section class="app …">`, change its `id`, class, text, links and pictures.
2. Add its colours to `assets/css/apps.css`, next to `.app-fanar`, `.app-dabbasa` and `.app-najm`.
3. Add its icon to the dock at the top of the page, to **Send feedback**, and as a card under **Apps** on the home page.
4. Point its **Star it on GitHub** button at its repository.
5. Add it to the structured data, `llms.txt` and the share picture (`assets/img/apps/og-apps.png`, 1200x630).

## Visitor stats

Page views and visits are counted by two counters, each added as one script tag at the end of every page:

- **GoatCounter**, the hosted service.
- **Athar**, Ahmed's own cookie-less analytics app, running on Cloudflare Workers at <https://athar.elbedfy.workers.dev>.

Both run side by side and count independently, so their numbers can differ a little.

### GoatCounter


- **Dashboard:** <https://ahmedelbedfy.goatcounter.com> (sign in to see it).
- **Privacy:** no cookies and no unique IDs are stored in the visitor's browser.
- **Bots:** GoatCounter ignores bots and crawlers that say they are bots. A bot that disguises itself as a normal browser can still be counted as a visitor.
- **Outbound calls:** the page loads `https://gc.zgo.at/count.js` and sends one count to `https://ahmedelbedfy.goatcounter.com/count`. The Content-Security-Policy allows exactly these two (`script-src https://gc.zgo.at`, `connect-src` and `img-src https://ahmedelbedfy.goatcounter.com`).
- **Visits from localhost** (`python3 -m http.server`) are not counted.
- **Change or remove:** the site code is in the `data-goatcounter` value on each page. Delete the script tag from every page to stop counting.

### Athar

- **Dashboard:** <https://athar.elbedfy.workers.dev> (sign in to see it).
- **Privacy:** no cookies, no unique IDs and no fingerprinting. The script only reads one local setting, `athar-ignore`, which you can set in your own browser to stop counting your own visits.
- **Outbound calls:** the page loads `https://athar.elbedfy.workers.dev/a.js` and sends one count to `https://athar.elbedfy.workers.dev/count`. The Content-Security-Policy allows exactly this origin (`script-src` and `connect-src https://athar.elbedfy.workers.dev`).
- **Visits from localhost** are not counted.
- **Where the visits go:** the tag carries the account key in `data-account`, the same tag as on Ahmed's other sites. Athar files every page on `ahmedelbedfy.github.io` under the same Athar site, split by path.
- **Change or remove:** the account key is in the `data-account` value on each page. Delete the Athar script tag from every page to stop counting, and take its address out of the policy on every page.

## Security

GitHub Pages can't send custom HTTP headers, so the protections that can live in the page are set with `<meta>` tags in each page's `<head>`:

```text
Content-Security-Policy: default-src 'none'; script-src 'self' 'sha256-ce5GL2KUFDx95lmtJQeoCjNP7xdCFlUKD2k94VHCb4g=' https://gc.zgo.at https://athar.elbedfy.workers.dev;
  connect-src 'self' https://ahmedelbedfy.goatcounter.com https://athar.elbedfy.workers.dev; img-src 'self' data: https://ahmedelbedfy.goatcounter.com;
  style-src 'self'; font-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none';
  form-action 'none'; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
```

- **Only files from this site** can run as script or style, plus the two visitor counters (GoatCounter and Athar). No inline `style="…"` attributes or `<style>` blocks: put styles in a CSS file.
- **The one inline script** (the theme line in each `<head>`, which picks light or dark before the page draws) is allowed by its SHA-256 hash. If you change that line, the browser will block it until you update the hash in the policy on every page. Get the new hash with:

  ```bash
  printf '%s' 'PASTE THE SCRIPT TEXT HERE' | openssl dgst -sha256 -binary | openssl base64
  ```
- **Structured data** (`application/ld+json`) is data, not script, so the policy doesn't need to allow it.
- **Not possible on GitHub Pages:** `frame-ancestors`/`X-Frame-Options` (clickjacking), HSTS, `X-Content-Type-Options` and cache lifetimes need real response headers. GitHub Pages already serves the site only over HTTPS. Moving to a host that can set headers (for example Cloudflare Pages or Netlify) would close these gaps.
- **`connect-src 'self'`** lets a page read files from this same site, such as `llms.txt`. Lighthouse's AI agent checks read `llms.txt` and `/.well-known/ard.json` from inside the page, and without `'self'` the policy blocked them. Outside sites stay blocked.
- **llms.txt:** a short Markdown guide to the site for AI tools, at `/me/llms.txt`. Lighthouse looks for it at the root of `ahmedelbedfy.github.io`, which isn't this repo, so its check shows as not applicable rather than passed. Keep it in step with the pages when you add one.
- **robots.txt:** search engines only read it from the root of `ahmedelbedfy.github.io`, which isn't this repo. Without one, everything may be crawled, which is what this site wants. Submit `sitemap.xml` in Google Search Console instead.

Found a security problem? See [SECURITY.md](SECURITY.md).

## Update the CV

Replace `Ahmed_Khaled_Network_Security_Engineer_CV.pdf` with the new PDF under the same name, and every "Download CV" link keeps working.

## Change the colours

Edit the variables at the top of `assets/css/style.css`. `--accent` and `--accent-2` drive the gradient, buttons and links; the `[data-theme="light"]` block holds the light theme.

## Run locally

```bash
git clone https://github.com/AhmedElbedfy/me.git
cd me
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

Published with **GitHub Pages** from the root of the `main` branch at <https://ahmedelbedfy.github.io/me/>. Every push to `main` updates the live site within a minute or two.
