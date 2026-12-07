// AI-use note: ChatGPT helped me draft and explain the required JavaScript; I reviewed it and am responsible for understanding every line.
// Also consulted my friend who codes in javascript for her job. She didn't write this code, but she taught me how to code. I don't know if this needs to be stated but i'll say it anyways just in case??
const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");
const htmlElement = document.documentElement;

pageTitle.textContent = "Welcome to the Campus Cafe";

// Toggle welcome note
noteBtn.addEventListener("click", function () {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Switch theme
themeBtn.addEventListener("click", function () {
  const isDark = htmlElement.getAttribute("data-bs-theme") !== "dark";
  htmlElement.setAttribute("data-bs-theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(isDark));
});

// PART C: CARDS FROM THE ARRAY
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const savedIds = new Set();

// Return the label
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  }
  if (price < 5) {
    return "Under $5";
  }
  return `$${price}`;
}

// Return one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="card-title h5">${item.title}</h2>
          <p class="card-text">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button type="button" class="save-btn btn btn-outline-primary"
            data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>`;
}

// Draw menu cards
tourList.innerHTML = items.map(cardHTML).join("");

// Handle Save button clicks using one listener on the card container.
tourList.addEventListener("click", function (event) {
  const saveButton = event.target.closest(".save-btn");

  if (!saveButton) {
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
