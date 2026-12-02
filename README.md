<div align="center">

<img src="frontend/assets/logo.svg" width="88" alt="Noctiwall logo" />

# Noctiwall

### HD mobile wallpapers that hit different.

**1,484+ curated wallpapers · Free · Fast · 100% open source**

[![Live Demo](https://img.shields.io/badge/%F0%9F%8C%90_Live_Demo-Visit_Noctiwall-00f5d4?style=for-the-badge)](https://rg100152.github.io/Noctiwall/)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Frg100152.github.io%2FNoctiwall%2F&style=for-the-badge&label=live%20status&color=00f5d4)](https://rg100152.github.io/Noctiwall/)
[![Stars](https://img.shields.io/github/stars/Rg100152/Noctiwall?style=for-the-badge&color=7b61ff)](https://github.com/Rg100152/Noctiwall/stargazers)
[![Forks](https://img.shields.io/github/forks/Rg100152/Noctiwall?style=for-the-badge&color=00f5d4)](https://github.com/Rg100152/Noctiwall/network/members)

[![MIT License](https://img.shields.io/badge/License-MIT-00f5d4?style=for-the-badge)](LICENSE)
[![Pages](https://img.shields.io/github/actions/workflow/status/Rg100152/Noctiwall/pages.yml?style=for-the-badge&label=deploy)](https://github.com/Rg100152/Noctiwall/actions/workflows/pages.yml)
[![Made with Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](backend/app.py)
[![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-no_framework-f7df1e?style=for-the-badge&logo=javascript&logoColor=black)](frontend/app.js)

<img src="docs/banner.svg" width="100%" alt="Noctiwall banner — HD mobile wallpapers, free and open source" />

</div>

---

## 🌐 Live Website

<div align="center">

### 👉 [https://rg100152.github.io/Noctiwall/](https://rg100152.github.io/Noctiwall/)

**Deployed automatically from `main` via GitHub Pages** — push karte hi site update ho jaati hai.

[![Open Noctiwall](https://img.shields.io/badge/%F0%9F%9A%80_Open_Noctiwall-00f5d4?style=for-the-badge)](https://rg100152.github.io/Noctiwall/)
[![Deploy status](https://img.shields.io/github/actions/workflow/status/Rg100152/Noctiwall/pages.yml?style=for-the-badge&label=deploy)](https://github.com/Rg100152/Noctiwall/actions/workflows/pages.yml)

*Static mode (no server needed) — search, filters, HD preview, download, random, deep links sab live hain.*

</div>

---

## 📸 Screenshots

<div align="center">

| 🖥️ Desktop | 📱 Mobile |
| :---: | :---: |
| <img src="docs/screenshot-desktop.png" width="640" alt="Noctiwall desktop UI" /> | <img src="docs/screenshot-mobile.png" width="260" alt="Noctiwall mobile UI" /> |

</div>

---

## ✨ What is Noctiwall?

**Noctiwall** is a beautifully dark, **glassmorphism** wallpaper gallery for your
phone. Browse a curated collection of **1,484+ HD wallpapers**, preview them
full-screen, and download in one tap — with lightning-fast search, filters and
keyboard navigation.

No sign-up. No ads. No tracking. Just wallpapers.

- 🎨 **Frontend:** HTML5 + CSS3 + Vanilla JavaScript (no frameworks)
- 🐍 **Backend:** Python 3 + Flask REST API
- ⚡ **Works offline:** open `frontend/index.html` directly — all data & assets are bundled
- ☁️ **Deploy anywhere:** GitHub Pages (static) · Render / Railway / Docker (full API)
- 🆓 **MIT licensed** — free to use, fork, remix and self-host

---

## 🚀 Highlights

| | Feature | Description |
|---|---------|-------------|
| 🖼️ | **Premium grid** | Responsive 9:16 cards — 2 cols mobile → 5 cols desktop |
| 🔍 | **Live search** | Instant, debounced search by ID / title / category |
| 🎯 | **Category filters** | Pills generated from real data with live counts |
| 🖥️ | **HD lightbox** | Full-screen preview with download, share, prev / next |
| ⌨️ | **Keyboard nav** | `←` `→` to browse, `Esc` to close |
| 🔗 | **Deep links** | Share any wallpaper with `#wall=<id>` |
| 🎲 | **Random picker** | One tap for a surprise wallpaper |
| ⬇️ | **One-tap download** | Download the full-resolution image from any card |
| ⚡ | **Load more** | Smooth pagination, 30 at a time |
| 🌙 | **Aurora dark theme** | Animated gradients, neon accents, custom scrollbar |
| 📱 | **API + static modes** | Auto-detects the Flask backend or falls back to embedded JSON |
| ♿ | **Reduced motion** | Respects `prefers-reduced-motion` |

---

## ⚡ Quick Start

### Option 1 — Just open it (no server)

```bash
git clone https://github.com/Rg100152/Noctiwall.git
cd Noctiwall
# double-click frontend/index.html  (or:)
xdg-open frontend/index.html      # Linux
open frontend/index.html          # macOS
```

Everything — HTML, CSS, JS, data, thumbnails and HD images — lives inside
`frontend/`, so the gallery works straight from the filesystem.

### Option 2 — Run the full stack (Flask API + frontend)

```bash
git clone https://github.com/Rg100152/Noctiwall.git
cd Noctiwall
pip install -r backend/requirements.txt
python backend/app.py
```

Open **<http://localhost:8000>** 🎉

Or use the one-shot launcher:

```bash
./start.sh
```

### Option 3 — Docker

```bash
docker build -t noctiwall .
docker run -p 8000:8000 noctiwall
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check + wallpaper count |
| `GET` | `/api/wallpapers?page=0&limit=30&category=All&q=` | Paginated, filterable list |
| `GET` | `/api/wallpapers/<id>` | Single wallpaper by ID |
| `GET` | `/api/random` | Random wallpaper |
| `GET` | `/api/categories` | Category → count map |
| `GET` | `/api/stats` | Total count |
| `GET` | `/thumbs/<file>` | WebP thumbnail |
| `GET` | `/wallpapers/<file>` | Full HD image |

<details>
<summary><b>Example response</b> — <code>/api/wallpapers?page=0&limit=1</code></summary>

```json
{
  "wallpapers": [
    {
      "id": "1",
      "title": "Wallpaper 1",
      "category": "All",
      "thumb_path": "thumbs/1.webp",
      "full_path": "wallpapers/1.jpg",
      "thumb_url": "/thumbs/1.webp",
      "full_url": "/wallpapers/1.jpg",
      "width": 1080,
      "height": 1439
    }
  ],
  "page": 0,
  "limit": 1,
  "total": 1484,
  "has_more": true
}
```

</details>

---

## 📁 Project Structure

```text
noctiwall/
├── frontend/                  # 🎨 FRONTEND — 100% self-contained
│   ├── index.html             # Gallery UI  ← open this file directly!
│   ├── style.css              # Aurora glassmorphism theme
│   ├── app.js                 # Search, filters, modal, downloads, deep links
│   ├── wallpapers-data.js     # Embedded metadata (works without a server)
│   ├── wallpapers.json        # JSON copy for static fetch
│   ├── assets/logo.svg        # Noctiwall logo + favicon
│   ├── thumbs/                # 1,484 WebP thumbnails (sharded for GitHub UI)
│   │   ├── 1-500/
│   │   ├── 501-1000/
│   │   └── 1001-1485/
│   └── wallpapers/            # 1,484 optimized HD images (sharded)
│       ├── 1-500/
│       ├── 501-1000/
│       └── 1001-1485/
│
├── backend/                   # 🐍 BACKEND — Flask
│   ├── app.py                 # REST API + serves the frontend/images
│   ├── build_assets.py        # Thumbnail / HD / metadata builder
│   ├── requirements.txt       # Python dependencies
│   └── runtime.txt            # Python version pin
│
├── docs/                      # README banner + screenshots
├── wallpapers.json            # Metadata (root copy)
├── Procfile                   # Process start command
├── render.yaml                # Render deploy blueprint
├── Dockerfile                 # Container build
├── start.sh                   # Local one-shot launcher
├── LICENSE                    # MIT © RAJ GAUTAM
├── CONTRIBUTING.md            # Contribution guide
└── .github/workflows/
    ├── ci.yml                 # CI: import + API smoke test
    └── pages.yml              # Deploy static site to GitHub Pages
```

> **No server needed for the frontend.** All assets and data sit next to
> `index.html`. The Python API is only needed for server-side pagination,
> search, `/api/*` endpoints, or a hosted deployment.

---

## ☁️ Deployment

### ✅ Current live deployment

| Type | URL | Status |
|------|-----|--------|
| **Static site (GitHub Pages)** | **<https://rg100152.github.io/Noctiwall/>** | ✅ Live |
| **Source code** | <https://github.com/Rg100152/Noctiwall> | ✅ Public |

### Full Python API — one click on Render

GitHub Pages par Python nahi chalta, isliye site **static mode** mein hai. Full
Flask API + server-side pagination ke liye Render par one-click deploy karo:

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Rg100152/Noctiwall)

### GitHub Pages — live demo (static, free)

The included workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml)
publishes `frontend/` on every push to `main`.

1. Go to **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Push to `main` (or run the workflow manually)
3. Your site goes live at:

   **<https://rg100152.github.io/Noctiwall/>**

> Pages cannot run Python, so the site runs in **static mode** (embedded data +
> local assets). Every frontend feature still works.

### Render — full API (free tier)

1. Open <https://render.com> → **New → Blueprint**
2. Connect the `Rg100152/Noctiwall` repo — `render.yaml` is auto-detected
3. Deploy 🚀

```text
Build:  pip install -r backend/requirements.txt
Start:  gunicorn --chdir backend app:app --bind 0.0.0.0:$PORT --workers 2 --timeout 120
```

To make the static site talk to a remote API, set the API base URL in
`frontend/index.html` **before** `app.js` loads:

```html
<script>window.NOCTIWALL_API = "https://noctiwall.onrender.com";</script>
```

### Other hosts

- **Railway** — deploy from GitHub, uses `Procfile`
- **Docker** — `docker build -t noctiwall . && docker run -p 8000:8000 noctiwall`

---

## 🛠️ Build Assets (optional)

Re-generate thumbnails, optimized HD images and metadata from a source folder:

```bash
python backend/build_assets.py
```

The builder uses 4 parallel workers, strips EXIF, resizes HD images to a mobile
resolution and writes WebP thumbnails plus `wallpapers.json` and
`frontend/wallpapers-data.js`.

---

## 🧪 Tests

The CI workflow imports the Flask app and runs API smoke tests on every push:

```bash
pip install -r backend/requirements.txt
cd backend
python -c "import app; print('import OK')"
python - <<'PY'
import app
c = app.app.test_client()
print(c.get('/api/health').get_json())
print(c.get('/api/wallpapers?page=0&limit=3').get_json()['total'])
PY
```

---

## 🤝 Contributing

Contributions are welcome! Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

1. 🍴 Fork the repo
2. 🌱 Create a branch: `git checkout -b feature/amazing-idea`
3. ✅ Commit: `git commit -m "feat: add amazing idea"`
4. 🚀 Push and open a Pull Request

Ideas: auto-categorization, light theme, favorites/collections, PWA offline
support, image CDN, performance improvements.

---

## 👤 Author & Credit

<div align="center">

<img src="https://avatars.githubusercontent.com/u/210677898?v=4" width="96" style="border-radius:50%" alt="RAJ GAUTAM" />

### RAJ GAUTAM

**Student · Pentesting enthusiast · Linux explorer**

[![GitHub](https://img.shields.io/badge/GitHub-Rg100152-181717?style=for-the-badge&logo=github)](https://github.com/Rg100152)
[![Profile Views](https://komarev.com/ghpvc/?username=Rg100152&style=for-the-badge&color=00f5d4)](https://github.com/Rg100152)

*Veer Bahadur Singh Purvanchal University, Jaunpur, U.P.*

**Noctiwall is designed, built and maintained by RAJ GAUTAM.**

</div>

---

## 📄 License

[MIT](LICENSE) © 2026 **RAJ GAUTAM** — free to use, fork, modify and self-host.
Please keep the copyright notice and credit intact.

---

<div align="center">

### ⭐ Enjoying Noctiwall?

**Star the repo** — it genuinely helps and keeps the project alive!

[![Star on GitHub](https://img.shields.io/badge/%E2%AD%90_Star_Noctiwall-181717?style=for-the-badge&logo=github)](https://github.com/Rg100152/Noctiwall/stargazers)

Made with ❤ by [RAJ GAUTAM](https://github.com/Rg100152)

</div>
