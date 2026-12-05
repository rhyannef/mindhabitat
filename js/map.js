// Interactive Leaflet map with searchable, filterable research locations.
// The sample data is illustrative only; replace it with verified studies before publication.
(() => {
  const mapElement = document.getElementById("research-map");
  if (!mapElement || !window.L) return;

  const map = L.map(mapElement, { scrollWheelZoom: false }).setView([43.04, -87.91], 4);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const locations = window.researchLocations || [];
  const colors = {
    "Air & industrial pollution": "#A77B55",
    "Water quality": "#668A9B",
    "Green-space access": "#78836A",
    "Socioeconomic disparities": "#927071"
  };

  const searchInput = document.getElementById("location-search");
  const categoryFilter = document.getElementById("category-filter");
  const resetButton = document.getElementById("reset-filters");
  const resultCount = document.getElementById("result-count");
  const cardsContainer = document.getElementById("location-cards");
  const markers = new Map();

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function popupMarkup(item) {
    return `<div class="popup-category">${escapeHTML(item.category)}</div>
      <div class="popup-title">${escapeHTML(item.name)}</div>
      <div class="popup-note">${escapeHTML(item.note)}</div>
      <a class="popup-link" href="${escapeHTML(item.sourceUrl)}" target="_blank" rel="noopener">${escapeHTML(item.sourceTitle)} ↗</a>`;
  }

  locations.forEach(item => {
    const color = colors[item.category] || "#78836A";
    const marker = L.circleMarker(item.coordinates, {
      radius: 9, color, weight: 2, fillColor: color, fillOpacity: 0.88
    }).bindPopup(popupMarkup(item));
    markers.set(item.name, marker);
  });

  function renderResults() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const category = categoryFilter?.value || "all";
    const filtered = locations.filter(item => {
      const searchable = [item.name, item.category, item.note, item.state || ""].join(" ").toLowerCase();
      return (!query || searchable.includes(query)) && (category === "all" || item.category === category);
    });

    markers.forEach(marker => map.removeLayer(marker));
    filtered.forEach(item => markers.get(item.name)?.addTo(map));

    resultCount.textContent = `${filtered.length} of ${locations.length} locations shown`;
    cardsContainer.innerHTML = "";

    if (!filtered.length) {
      cardsContainer.innerHTML = '<p class="empty-results">No locations match those filters. Try another search or reset the filters.</p>';
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement("article");
      card.className = "location-card";
      card.innerHTML = `<p class="popup-category">${escapeHTML(item.category)}</p>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.note)}</p>
        <button class="card-map-button" type="button">View on map ↗</button>`;
      card.querySelector("button").addEventListener("click", () => {
        map.setView(item.coordinates, 7, { animate: true });
        markers.get(item.name)?.openPopup();
      });
      cardsContainer.appendChild(card);
    });
  }

  searchInput?.addEventListener("input", renderResults);
  categoryFilter?.addEventListener("change", renderResults);
  resetButton?.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    renderResults();
    map.setView([39.5, -98.35], 4);
  });

  renderResults();
})();
