/* =========================================
   Noctiwall — Frontend Logic
   Works in 2 modes:
   - "api"    : talks to the Python Flask backend (same origin by default)
   - "static" : uses embedded window.WALLPAPERS_DATA / wallpapers.json
                (for GitHub Pages, file://, or any static preview)
   ========================================= */

// Set window.NOCTIWALL_API to a full URL to point at a remote API.
const API_BASE = window.NOCTIWALL_API || "";

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("search");
const randomBtn = document.getElementById("random-btn");
const loadMoreBtn = document.getElementById("load-more");
const totalCountEl = document.getElementById("total-count");
const statusEl = document.getElementById("status");

// Modal
const modal = document.getElementById("modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const closeModalBtn = document.getElementById("close-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const downloadBtn = document.getElementById("download-btn");
const shareBtn = document.getElementById("share-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// State
let loaded = [];
let page = 0;
const LIMIT = 30;
let total = 0;
let activeCategory = "All";
let searchQuery = "";
let currentModalIndex = 0;
let mode = "static";
let staticData = null;

// Helpers
const isHttp = location.protocol === "http:" || location.protocol === "https:";

function apiAsset(path) {
  // path comes from the API like "/thumbs/1.webp"
  return API_BASE + path;
}
function staticAsset(path) {
  // path like "thumbs/1.webp" — relative to the page
  return path;
}

function setStatus(text, danger = false) {
  if (!statusEl) return;
  statusEl.textContent = text;
  statusEl.style.color = danger ? "#ff4d4d" : "#94a3b8";
}

// ---------------- Data loading ----------------

async function loadStaticData() {
  // 1) Embedded data (works even on file:// with no server)
  if (Array.isArray(window.WALLPAPERS_DATA)) return window.WALLPAPERS_DATA;

  // 2) Try fetching JSON from a few locations
  const candidates = [
    "wallpapers.json",
    "./wallpapers.json",
    "../wallpapers.json",
    "/wallpapers.json",
  ];
  for (const url of candidates) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) return await res.json();
    } catch (_) {
      /* keep trying */
    }
  }
  return null;
}

async function init() {
  // ---- 1. Try the Python API first (only over http/https) ----
  if (isHttp) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch(`${API_BASE}/api/health`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const j = await res.json();
        mode = "api";
        total = j.count;
        setStatus(`API connected · ${total.toLocaleString()} wallpapers`);
        await initCategories();
        await loadPage(true);
        handleHash();
        return;
      }
    } catch (_) {
      /* fall through to static */
    }
  }

  // ---- 2. Static fallback ----
  staticData = await loadStaticData();
  if (Array.isArray(staticData) && staticData.length) {
    mode = "static";
    total = staticData.length;
    setStatus(`Static mode · ${total.toLocaleString()} wallpapers`);
    await initCategories();
    await loadPage(true);
    handleHash();
    return;
  }

  // ---- 3. Nothing worked ----
  setStatus("❌ Data load failed", true);
  gallery.innerHTML =
    '<div style="text-align:center;padding:40px;color:#ff4d4d;grid-column:1/-1;">' +
    "Data unavailable. Run <code>python backend/app.py</code> and open " +
    "<code>http://localhost:8000</code>.</div>";
}

async function loadPage(reset = false) {
  if (reset) {
    page = 0;
    loaded = [];
    gallery.innerHTML = "";
  }

  let items = [];
  let more = false;

  if (mode === "api") {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(LIMIT),
      category: activeCategory,
      q: searchQuery,
    });
    const res = await fetch(`${API_BASE}/api/wallpapers?${params}`);
    const data = await res.json();
    items = (data.wallpapers || []).map((i) => ({
      ...i,
      thumb_url: apiAsset(i.thumb_url),
      full_url: apiAsset(i.full_url),
    }));
    total = data.total;
    more = data.has_more;
  } else {
    let data = staticData || [];
    if (activeCategory !== "All") {
      data = data.filter((i) => i.category === activeCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter(
        (i) =>
          i.id.toLowerCase().includes(q) ||
          i.title.toLowerCase().includes(q) ||
          (i.category || "").toLowerCase().includes(q)
      );
    }
    total = data.length;
    const start = page * LIMIT;
    items = data.slice(start, start + LIMIT).map((i) => ({
      ...i,
      thumb_url: staticAsset(i.thumb_path),
      full_url: staticAsset(i.full_path),
    }));
    more = start + LIMIT < data.length;
  }

  items.forEach((img) => {
    const idx = loaded.length; // capture THIS card's position (fixes wrong-image bug)
    loaded.push(img);

    const card = document.createElement("div");
    card.className = "card";
    const showTag = img.category && img.category !== "All";
    card.innerHTML = `
      <div class="card-media">
        <img src="${img.thumb_url}" loading="lazy" width="${img.width || 400}" height="${img.height || 600}" alt="${img.title} — HD mobile wallpaper${showTag ? ` (${img.category})` : ""}" />
        ${showTag ? `<span class="card-tag">${img.category}</span>` : ""}
        <div class="card-overlay">
          <span class="card-id">#${img.id}</span>
          <button class="card-dl" type="button" title="Download" aria-label="Download">⬇</button>
        </div>
      </div>`;

    card.addEventListener("click", () => openModal(idx));

    const dl = card.querySelector(".card-dl");
    dl.addEventListener("click", (e) => {
      e.stopPropagation();
      const a = document.createElement("a");
      a.href = img.full_url;
      a.download = `${img.title.replace(/\s+/g, "_")}.jpg`;
      a.click();
    });

    gallery.appendChild(card);
  });

  totalCountEl.textContent = total.toLocaleString();
  loadMoreBtn.style.display = more ? "inline-block" : "none";
  page++;
}

// ---------------- Categories (dynamic) ----------------

async function initCategories() {
  let counts = {};
  if (mode === "api") {
    try {
      const res = await fetch(`${API_BASE}/api/categories`);
      const j = await res.json();
      counts = j.categories || {};
    } catch (_) {}
  } else {
    counts = (staticData || []).reduce((acc, i) => {
      const c = i.category || "All";
      acc[c] = (acc[c] || 0) + 1;
      return acc;
    }, {});
  }
  if (!Object.keys(counts).length) counts = { All: total };
  buildCategoryPills(counts);
}

function buildCategoryPills(counts) {
  const container = document.getElementById("filter-pills");
  if (!container) return;
  container.innerHTML = "";

  const cats = Object.keys(counts).sort((a, b) =>
    a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)
  );

  cats.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "pill" + (cat === activeCategory ? " active" : "");
    btn.dataset.category = cat;
    btn.textContent = `${cat} (${counts[cat]})`;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      container
        .querySelectorAll(".pill")
        .forEach((p) => p.classList.toggle("active", p === btn));
      loadPage(true);
    });
    container.appendChild(btn);
  });
}

// ---------------- Controls ----------------

loadMoreBtn.addEventListener("click", () => loadPage(false));

let searchTimer;
searchInput.addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchQuery = e.target.value.trim();
    loadPage(true);
  }, 300);
});

randomBtn.addEventListener("click", async () => {
  if (mode === "api") {
    try {
      const res = await fetch(`${API_BASE}/api/random`);
      const img = await res.json();
      loaded.push({
        ...img,
        thumb_url: apiAsset(img.thumb_url),
        full_url: apiAsset(img.full_url),
      });
      openModal(loaded.length - 1);
      return;
    } catch (_) {}
  }
  if (loaded.length) {
    openModal(Math.floor(Math.random() * loaded.length));
  } else if (staticData && staticData.length) {
    const img = staticData[Math.floor(Math.random() * staticData.length)];
    loaded.push({
      ...img,
      thumb_url: staticAsset(img.thumb_path),
      full_url: staticAsset(img.full_path),
    });
    openModal(loaded.length - 1);
  }
});

// ---------------- Modal ----------------

function openModal(index) {
  currentModalIndex = index;
  updateModal(loaded[index]);
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  // Update document title/meta for better SEO & sharing of deep links
  try {
    const img = loaded[index];
    document.title = `${img.title} — Free HD Mobile Wallpaper | Noctiwall`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', `Download ${img.title} — free HD mobile wallpaper (${img.category || 'All'}). Preview and download in one tap on Noctiwall.`);
  } catch (_) {}
  try {
    history.pushState(null, "", `#wall=${loaded[index].id}`);
  } catch (_) {
    location.hash = `wall=${loaded[index].id}`;
  }
}

function updateModal(img) {
  modalImg.src = img.full_url;
  modalImg.alt = img.title;
  modalTitle.textContent = img.title;
  modalCategory.textContent = `Category: ${img.category}`;
  downloadBtn.onclick = () => {
    const a = document.createElement("a");
    a.href = img.full_url;
    a.download = `${img.title.replace(/\s+/g, "_")}.jpg`;
    a.click();
  };
}

function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "";
  try {
    document.title = "Noctiwall — 1,484+ Free HD Mobile Wallpapers | Download Phone Wallpapers";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Download 1,484+ free HD mobile wallpapers for Android & iPhone. A fast, open-source phone wallpaper gallery — search, preview and download in one tap. No sign-up, no ads, no tracking.");
  } catch (_) {}
  try {
    history.pushState(null, "", location.pathname);
  } catch (_) {}
}

function nextImage() {
  if (!loaded.length) return;
  currentModalIndex = (currentModalIndex + 1) % loaded.length;
  updateModal(loaded[currentModalIndex]);
}

function prevImage() {
  if (!loaded.length) return;
  currentModalIndex = (currentModalIndex - 1 + loaded.length) % loaded.length;
  updateModal(loaded[currentModalIndex]);
}

closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  nextImage();
});
prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  prevImage();
});
downloadBtn.addEventListener("click", (e) => e.stopPropagation());

shareBtn.addEventListener("click", async (e) => {
  e.stopPropagation();
  const img = loaded[currentModalIndex];
  const base = isHttp
    ? `${location.origin}${location.pathname}`
    : location.href.split("#")[0];
  const url = `${base}#wall=${img.id}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Noctiwall", text: "Check this wallpaper", url });
    } catch (_) {}
  } else {
    try {
      await navigator.clipboard.writeText(url);
      alert("Link copied: " + url);
    } catch (_) {
      prompt("Copy this link:", url);
    }
  }
});

document.addEventListener("keydown", (e) => {
  if (modal.style.display !== "flex") return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
});

// ---------------- Deep link (#wall=id) ----------------

async function handleHash() {
  const hash = location.hash;
  if (!hash.startsWith("#wall=")) return;
  const id = hash.slice(6);

  let img = loaded.find((i) => i.id === id);
  if (img) {
    openModal(loaded.indexOf(img));
    return;
  }

  const source =
    mode === "api" ? null : staticData;
  const foundSource = source && source.find((i) => i.id === id);
  if (foundSource) {
    loaded.push({
      ...foundSource,
      thumb_url: staticAsset(foundSource.thumb_path),
      full_url: staticAsset(foundSource.full_path),
    });
    openModal(loaded.length - 1);
    return;
  }

  if (mode === "api") {
    try {
      const res = await fetch(`${API_BASE}/api/wallpapers/${id}`);
      if (res.ok) {
        const apiImg = await res.json();
        loaded.push({
          ...apiImg,
          thumb_url: apiAsset(apiImg.thumb_url),
          full_url: apiAsset(apiImg.full_url),
        });
        openModal(loaded.length - 1);
      }
    } catch (_) {}
  }
}

window.addEventListener("hashchange", handleHash);

// ---------------- Search deep link (?q=...) ----------------
const initialQuery = new URLSearchParams(location.search).get("q");
if (initialQuery) {
  searchQuery = initialQuery.trim();
  if (searchInput) searchInput.value = searchQuery;
}

// Go!
init();

// ---------------- Back to top ----------------
const toTopBtn = document.getElementById("to-top");
if (toTopBtn) {
  const syncToTop = () => toTopBtn.classList.toggle("show", window.scrollY > 500);
  window.addEventListener("scroll", syncToTop, { passive: true });
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  syncToTop();
}
