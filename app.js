<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>Keterjangkauan Aksesbilitas Pabrik Kelapa Sawit</title>
  <link rel="stylesheet" href="css/leaflet.css" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body, #map { width: 100%; height: 100vh; height: 100dvh; overflow: hidden; background: #e2e8f0; font-family: system-ui, -apple-system, sans-serif; color: #0f172a; }
    .glass { background: rgba(255,255,255,0.8); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,0.6); box-shadow: 0 10px 30px rgba(15,23,42,0.14); border-radius: 16px; }
    .top-bar { position: fixed; top: 14px; left: 14px; right: 14px; z-index: 1000; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; pointer-events: none; }
    .top-bar > * { pointer-events: auto; }
    .brand { padding: 10px 14px; }
    .brand h1 { font-size: 15px; font-weight: 700; }
    .brand span { font-size: 12px; color: #475569; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 6px; }
    .chip { border: 0; background: transparent; color: #0f172a; font-size: 12px; font-weight: 600; padding: 7px 11px; border-radius: 999px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }
    .chip:hover { background: rgba(15,23,42,0.08); }
    .chip.active { background: #0f172a; color: #fff; }
    .dot { width: 8px; height: 8px; border-radius: 50%; }
    .divider { width: 1px; height: 18px; background: rgba(15,23,42,0.14); }
    .search-input { border: 0; outline: none; background: rgba(255,255,255,0.7); font-size: 12px; padding: 7px 12px; border-radius: 999px; width: 160px; }
    .info-card { position: fixed; right: 14px; bottom: 18px; z-index: 1000; width: min(320px, calc(100vw - 28px)); padding: 14px 16px; transform: translateY(16px); opacity: 0; pointer-events: none; transition: 0.2s ease; }
    .info-card.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
    .info-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .badge { font-size: 11px; font-weight: 600; color: #475569; text-transform: uppercase; }
    .close-btn { border: 0; background: rgba(15,23,42,0.08); width: 24px; height: 24px; border-radius: 50%; cursor: pointer; }
    .info-title { font-size: 15px; font-weight: 700; margin-bottom: 4px; }
    .info-desc { font-size: 13px; color: #475569; line-height: 1.45; }
  </style>
</head>
<body>
  <div id="map"></div>
  <header class="top-bar">
    <div class="brand glass">
      <h1>Keterjangkauan Aksesbilitas Pabrik Kelapa Sawit</h1>
      <span id="counter">Memuat data…</span>
    </div>
    <nav class="controls glass">
      <button id="isoToggleBtn" class="chip active">Isochrone</button>
      <span class="divider"></span>
      <button class="chip active" data-mins="all">Semua</button>
      <button class="chip" data-mins="20"><i class="dot" style="background:#2563eb"></i>20 mnt</button>
      <button class="chip" data-mins="40"><i class="dot" style="background:#10b981"></i>40 mnt</button>
      <button class="chip" data-mins="60"><i class="dot" style="background:#ec4899"></i>60 mnt</button>
      <span class="divider"></span>
      <input id="searchBox" class="search-input" type="search" list="pabrikList" placeholder="Cari pabrik…" />
      <datalist id="pabrikList"></datalist>
      <button id="basemapBtn" class="chip">Satelit</button>
    </nav>
  </header>
  <aside id="infoCard" class="info-card glass">
    <div class="info-head">
      <span id="infoBadge" class="badge">Detail</span>
      <button id="closeCard" class="close-btn">&times;</button>
    </div>
    <h2 id="infoTitle" class="info-title"></h2>
    <p id="infoDesc" class="info-desc"></p>
  </aside>
  <script src="js/leaflet.js"></script>
  <script src="data/WaktutempuhkePabrikmenit_1.js"></script>
  <script src="data/PerusahaanKelapaSawit_2.js"></script>
  <script src="app.js"></script>
</body>
</html>
