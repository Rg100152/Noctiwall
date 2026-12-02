#!/usr/bin/env bash
# Noctiwall — one-shot local launcher
# Usage: ./start.sh
set -e

cd "$(dirname "$0")"

# 1. Install deps if missing
if ! python3 -c "import flask" 2>/dev/null; then
  echo "📦 Installing Python dependencies..."
  pip3 install --quiet -r backend/requirements.txt
fi

# 2. Build assets if JSON not present
if [ ! -f "wallpapers.json" ]; then
  echo "🛠️  Building thumbnails + metadata..."
  python3 backend/build_assets.py
fi

# 3. Run the Flask app (frontend + API)
echo ""
echo "🌐 Noctiwall running at: http://localhost:8000"
echo "   (Press Ctrl+C to stop)"
python3 backend/app.py
