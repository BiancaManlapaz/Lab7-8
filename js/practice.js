// PART A: warm-up page (practice.html).
const results = document.querySelector("#results");

// Helper
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1
const myName = "Sam";
const myCity = "Toronto";
let visits = 0;
visits += 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}.`);

// Task 2
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  }
  if (age < 65) {
    return "Adult";
  }
  return "Senior";
}
show(`Age 8: ${ticketLabel(8)}; Age 30: ${ticketLabel(30)}; Age 70: ${ticketLabel(70)}.`);

// Task 3
const places = ["Toronto", "Markham", "Ottawa", "Vancouver", "Montreal"];
show(`There are ${places.length} places. The last place is ${places[places.length - 1]}.`);
for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4
const practiceItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 8 },
  { title: "Tea", category: "Drinks", price: 2 }
];
for (const item of practiceItems) {
  show(`${item.title}: $${item.price}.`);
}

// Task 5
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(practiceItems)}.`);
