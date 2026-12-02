# Contributing to Noctiwall

Thanks for your interest in improving Noctiwall! 🎉

## How to contribute

1. **Fork** the repository on GitHub.
2. **Clone** your fork:
   ```bash
   git clone https://github.com/<your-username>/Noctiwall.git
   cd Noctiwall
   ```
3. **Create a branch**:
   ```bash
   git checkout -b feature/my-awesome-change
   ```
4. **Make your changes**, then test locally:
   ```bash
   pip install -r backend/requirements.txt
   python backend/app.py
   # open http://localhost:8000
   ```
5. **Commit** with a clear message:
   ```bash
   git commit -m "feat: add dark/light theme toggle"
   ```
6. **Push** and open a **Pull Request**.

## Project layout

| Path | Purpose |
|------|---------|
| `frontend/` | HTML, CSS, JS (self-contained; open `index.html` directly) |
| `backend/` | Python Flask API + asset builder |
| `frontend/thumbs/` | WebP thumbnails |
| `frontend/wallpapers/` | Optimized HD images |

## Ideas welcome

- Auto-categorization of wallpapers (Nature, Anime, Dark…)
- Light/dark theme toggle
- Favorites / collections
- Performance improvements

## Code style

- Keep it vanilla — no frameworks in the frontend.
- Match the existing dark cyberpunk / glassmorphism theme.
- One feature per pull request.

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).

---

Maintained by **RAJ GAUTAM** — [@Rg100152](https://github.com/Rg100152)
