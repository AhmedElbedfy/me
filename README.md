<p align="center">
  <img src="logo.svg" alt="Logo" width="90">
</p>

<h1 align="center">🛡️ Ahmed Khaled: Personal Site & Blog</h1>

<p align="center">
  Portfolio and blog of a network security engineer: experience, skills, CV, and hands-on articles on firewalls and security.<br><br>
  <a href="https://ahmedelbedfy.github.io/me/"><strong>🌐 Visit the live site →</strong></a>
</p>

---

## 📌 What's on the site

| Page | Content | Link |
|---|---|---|
| Home | About me, experience, skills, blog highlights, contact | [Open](https://ahmedelbedfy.github.io/me/) |
| Blog | All articles | [Open](https://ahmedelbedfy.github.io/me/pages/blog.html) |
| Article | The Importance of Regular Security Audits | [Open](https://ahmedelbedfy.github.io/me/pages/article1.html) |
| Article | Troubleshooting FortiGate VoIP Issues (One-Way Audio, No Ringing) | [Open](https://ahmedelbedfy.github.io/me/pages/sip-problem.html) |
| CV | Downloadable PDF | [`CV_Feb_2025.pdf`](CV_Feb_2025.pdf) |

## 🗂️ Structure

```text
me/
├── index.html          # Home page
├── pages/
│   ├── blog.html       # Blog index
│   ├── article1.html   # Security audits article
│   └── sip-problem.html# FortiGate SIP / VoIP troubleshooting article
├── logo.svg            # Logo + favicon (light)
├── logo-dark.svg       # Logo (dark)
└── CV_Feb_2025.pdf
```

## ✍️ Add a blog post

1. Copy an existing article in `pages/` (for example `sip-problem.html`) and rename it.
2. Replace the title, `<h1>` and body content.
3. Add a card linking to it in `pages/blog.html` (and on the home page's blog section if you want it featured).

## 💻 Run locally

```bash
git clone https://github.com/AhmedElbedfy/me.git
cd me
python3 -m http.server 8000
# open http://localhost:8000
```

## 🚀 Deployment

Published with **GitHub Pages** from the `main` branch root.
