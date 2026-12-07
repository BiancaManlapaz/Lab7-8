// PART B: CHANGE THE PAGE
const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");
const htmlElement = document.documentElement;

pageTitle.textContent = "Welcome to the Campus Cafe";

// Toggle the welcome note
noteBtn.addEventListener("click", function () {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Switch the Bootstrap theme
themeBtn.addEventListener("click", function () {
  const isDark = htmlElement.getAttribute("data-bs-theme") !== "dark";
  htmlElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(isDark));
});

// PART C: CARDS FROM THE ARRAY
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");
const searchBox = document.querySelector("#searchBox");
const filters = document.querySelector("#filters");
let activeCategory = "All";
let searchTerm = "";
const savedIds = new Set();

// Return text label
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }
  if (price < 5) {
    return "Under $5";
  }
  return `$${price.toFixed(2)}`;
}

// Responsive bootstrap card
function cardHTML(item) {
  const isSaved = savedIds.has(item.id);
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <article class="card h-100 ${isSaved ? "is-saved" : ""}">
        <div class="card-body d-flex flex-column">
          <h2 class="card-title h5">${item.title}</h2>
          <p class="card-text">Category: ${item.category}</p>
          <p class="card-text fw-semibold">${priceLabel(item.price)}</p>
          <button type="button" class="btn btn-outline-primary save-btn mt-auto align-self-start"
            data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </article>
    </div>`;
}

// Draw the menu cards
function renderCards() {
  const visibleItems = items.filter(function (item) {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = `${item.title} ${item.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  tourList.innerHTML = visibleItems.map(cardHTML).join("");
  count.textContent = `Showing ${visibleItems.length} of ${items.length} menu items`;
  savedCount.textContent = String(savedIds.size);
}

// Save button clicks
tourList.addEventListener("click", function (event) {
  const saveButton = event.target.closest(".save-btn");
  if (!saveButton || !tourList.contains(saveButton)) {
    return;
  }

  const itemId = Number(saveButton.dataset.id);
  const card = saveButton.closest(".card");
  if (savedIds.has(itemId)) {
    savedIds.delete(itemId);
    saveButton.textContent = "Save";
    saveButton.setAttribute("aria-pressed", "false");
    card.classList.remove("is-saved");
  } else {
    savedIds.add(itemId);
    saveButton.textContent = "Saved";
    saveButton.setAttribute("aria-pressed", "true");
    card.classList.add("is-saved");
  }
  savedCount.textContent = String(savedIds.size);
});

// Update the selected category
filters.addEventListener("click", function (event) {
  const filterButton = event.target.closest(".filter-btn");
  if (!filterButton) {
    return;
  }
  activeCategory = filterButton.dataset.category;
  filters.querySelectorAll(".filter-btn").forEach(function (button) {
    const isActive = button === filterButton;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderCards();
});

// Filter menu items
searchBox.addEventListener("input", function () {
  searchTerm = searchBox.value.trim().toLowerCase();
  renderCards();
});

renderCards();
