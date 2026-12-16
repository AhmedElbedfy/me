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
| Article | Troubleshooting FortiGate VoIP Issues (One-Way Audio, No Ringing) | [Open](https://ahmedelbedfy.github.io/me/pages/sip-problem.html) |
| Article | The Importance of Regular Security Audits | [Open](https://ahmedelbedfy.github.io/me/pages/article1.html) |
| CV | Downloadable PDF (Sep 2026) | [`Ahmed_Khaled_Network_Security_Engineer_CV.pdf`](Ahmed_Khaled_Network_Security_Engineer_CV.pdf) |

## Features

- **Plain HTML, CSS and JavaScript.** No framework and no build step; GitHub Pages serves the files as they are.
- **Follows the device theme** (light or dark) until a visitor picks one with the toggle, then remembers that choice.
- **Responsive** layout with a mobile menu, built for phones first.
- **Readable articles** with styled code blocks and a one-click Copy button on every CLI snippet.
- **The original animated shield logo** in the header, as on the first version of the site.
- **Typing terminal** in the hero and **fade-in on scroll** for sections and cards (both switched off when the visitor's device asks for reduced motion).
- **Share preview image** (`assets/img/og-image.png`, 1200x630) so links on LinkedIn, WhatsApp and X show a card.
- **Accessible**: skip link, keyboard focus styles, reduced-motion support and print styles.

## Structure

```text
me/
├── index.html              # Home page
├── pages/
│   ├── blog.html           # Blog index
│   ├── sip-problem.html    # FortiGate SIP / VoIP troubleshooting article
│   └── article1.html       # Security audits article
├── assets/
│   ├── css/style.css       # All styles (theme colours live in :root)
│   ├── js/main.js          # Theme toggle, menu, copy buttons, back-to-top
│   └── img/favicon.svg     # Site icon (the original teal shield)
├── logo.svg                # Same icon, kept at the root for the README
└── Ahmed_Khaled_Network_Security_Engineer_CV.pdf   # CV linked from "Download CV"
```

## Add a blog post

1. Copy `pages/sip-problem.html` and give it a new name, for example `pages/my-post.html`.
2. Change the `<title>`, the meta description, the `<h1>`, the date line and the content inside `<article class="prose">`.
3. Add a card for it in `pages/blog.html`, and on the home page under **Security notes** if you want it featured.

Code blocks are plain `<pre><code>…</code></pre>`; the Copy button is added automatically.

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
