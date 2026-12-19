const products = [
  { title: "Wireless Headphones", price: 49, inStock: true },
  { title: "USB-C Hub", price: 35, inStock: true },
  { title: "Mechanical Keyboard", price: 110, inStock: false },
  { title: "Webcam HD", price: 65, inStock: true },
];

function renderCards() {
  const grid = document.getElementById("product-grid");

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card";

    const name = document.createElement("p");
    name.className = "card__name";
    name.textContent = product.title;

    const price = document.createElement("p");
    price.className = "card__price";
    price.textContent = `$${product.price}`;

    const status = document.createElement("p");
    status.className = product.inStock
      ? "card__status"
      : "card__status card__status_out";
    status.textContent = product.inStock ? "In stock" : "Out of stock";

    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(status);
    grid.appendChild(card);
  });
}

function displayTotal() {
  const totalEl = document.getElementById("total-display");
  const total = products.reduce((sum, product) => sum + product.price*product.inStock, 0);
  totalEl.textContent = `Total (in-stock items): $${total}`;
}

// ─── Don't change below here ───

function rot13(str) {
  return str.replace(/[a-zA-Z]/g, (char) => {
    const base = char >= "a" ? 97 : 65;
    return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
  });
}
const _code = rot13(
  [71, 85, 65, 82, 68, 73, 65, 78].map((c) => String.fromCharCode(c)).join(""),
);

function checkWork() {
  const resultEl = document.getElementById("result");

  const nameEls = document.querySelectorAll(".card__name");
  const allNamesCorrect = Array.from(nameEls).every(
    (el) => el.textContent !== "undefined" && el.textContent.trim() !== "",
  );

  const priceEls = document.querySelectorAll(".card__price");
  const pricesVisible = priceEls.length === products.length;

  const totalEl = document.getElementById("total-display");
  const totalText = totalEl.textContent;
  const expectedTotal = products
    .filter((p) => p.inStock)
    .reduce((sum, p) => sum + p.price, 0);
  const totalCorrect = totalText.includes(`$${expectedTotal}`);

  if (allNamesCorrect && pricesVisible && totalCorrect) {
    resultEl.textContent = `All three bugs fixed! Your verification code is: ${_code}`;
    resultEl.style.background = "#e8f5e9";
    resultEl.style.color = "#2e7d32";
  } else {
    const issues = [];
    if (!allNamesCorrect) issues.push("product names still show 'undefined'");
    if (!pricesVisible) issues.push("prices are not styled correctly");
    if (!totalCorrect) issues.push(`total should be $${expectedTotal}`);
    resultEl.textContent = `Not quite. Check: ${issues.join("; ")}.`;
    resultEl.style.background = "#ffebee";
    resultEl.style.color = "#c62828";
  }
}

renderCards();
displayTotal();

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.createElement("button");
  btn.textContent = "Check my work";
  btn.style.cssText =
    "margin-top:1rem;padding:0.5rem 1.5rem;font-size:1rem;background:#333;color:white;border:none;border-radius:4px;cursor:pointer;";
  btn.addEventListener("click", checkWork);
  btn.addEventListener("mouseover", () => (btn.style.background = "#555"));
  btn.addEventListener("mouseout", () => (btn.style.background = "#333"));
  document.querySelector(".gallery").appendChild(btn);
});
