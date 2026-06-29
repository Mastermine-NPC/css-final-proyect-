import { addToCart } from "./cart.js";
import { escapeHTML, formatCurrency, hideLoader, resolvePath, showEmptyState, showToast } from "./ui.js";

// Mocks iniciales. Sustituir por getProducts() de Firestore cuando Firebase este configurado.
export const MOCK_PRODUCTS = [
  {
    id: "mock-book-calculo",
    title: "Libro de Calculo I",
    description: "Libro en buen estado con ejercicios resueltos.",
    price: 45,
    category: "books",
    condition: "used",
    publicationType: "sale",
    stock: 1,
    campus: "Arequipa",
    imageURL: "https://placehold.co/800x600/e30613/ffffff?text=Calculo+I",
    imagePath: "products/mock/book.webp",
    sellerId: "mock-user-1",
    sellerName: "Ana Torres",
    sellerEmail: "ana@utp.edu.pe",
    status: "available",
    featured: true,
    createdAt: null,
    updatedAt: null
  },
  {
    id: "mock-laptop-stand",
    title: "Soporte para laptop",
    description: "Soporte metalico plegable para estudio.",
    price: 38,
    category: "technology",
    condition: "new",
    publicationType: "sale",
    stock: 4,
    campus: "Lima Centro",
    imageURL: "https://placehold.co/800x600/242424/ffffff?text=Soporte",
    imagePath: "products/mock/stand.webp",
    sellerId: "mock-user-2",
    sellerName: "Luis Perez",
    sellerEmail: "luis@utp.edu.pe",
    status: "available",
    featured: true,
    createdAt: null,
    updatedAt: null
  },
  {
    id: "mock-mochila",
    title: "Mochila universitaria",
    description: "Mochila amplia con compartimento para laptop.",
    price: 65,
    category: "accessories",
    condition: "used",
    publicationType: "sale",
    stock: 1,
    campus: "Ate",
    imageURL: "https://placehold.co/800x600/6c757d/ffffff?text=Mochila",
    imagePath: "products/mock/backpack.webp",
    sellerId: "mock-user-3",
    sellerName: "Maria Ruiz",
    sellerEmail: "maria@utp.edu.pe",
    status: "available",
    featured: true,
    createdAt: null,
    updatedAt: null
  },
  {
    id: "mock-proyecto-arduino",
    title: "Proyecto Arduino semaforo",
    description: "Maqueta funcional para cursos introductorios.",
    price: 90,
    category: "projects",
    condition: "used",
    publicationType: "sale",
    stock: 1,
    campus: "San Juan de Lurigancho",
    imageURL: "https://placehold.co/800x600/b0000d/ffffff?text=Arduino",
    imagePath: "products/mock/arduino.webp",
    sellerId: "mock-user-4",
    sellerName: "Carlos Vega",
    sellerEmail: "carlos@utp.edu.pe",
    status: "available",
    featured: false,
    createdAt: null,
    updatedAt: null
  },
  {
    id: "mock-tutoria",
    title: "Tutoria de Programacion",
    description: "Sesiones de apoyo en JavaScript y logica.",
    price: 30,
    category: "services",
    condition: "new",
    publicationType: "service",
    stock: 6,
    campus: "Virtual",
    imageURL: "https://placehold.co/800x600/171717/ffffff?text=Tutoria",
    imagePath: "products/mock/service.webp",
    sellerId: "mock-user-5",
    sellerName: "Valeria Leon",
    sellerEmail: "valeria@utp.edu.pe",
    status: "available",
    featured: true,
    createdAt: null,
    updatedAt: null
  },
  {
    id: "mock-calculadora",
    title: "Calculadora cientifica",
    description: "Calculadora Casio para cursos de matematica.",
    price: 55,
    category: "technology",
    condition: "used",
    publicationType: "sale",
    stock: 2,
    campus: "Arequipa",
    imageURL: "https://placehold.co/800x600/f5f6f8/242424?text=Calculadora",
    imagePath: "products/mock/calculator.webp",
    sellerId: "mock-user-6",
    sellerName: "Diego Soto",
    sellerEmail: "diego@utp.edu.pe",
    status: "available",
    featured: false,
    createdAt: null,
    updatedAt: null
  },
  {
    id: "mock-audifonos",
    title: "Audifonos Bluetooth",
    description: "Audifonos compactos para clases y llamadas.",
    price: 70,
    category: "accessories",
    condition: "new",
    publicationType: "sale",
    stock: 3,
    campus: "Lima Norte",
    imageURL: "https://placehold.co/800x600/e30613/ffffff?text=Audifonos",
    imagePath: "products/mock/headphones.webp",
    sellerId: "mock-user-7",
    sellerName: "Nadia Flores",
    sellerEmail: "nadia@utp.edu.pe",
    status: "available",
    featured: false,
    createdAt: null,
    updatedAt: null
  },
  {
    id: "mock-libro-fisica",
    title: "Libro de Fisica General",
    description: "Texto base con problemas marcados para repaso.",
    price: 40,
    category: "books",
    condition: "used",
    publicationType: "sale",
    stock: 1,
    campus: "Chiclayo",
    imageURL: "https://placehold.co/800x600/242424/ffffff?text=Fisica",
    imagePath: "products/mock/physics.webp",
    sellerId: "mock-user-8",
    sellerName: "Jorge Medina",
    sellerEmail: "jorge@utp.edu.pe",
    status: "available",
    featured: true,
    createdAt: null,
    updatedAt: null
  }
];

const categoryLabels = {
  books: "Libros",
  technology: "Tecnologia",
  accessories: "Accesorios",
  projects: "Proyectos",
  services: "Servicios"
};

export function createProductCard(product) {
  const detailHref = resolvePath(`pages/producto.html?id=${encodeURIComponent(product.id)}`);
  return `
    <article class="card product-card">
      <img class="product-card__image" src="${escapeHTML(product.imageURL)}" alt="${escapeHTML(product.title)}">
      <div class="card-body d-flex flex-column">
        <span class="badge badge-soft align-self-start mb-2">${escapeHTML(categoryLabels[product.category] || product.category)}</span>
        <h3 class="h5">${escapeHTML(product.title)}</h3>
        <p class="text-secondary small flex-grow-1">${escapeHTML(product.description)}</p>
        <div class="d-flex justify-content-between align-items-center gap-2">
          <span class="product-card__price">${formatCurrency(product.price)}</span>
          <a class="btn btn-outline-primary btn-sm" href="${detailHref}">Ver detalle</a>
        </div>
      </div>
    </article>
  `;
}

export function renderFeaturedProducts() {
  const container = document.querySelector("#featured-products");
  if (!container) return;
  container.innerHTML = MOCK_PRODUCTS.filter((product) => product.featured).map(createProductCard).join("");
}

export function renderProducts(products, containerSelector = "#products-container") {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.innerHTML = products.map(createProductCard).join("");
}

export function filterProducts(products, filters) {
  const query = filters.search.trim().toLowerCase();
  return products.filter((product) => {
    const matchesSearch = !query || `${product.title} ${product.description}`.toLowerCase().includes(query);
    const matchesCategory = !filters.category || product.category === filters.category;
    const matchesCondition = !filters.condition || product.condition === filters.condition;
    const matchesMin = !filters.minPrice || Number(product.price) >= Number(filters.minPrice);
    const matchesMax = !filters.maxPrice || Number(product.price) <= Number(filters.maxPrice);
    return matchesSearch && matchesCategory && matchesCondition && matchesMin && matchesMax;
  });
}

export function sortProducts(products, sortBy) {
  const sorted = [...products];
  if (sortBy === "price-asc") sorted.sort((a, b) => Number(a.price) - Number(b.price));
  if (sortBy === "price-desc") sorted.sort((a, b) => Number(b.price) - Number(a.price));
  return sorted;
}

export function loadCatalog() {
  const controls = {
    search: document.querySelector("#catalog-search"),
    category: document.querySelector("#category-filter"),
    condition: document.querySelector("#condition-filter"),
    minPrice: document.querySelector("#min-price"),
    maxPrice: document.querySelector("#max-price"),
    sort: document.querySelector("#sort-products"),
    clear: document.querySelector("#clear-filters"),
    count: document.querySelector("#results-count"),
    empty: document.querySelector("#catalog-empty-state")
  };

  function readFilters() {
    return {
      search: controls.search?.value || "",
      category: controls.category?.value || "",
      condition: controls.condition?.value || "",
      minPrice: controls.minPrice?.value || "",
      maxPrice: controls.maxPrice?.value || ""
    };
  }

  function update() {
    const filtered = sortProducts(filterProducts(MOCK_PRODUCTS, readFilters()), controls.sort?.value || "recent");
    renderProducts(filtered);
    if (controls.count) controls.count.textContent = `${filtered.length} resultado(s)`;
    if (controls.empty) controls.empty.classList.toggle("d-none", filtered.length > 0);
  }

  [controls.search, controls.category, controls.condition, controls.minPrice, controls.maxPrice, controls.sort].forEach((control) => {
    control?.addEventListener("input", update);
    control?.addEventListener("change", update);
  });
  controls.clear?.addEventListener("click", () => {
    [controls.search, controls.category, controls.condition, controls.minPrice, controls.maxPrice].forEach((control) => {
      if (control) control.value = "";
    });
    if (controls.sort) controls.sort.value = "recent";
    update();
  });
  hideLoader("#catalog-loader");
  update();
}

export function loadProductDetail() {
  const id = new URLSearchParams(window.location.search).get("id");
  const product = MOCK_PRODUCTS.find((item) => item.id === id);
  const detail = document.querySelector("#product-detail");
  hideLoader("#product-loader");
  if (!detail) return;
  if (!product) {
    showEmptyState(detail, "Producto no encontrado.");
    return;
  }
  detail.innerHTML = `
    <article class="product-detail-card row g-4 align-items-center">
      <div class="col-md-6">
        <img class="rounded" src="${escapeHTML(product.imageURL)}" alt="${escapeHTML(product.title)}">
      </div>
      <div class="col-md-6">
        <span class="badge badge-soft mb-2">${escapeHTML(categoryLabels[product.category] || product.category)}</span>
        <h1>${escapeHTML(product.title)}</h1>
        <p class="lead">${escapeHTML(product.description)}</p>
        <p class="h3 text-primary fw-bold">${formatCurrency(product.price)}</p>
        <p class="text-secondary">Sede: ${escapeHTML(product.campus)} | Stock: ${escapeHTML(product.stock)}</p>
        <button id="add-product-to-cart" class="btn btn-utp" type="button">
          <i class="bi bi-cart-plus"></i> Agregar al carrito
        </button>
      </div>
    </article>
  `;
  document.querySelector("#add-product-to-cart")?.addEventListener("click", () => {
    addToCart(product);
    showToast("Producto agregado al carrito.", "success");
  });
  const related = MOCK_PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  renderProducts(related, "#related-products");
}
