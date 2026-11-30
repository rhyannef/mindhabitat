// Leaflet map. Marker content is loaded from data/locations.js.
if (document.getElementById("research-map") && window.L) {
  const map = L.map("research-map", { scrollWheelZoom: false }).setView([39.5, -98.35], 4);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const colors = {
    "Air & industrial pollution": "#A77B55",
    "Water quality": "#668A9B",
    "Green-space access": "#78836A"
  };

  (window.researchLocations || []).forEach((item) => {
    const color = colors[item.category] || "#78836A";
    const marker = L.circleMarker(item.coordinates, {
      radius: 9, color, weight: 2, fillColor: color, fillOpacity: 0.88
    }).addTo(map);
    const popup = `
      <div class="popup-category">${item.category}</div>
      <div class="popup-title">${item.name}</div>
      <div class="popup-note">${item.note}</div>
      <a class="popup-link" href="${item.sourceUrl}" target="_blank" rel="noopener">${item.sourceTitle} ↗</a>
    `;
    marker.bindPopup(popup);
  });
}
