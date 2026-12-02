"""
Noctiwall — Python API + Web server
===================================
Serves the frontend (HTML/CSS/JS) and a JSON REST API for the wallpaper gallery.

Endpoints
---------
GET  /                      -> frontend (index.html)
GET  /api/health            -> { status, count }
GET  /api/wallpapers        -> paginated list  (?page=&limit=&category=&q=)
GET  /api/wallpapers/<id>   -> single wallpaper
GET  /api/random            -> random wallpaper
GET  /api/categories        -> category counts
GET  /api/stats             -> overall stats
GET  /thumbs/<path>         -> thumbnail images (sharded subfolders)
GET  /wallpapers/<path>     -> full HD images (sharded subfolders)
"""
import json
import os
import random
from pathlib import Path

from flask import Flask, abort, jsonify, request, send_from_directory

BASE = Path(__file__).resolve().parent.parent  # project root (noctiwall/)
FRONTEND_DIR = BASE / "frontend"
THUMB_DIR = FRONTEND_DIR / "thumbs"
WALL_DIR = FRONTEND_DIR / "wallpapers"

# Data file: prefer backend/data/wallpapers.json, fall back to root wallpapers.json
DATA_CANDIDATES = [BASE / "backend" / "data" / "wallpapers.json", BASE / "wallpapers.json"]

app = Flask(__name__, static_folder=str(FRONTEND_DIR), static_url_path="")

_wallpapers_cache = None


def load_wallpapers():
    """Load and cache wallpaper metadata from JSON."""
    global _wallpapers_cache
    if _wallpapers_cache is not None:
        return _wallpapers_cache

    for path in DATA_CANDIDATES:
        if path.exists():
            with open(path, encoding="utf-8") as f:
                data = json.load(f)
            _wallpapers_cache = data
            return _wallpapers_cache

    _wallpapers_cache = []
    return _wallpapers_cache


def serialize(item):
    """Add API-friendly absolute URL fields."""
    return {
        **item,
        "thumb_url": "/" + item["thumb_path"].lstrip("/"),
        "full_url": "/" + item["full_path"].lstrip("/"),
    }


# ----------------------------- Frontend -----------------------------
@app.route("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")


# ------------------------------- API --------------------------------
@app.route("/health")
@app.route("/healthz")
@app.route("/api/health")
def health():
    return jsonify(status="ok", count=len(load_wallpapers()))


@app.route("/api/wallpapers")
def api_wallpapers():
    items = load_wallpapers()

    q = request.args.get("q", "").strip().lower()
    category = request.args.get("category", "All").strip()

    try:
        page = max(0, int(request.args.get("page", 0)))
        limit = min(100, max(1, int(request.args.get("limit", 30))))
    except ValueError:
        abort(400, description="page and limit must be integers")

    if category and category != "All":
        items = [i for i in items if i.get("category") == category]

    if q:
        items = [
            i
            for i in items
            if q in i.get("id", "").lower()
            or q in i.get("title", "").lower()
            or q in i.get("category", "").lower()
        ]

    total = len(items)
    start = page * limit
    end = start + limit
    page_items = [serialize(i) for i in items[start:end]]

    return jsonify(
        wallpapers=page_items,
        page=page,
        limit=limit,
        total=total,
        has_more=end < total,
    )


@app.route("/api/wallpapers/<string:wid>")
def api_wallpaper(wid):
    for item in load_wallpapers():
        if item["id"] == wid:
            return jsonify(serialize(item))
    abort(404, description="Wallpaper not found")


@app.route("/api/random")
def api_random():
    items = load_wallpapers()
    if not items:
        abort(404, description="No wallpapers available")
    return jsonify(serialize(random.choice(items)))


@app.route("/api/categories")
def api_categories():
    counts = {}
    for item in load_wallpapers():
        c = item.get("category", "All")
        counts[c] = counts.get(c, 0) + 1
    return jsonify(categories=counts)


@app.route("/api/stats")
def api_stats():
    items = load_wallpapers()
    return jsonify(total=len(items))


# Serve the raw JSON too (used by the frontend's static fallback)
@app.route("/wallpapers.json")
def serve_json():
    for path in DATA_CANDIDATES:
        if path.exists():
            return send_from_directory(path.parent, path.name)
    abort(404)


# --------------------------- Static media ---------------------------
@app.route("/thumbs/<path:filename>")
def serve_thumb(filename):
    return send_from_directory(THUMB_DIR, filename)


@app.route("/wallpapers/<path:filename>")
def serve_wallpaper(filename):
    return send_from_directory(WALL_DIR, filename)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    app.run(host="0.0.0.0", port=port, debug=True)
