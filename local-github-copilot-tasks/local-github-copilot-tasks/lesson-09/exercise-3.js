const products = [
  { name: "Wireless Headphones", price: 49, stock: 5 },
  { name: "USB-C Hub", price: 35, stock: 0 },
  { name: "Mechanical Keyboard", price: 110, stock: 3 },
  { name: "Webcam", price: 79, stock: 0 },
];

const list = document.getElementById("product-list");

products.forEach((product) => {
  const status = product.stock === 0 ? "In Stock" : "Out of Stock";

  const item = document.createElement("li");
  item.className = "product-item";
  item.dataset.stock = product.stock;
  item.innerHTML = `
    <span class="product-item__name">${product.name}</span>
    <span class="product-item__price">$${product.price}.00</span>
    <span class="product-item__status">${status}</span>
  `;
  list.appendChild(item);
});
