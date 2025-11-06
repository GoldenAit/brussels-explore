// 1️⃣ Brussels open data API (Museums dataset)
const API_URL =
  "https://opendata.brussels/api/explore/v2.1/catalog/datasets/museums/records?limit=50";

// HTML-elementen
const resultsContainer = document.getElementById("results");
const searchInput = document.getElementById("search");
const communeFilter = document.getElementById("communeFilter");
const showFavsBtn = document.getElementById("showFavs");
const showAllBtn = document.getElementById("showAll");

// Data
let museums = []; // Alle musea
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// 2️⃣ Data ophalen
async function fetchData() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    // v2.1 API gebruikt 'results'
    museums = data.results.map(record => record);
    displayData(museums);
  } catch (error) {
    console.error("❌ Fout bij ophalen van data:", error);
    resultsContainer.innerHTML = "<p>Kon data niet ophalen. Probeer later opnieuw.</p>";
  }
}

// 3️⃣ Data tonen op de pagina
function displayData(items) {
  resultsContainer.innerHTML = "";

  if (items.length === 0) {
    resultsContainer.innerHTML = "<p>Geen resultaten gevonden.</p>";
    return;
  }

  items.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");

    // Check of item favoriet is
    const isFav = favorites.find(fav => fav.name_nl === item.name_nl);

    card.innerHTML = `
      <h3>${item.name_nl || "Onbekend"}</h3>
      <p><strong>Gemeente:</strong> ${item.commune || "Onbekend"}</p>
      <p><strong>Adres:</strong> ${item.address || "Geen adres"}</p>
      <a href="${item.url || "#"}" target="_blank">🌐 Website</a><br>
      <button class="fav-btn">${isFav ? "❤️ Verwijderen" : "🤍 Favoriet"}</button>
    `;

    // Favorieten knop
    const favBtn = card.querySelector(".fav-btn");
    favBtn.addEventListener("click", () => toggleFavorite(item, favBtn));

    resultsContainer.appendChild(card);
  });
}

// 4️⃣ Zoekfunctie (met eenvoudige validatie)
searchInput.addEventListener("input", e => {
  const value = e.target.value.trim().toLowerCase();

  if (value.length === 0) {
    displayData(museums);
    return;
  }

  const filtered = museums.filter(item =>
    item.name_nl?.toLowerCase().includes(value)
  );

  displayData(filtered);
});

// 5️⃣ Filter op gemeente
communeFilter.addEventListener("change", e => {
  const selected = e.target.value;
  const filtered = selected
    ? museums.filter(m => m.commune === selected)
    : museums;
  displayData(filtered);
});

// 6️⃣ Favorieten toevoegen/verwijderen
function toggleFavorite(item, button) {
  const index = favorites.findIndex(fav => fav.name_nl === item.name_nl);

  if (index > -1) {
    favorites.splice(index, 1);
    button.textContent = "🤍 Favoriet";
  } else {
    favorites.push(item);
    button.textContent = "❤️ Verwijderen";
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
}

// 7️⃣ Toon favorieten
showFavsBtn.addEventListener("click", () => {
  displayData(favorites);
});

// 8️⃣ Toon alle musea
showAllBtn.addEventListener("click", () => {
  displayData(museums);
});

// 9️⃣ Start het programma
fetchData();
console.log("Script geladen ✅");
