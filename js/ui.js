import { getCartCount } from "./cart.js";

export function resolvePath(path) {
  const inPages = window.location.pathname.includes("/pages/");
  const prefix = inPages ? "../" : "./";
  return `${prefix}${path}`;
}

export function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN"
  }).format(Number(value) || 0);
}

export function renderNavbar() {
  const target = document.querySelector("#app-navbar");
  if (!target || target.dataset.rendered === "true") return;
  const page = document.body.dataset.page;
  const links = [
    { page: "home", label: "Inicio", href: "index.html" },
    { page: "catalog", label: "Catalogo", href: "pages/catalogo.html" },
    { page: "publish", label: "Publicar", href: "pages/publicar.html" },
    { page: "contact", label: "Contacto", href: "pages/contacto.html" }
  ];
  target.innerHTML = `
    <nav class="navbar navbar-expand-lg site-navbar sticky-top" aria-label="Navegacion principal">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center gap-2" href="${resolvePath("index.html")}">
          <span class="site-logo-mark">U</span>
          UTP Marketplace
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main-navbar" aria-controls="main-navbar" aria-expanded="false" aria-label="Abrir navegacion">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="main-navbar">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            ${links.map((link) => `
              <li class="nav-item">
                <a class="nav-link ${page === link.page ? "active" : ""}" href="${resolvePath(link.href)}">${link.label}</a>
              </li>
            `).join("")}
            <li class="nav-item">
              <a class="nav-link ${page === "cart" ? "active" : ""}" href="${resolvePath("pages/carrito.html")}" aria-label="Ver carrito">
                <i class="bi bi-cart3"></i>
                <span class="ms-1">Carrito</span>
                <span id="cart-counter" class="badge rounded-pill text-bg-primary">${getCartCount()}</span>
              </a>
            </li>
            <li class="nav-item">
              <a id="auth-nav-link" class="btn btn-sm btn-utp ms-lg-2" href="${resolvePath("pages/login.html")}">Login</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  `;
  target.dataset.rendered = "true";
  window.addEventListener("cart:updated", () => {
    const counter = document.querySelector("#cart-counter");
    if (counter) counter.textContent = String(getCartCount());
  });
}

export function renderFooter() {
  const target = document.querySelector("#app-footer");
  if (!target || target.dataset.rendered === "true") return;
  target.innerHTML = `
    <footer class="site-footer">
      <div class="container d-flex flex-column flex-md-row justify-content-between gap-3">
        <div>
          <strong>UTP Marketplace</strong>
          <p class="mb-0 small">HTML5, Bootstrap 5, Sass, Firebase y JavaScript ES Modules.</p>
        </div>
        <nav class="d-flex gap-3 small" aria-label="Enlaces de pie de pagina">
          <a href="${resolvePath("index.html")}">Inicio</a>
          <a href="${resolvePath("pages/catalogo.html")}">Catalogo</a>
          <a href="${resolvePath("pages/contacto.html")}">Contacto</a>
        </nav>
        <p class="mb-0 small">&copy; ${new Date().getFullYear()} Equipo academico UTP.</p>
      </div>
    </footer>
  `;
  target.dataset.rendered = "true";
}

export function showLoader(loader) {
  const element = typeof loader === "string" ? document.querySelector(loader) : loader;
  if (element) element.classList.remove("d-none");
}

export function hideLoader(loader) {
  const element = typeof loader === "string" ? document.querySelector(loader) : loader;
  if (element) element.classList.add("d-none");
}

export function showToast(message, type = "primary") {
  const container = document.querySelector("#toast-container");
  if (!container) return;
  const id = `toast-${Date.now()}`;
  container.insertAdjacentHTML("beforeend", `
    <div id="${id}" class="toast text-bg-${type}" role="status" aria-live="polite" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">${escapeHTML(message)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button>
      </div>
    </div>
  `);
  const toastElement = document.querySelector(`#${id}`);
  const toast = new bootstrap.Toast(toastElement);
  toast.show();
  toastElement.addEventListener("hidden.bs.toast", () => toastElement.remove());
}

export function showEmptyState(target, message) {
  const element = typeof target === "string" ? document.querySelector(target) : target;
  if (!element) return;
  element.innerHTML = `<div class="empty-state"><i class="bi bi-inbox"></i><p class="mb-0 mt-2">${escapeHTML(message)}</p></div>`;
  element.classList.remove("d-none");
}

export function showModal(title, message) {
  const id = `modal-${Date.now()}`;
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal fade" id="${id}" tabindex="-1" aria-labelledby="${id}-title" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="modal-title fs-5" id="${id}-title">${escapeHTML(title)}</h2>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
          </div>
          <div class="modal-body">${escapeHTML(message)}</div>
          <div class="modal-footer">
            <button type="button" class="btn btn-utp" data-bs-dismiss="modal">Entendido</button>
          </div>
        </div>
      </div>
    </div>
  `);
  const modalElement = document.querySelector(`#${id}`);
  const modal = new bootstrap.Modal(modalElement);
  modal.show();
  modalElement.addEventListener("hidden.bs.modal", () => modalElement.remove());
}
