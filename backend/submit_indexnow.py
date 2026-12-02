"""Submit Noctiwall URLs to IndexNow (Bing, Yandex, etc.).

Run after deploying:
    python backend/submit_indexnow.py
"""
import json
import urllib.request

BASE = "https://rg100152.github.io/Noctiwall"
KEY = "d370c5562b598eb1c00892f79b86b351"
KEY_LOCATION = f"{BASE}/{KEY}.txt"

# Pages to notify about
urls = [f"{BASE}/"]

# Optionally include a sample of deep-link pages if they ever exist
# (currently the gallery is a single page, so just the root).

payload = {
    "host": "rg100152.github.io",
    "key": KEY,
    "keyLocation": KEY_LOCATION,
    "urlList": urls,
}

data = json.dumps(payload).encode("utf-8")
req = urllib.request.Request(
    "https://api.indexnow.org/indexnow",
    data=data,
    headers={"Content-Type": "application/json; charset=utf-8"},
    method="POST",
)
try:
    with urllib.request.urlopen(req, timeout=30) as resp:
        print("IndexNow status:", resp.status, resp.read().decode("utf-8", "replace"))
except Exception as e:
    print("IndexNow submission failed:", e)