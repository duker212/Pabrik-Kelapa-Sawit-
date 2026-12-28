var map = L.map("map", {
  zoomControl: false,
  minZoom: 1,
  maxZoom: 20
}).fitBounds([
  [-3.124247339892785, 107.58464467867864],
  [-2.6472076269763662, 108.11133546375575]
]);

L.control.zoom({ position: "bottomleft" }).addTo(map);

var satHost = ["mt1", "google", "com"].join(".");
var osmHost = ["tile", "openstreetmap", "org"].join(".");

var basemaps = {
  satelit: L.tileLayer("https://" + satHost + "/vt/lyrs=s&x={x}&y={y}&z={z}", {
    maxZoom: 20,
    maxNativeZoom: 19,
    attribution: "Google Satellite"
  }),
  terang: L.tileLayer("https://" + osmHost + "/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "OpenStreetMap"
  })
};

var activeBasemap = "satelit";
basemaps.satelit.addTo(map);

var colorMap = { "20": "#2563eb", "40": "#10b981", "60": "#ec4899" };

var infoCard = document.getElementById("infoCard");
var infoBadge = document.getElementById("infoBadge");
var infoTitle = document.getElementById("infoTitle");
var infoDesc = document.getElementById("infoDesc");

function showCard(badge, title, desc) {
  infoBadge.textContent = badge;
  infoTitle.textContent = title;
  infoDesc.textContent = desc || "Tidak ada keterangan tambahan.";
  infoCard.classList.add("open");
}

document.getElementById("closeCard").onclick = function () {
  infoCard.classList.remove("open");
};

map.on("click", function () {
  infoCard.classList.remove("open");
});

var isoData = typeof json_WaktutempuhkePabrikmenit_1 !== "undefined"
  ? json_WaktutempuhkePabrikmenit_1
  : { type: "FeatureCollection", features: [] };

var millData = typeof json_PerusahaanKelapaSawit_2 !== "undefined"
  ? json_PerusahaanKelapaSawit_2
  : { type: "FeatureCollection", features: [] };

var selectedMins = "all";
var isoLayer = null;
var millLayer = null;

function renderIsochrones() {
  if (isoLayer) map.removeLayer(isoLayer);

  var filtered = {
    type: "FeatureCollection",
    features: isoData.features.filter(function (f) {
      var val = f.properties && f.properties.AA_MINS != null ? String(f.properties.AA_MINS) : "";
      return selectedMins === "all" || val === selectedMins;
    })
  };

  isoLayer = L.geoJSON(filtered, {
    style: function (feature) {
      var val = feature.properties && feature.properties.AA_MINS != null ? String(feature.properties.AA_MINS) : "";
      return {
        stroke: true,
        color: "#ffffff",
        weight: 0.7,
        opacity: 0.5,
        fillColor: colorMap[val] || "#64748b",
        fillOpacity: 0.42
      };
    },
    onEachFeature: function (feature, layer) {
      layer.on("mouseover", function (e) {
        e.target.setStyle({ fillOpacity: 0.68, weight: 1.5 });
      });
      layer.on("mouseout", function (e) {
        isoLayer.resetStyle(e.target);
      });
      layer.on("click", function (e) {
        L.DomEvent.stopPropagation(e);
        var mins = feature.properties && feature.properties.AA_MINS != null ? feature.properties.AA_MINS : "-";
        showCard("Zona Waktu Tempuh", mins + " menit ke pabrik", "Area jangkauan perjalanan berdasarkan jaringan jalan.");
        map.flyToBounds(e.target.getBounds(), {
          paddingTopLeft:,
          paddingBottomRight:,
          duration: 0.6
        });
      });
    }
  }).addTo(map);

  if (millLayer) millLayer.bringToFront();
}

var datalist = document.getElementById("pabrikList");
var millIndex = {};

millLayer = L.geoJSON(millData, {
  pointToLayer: function (feature, latlng) {
    var nama = feature.properties && feature.properties.Nama ? feature.properties.Nama : "";
    if (nama && !millIndex[nama]) {
      millIndex[nama] = { latlng: latlng, props: feature.properties };
      var opt = document.createElement("option");
      opt.value = nama;
      datalist.appendChild(opt);
    }
    return L.circleMarker(latlng, {
      radius: 6,
      color: "#ffffff",
      weight: 2,
      fillColor: "#0f172a",
      fillOpacity: 0.95
    });
  },
  onEachFeature: function (feature, layer) {
    layer.on("mouseover", function (e) { e.target.setRadius(8); });
    layer.on("mouseout", function (e) { e.target.setRadius(6); });
    layer.on("click", function (e) {
      L.DomEvent.stopPropagation(e);
      var p = feature.properties || {};
      showCard("Perusahaan Kelapa Sawit", p.Nama || "Tanpa nama", p.Alamat || "Alamat belum tercatat.");
      map.flyTo(e.latlng, Math.max(map.getZoom(), 13), { duration: 0.6 });
    });
  }
}).addTo(map);

document.getElementById("counter").textContent = millData.features.length + " pabrik tercatat";

var chips = document.querySelectorAll(".chip[data-mins]");
for (var i = 0; i < chips.length; i++) {
  chips[i].onclick = function () {
    for (var j = 0; j < chips.length; j++) chips[j].classList.remove("active");
    this.classList.add("active");
    selectedMins = this.getAttribute("data-mins");
    renderIsochrones();
  };
}

document.getElementById("searchBox").onchange = function (e) {
  var hit = millIndex[e.target.value.trim()];
  if (!hit) return;
  showCard("Perusahaan Kelapa Sawit", hit.props.Nama || "Tanpa nama", hit.props.Alamat || "Alamat belum tercatat.");
  map.flyTo(hit.latlng, 14, { duration: 0.7 });
};

var basemapBtn = document.getElementById("basemapBtn");
basemapBtn.onclick = function () {
  map.removeLayer(basemaps[activeBasemap]);
  activeBasemap = activeBasemap === "satelit" ? "terang" : "satelit";
  basemaps[activeBasemap].addTo(map);
  basemapBtn.textContent = activeBasemap === "satelit" ? "Satelit" : "Terang";
};

renderIsochrones();
