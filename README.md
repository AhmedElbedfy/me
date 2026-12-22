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
| Blog | All posts | [Open](https://ahmedelbedfy.github.io/me/pages/blog.html) |
| Article | VoIP over a FortiGate VPN: Two Problems I Had and How We Fixed Them | [Open](https://ahmedelbedfy.github.io/me/pages/sip-problem.html) |
| CV | Downloadable PDF (Dec 2026) | [`Ahmed_Khaled_Network_Security_Engineer_CV.pdf`](Ahmed_Khaled_Network_Security_Engineer_CV.pdf) |

## Features

- **Plain HTML, CSS and JavaScript.** No framework and no build step; GitHub Pages serves the files as they are.
- **Follows the device theme** (light or dark) until a visitor picks one with the toggle, then remembers that choice.
- **Responsive** layout with a mobile menu, built for phones first.
- **Readable articles** with styled code blocks and a one-click Copy button on every CLI snippet.
- **The original animated shield logo** in the header, as on the first version of the site.
- **Typing terminal** in the hero and **fade-in on scroll** for sections and cards (both switched off when the visitor's device asks for reduced motion).
- **Share preview image** (`assets/img/og-image.png`, 1200x630) so links on LinkedIn, WhatsApp and X show a card.
- **Interactive terminal** on the home page: visitors can type commands (`help`, `whoami`, `skills`, `certs`, `ping`, `contact`, `cd projects` and more) or tap the quick buttons on a phone.
- **Hover touches**: a spotlight that follows the pointer on cards and in the hero, lifting cards, chips and timeline dots that light up, section labels that "decode" like a terminal, a scroll progress line, and a Copy button on the email address. Hover effects only run with a mouse or trackpad, keyboard focus gets the same highlight, and movement switches off with reduced motion.
- **Fast**: no third-party requests. The three fonts are self-hosted and cut down to the characters the site uses (about 32 KB in total, see `assets/fonts/README.md`).
- **SEO**: title, description, canonical URL, Open Graph and X cards, structured data (Person, ProfilePage, Blog, BlogPosting, breadcrumbs) and `sitemap.xml`.
- **Custom 404 page** in the site's style.
- **Accessible**: skip link, keyboard focus styles, reduced-motion support and print styles.

## Structure

```text
me/
├── index.html              # Home page
├── pages/
│   ├── blog.html           # Blog index
│   └── sip-problem.html    # FortiGate VoIP over IPsec troubleshooting article
├── assets/
│   ├── css/style.css       # All styles (theme colours live in :root)
│   ├── js/main.js          # Theme, menu, terminal, hover spotlight, copy buttons
│   ├── fonts/              # Self-hosted subset fonts (Inter, JetBrains Mono, Poppins)
│   └── img/favicon.svg     # Site icon (the original teal shield)
├── 404.html                # "Dropped by the firewall" page for broken links
├── sitemap.xml             # Page list for search engines
├── logo.svg                # Same icon, kept at the root for the README
└── Ahmed_Khaled_Network_Security_Engineer_CV.pdf   # CV linked from "Download CV"
```

## Add a blog post

1. Copy `pages/sip-problem.html` and give it a new name, for example `pages/my-post.html`.
2. Change the `<title>`, the meta description, the `<h1>`, the date line and the content inside `<article class="prose">`.
3. Add a card for it in `pages/blog.html`, and on the home page under **Security notes** if you want it featured.
4. Add its address to `sitemap.xml`, and update the `BlogPosting` structured data in the new page's `<head>`.

Code blocks are plain `<pre><code>…</code></pre>`; the Copy button is added automatically.

## Visitor stats

Page views and visits are counted with **Cloudflare Web Analytics**, added as one script tag at the end of every page.

- **Privacy:** no cookies and nothing stored in the visitor's browser. Cloudflare drops the visitor's IP address at its edge and does not track people across sites.
- **Bots:** crawlers that don't run JavaScript never send a beacon. In the dashboard, the **Exclude Bots** filter hides the rest that Cloudflare recognises. A bot that runs a real browser and hides what it is can still be counted as a visitor.
- **Outbound calls:** the page loads `https://static.cloudflareinsights.com/beacon.min.js` and sends one beacon to `cloudflareinsights.com`. If a Content-Security-Policy is added later, allow `script-src static.cloudflareinsights.com` and `connect-src cloudflareinsights.com`.
- **Where to look:** Cloudflare dashboard → Analytics & Logs → Web Analytics → `ahmedelbedfy.github.io`. Filter by **Path** starting with `/me/` to see only this site.
- **Change or remove:** the token is the `data-cf-beacon` value in each page. Delete the script tag from every page to stop counting.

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
