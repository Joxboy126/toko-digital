function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(value);
}
const grid = document.getElementById("product-grid");
const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
document.getElementById("product-count").textContent = `${products.length} produk`;

for (const product of products) {
  const card = document.createElement("article");
  card.className = "card";

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = product.category || "Digital";

  const title = document.createElement("h3");
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "desc";
  desc.textContent = product.description;

  const price = document.createElement("div");
  price.className = "price";
  price.textContent = rupiah(Number(product.price) || 0);

  const buy = document.createElement("a");
  buy.className = "buy";
  buy.textContent = product.checkoutUrl ? "Beli produk" : "Checkout belum diatur";
  if (product.checkoutUrl) {
    buy.href = product.checkoutUrl;
    buy.target = "_blank";
    buy.rel = "noopener noreferrer";
  } else {
    buy.classList.add("disabled");
    buy.setAttribute("aria-disabled", "true");
    buy.href = "#";
  }

  card.append(tag, title, desc, price, buy);
  grid.appendChild(card);
}
document.getElementById("year").textContent = new Date().getFullYear();
