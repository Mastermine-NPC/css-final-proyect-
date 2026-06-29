const CART_KEY = "utpMarketplaceCart";

function normalizeItem(item) {
  return {
    id: item.id,
    title: item.title,
    price: Number(item.price) || 0,
    imageURL: item.imageURL,
    sellerId: item.sellerId,
    quantity: Math.max(1, Number(item.quantity) || 1),
    stock: Math.max(1, Number(item.stock) || 1)
  };
}

function dispatchCartUpdated(cart) {
  window.dispatchEvent(new CustomEvent("cart:updated", { detail: { cart } }));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(Number(value) || 0);
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}

export function getCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.map(normalizeItem) : [];
  } catch (error) {
    localStorage.removeItem(CART_KEY);
    return [];
  }
}

export function saveCart(cart) {
  const normalized = Array.isArray(cart) ? cart.map(normalizeItem) : [];
  localStorage.setItem(CART_KEY, JSON.stringify(normalized));
  dispatchCartUpdated(normalized);
}

export function addToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity = Math.min(existing.stock, existing.quantity + 1);
  } else {
    cart.push(normalizeItem({ ...product, quantity: 1 }));
  }
  saveCart(cart);
}

export function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.id !== productId));
}

export function updateQuantity(productId, quantity) {
  const cart = getCart().map((item) => {
    if (item.id !== productId) return item;
    return normalizeItem({ ...item, quantity: Math.min(item.stock, Math.max(1, Number(quantity) || 1)) });
  });
  saveCart(cart);
}

export function clearCart() {
  saveCart([]);
}

export function getCartCount() {
  return getCart().reduce((total, item) => total + item.quantity, 0);
}

export function getCartTotal() {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
}

export function updateCartCounter() {
  const counter = document.querySelector("#cart-counter");
  if (counter) counter.textContent = String(getCartCount());
}

export function renderCart() {
  const cart = getCart();
  const empty = document.querySelector("#cart-empty-state");
  const items = document.querySelector("#cart-items");
  const summary = document.querySelector("#cart-summary");
  const count = document.querySelector("#cart-count-summary");
  const total = document.querySelector("#cart-total");
  if (!items) return;
  empty?.classList.toggle("d-none", cart.length > 0);
  summary?.classList.toggle("d-none", cart.length === 0);
  items.innerHTML = cart.map((item) => `
    <article class="cart-item d-flex flex-column flex-md-row gap-3 align-items-md-center">
      <img class="rounded" src="${escapeHTML(item.imageURL)}" alt="${escapeHTML(item.title)}" width="96" height="72">
      <div class="flex-grow-1">
        <h2 class="h5 mb-1">${escapeHTML(item.title)}</h2>
        <p class="mb-0 text-secondary">${formatCurrency(item.price)}</p>
      </div>
      <label class="form-label mb-0">
        Cantidad
        <input class="form-control cart-quantity" type="number" min="1" max="${item.stock}" value="${item.quantity}" data-id="${escapeHTML(item.id)}">
      </label>
      <button class="btn btn-outline-danger remove-cart-item" type="button" data-id="${escapeHTML(item.id)}">
        <i class="bi bi-trash"></i>
        <span class="visually-hidden">Quitar producto</span>
      </button>
    </article>
  `).join("");
  if (count) count.textContent = `${getCartCount()} producto(s)`;
  if (total) total.textContent = formatCurrency(getCartTotal());
  items.querySelectorAll(".cart-quantity").forEach((input) => {
    input.addEventListener("change", () => {
      updateQuantity(input.dataset.id, input.value);
      renderCart();
    });
  });
  items.querySelectorAll(".remove-cart-item").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(button.dataset.id);
      renderCart();
    });
  });
}
