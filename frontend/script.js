const qInput = document.getElementById("q");
const categoryInput = document.getElementById("category");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const searchBtn = document.getElementById("searchBtn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

const renderResults = (items) => {
  resultsEl.innerHTML = "";
  if (!items.length) {
    statusEl.textContent = "No results found.";
    return;
  }

  statusEl.textContent = `Found ${items.length} item(s).`;
  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.product_name}</h3>
      <p><strong>Category:</strong> ${item.category || "N/A"}</p>
      <p><strong>Price:</strong> $${Number(item.price).toFixed(2)}</p>
      <p><strong>Quantity:</strong> ${item.quantity}</p>
      <p><strong>Supplier:</strong> ${item.supplier_name} (${item.supplier_city})</p>
    `;
    resultsEl.appendChild(card);
  });
};

const performSearch = async () => {
  statusEl.classList.remove("error");
  statusEl.textContent = "Loading...";
  const params = new URLSearchParams();

  if (qInput.value.trim()) params.set("q", qInput.value.trim());
  if (categoryInput.value.trim()) params.set("category", categoryInput.value.trim());
  if (minPriceInput.value.trim()) params.set("minPrice", minPriceInput.value.trim());
  if (maxPriceInput.value.trim()) params.set("maxPrice", maxPriceInput.value.trim());

  const query = params.toString();
  const url = query ? `/search?${query}` : "/search";

  try {
    const response = await fetch(url);
    const payload = await response.json();
    if (!response.ok) {
      resultsEl.innerHTML = "";
      statusEl.classList.add("error");
      statusEl.textContent = payload.error || "Search failed.";
      return;
    }
    renderResults(payload);
  } catch (_error) {
    resultsEl.innerHTML = "";
    statusEl.classList.add("error");
    statusEl.textContent = "Network error while searching.";
  }
};

searchBtn.addEventListener("click", performSearch);
qInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    performSearch();
  }
});

performSearch();
