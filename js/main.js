import { isFirebaseConfigured } from "./firebase-config.js";
import { loginUser, logoutUser, observeAuth, registerUser, resetPassword } from "./auth.js";
import { sendContactMessage } from "./firebase-service.js";
import { clearCart, renderCart, updateCartCounter } from "./cart.js";
import { loadCatalog, loadProductDetail, renderFeaturedProducts } from "./products.js";
import { renderFooter, renderNavbar, showModal, showToast } from "./ui.js";

function setError(selector, message) {
  const target = document.querySelector(selector);
  if (target) target.textContent = message || "";
}

function initHome() {
  renderFeaturedProducts();
  document.querySelector("#hero-search-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = document.querySelector("#hero-search-input")?.value.trim() || "";
    window.location.href = `./pages/catalogo.html?search=${encodeURIComponent(query)}`;
  });
}

function initCart() {
  renderCart();
  document.querySelector("#clear-cart")?.addEventListener("click", () => {
    clearCart();
    renderCart();
  });
  document.querySelector("#checkout-button")?.addEventListener("click", () => {
    showModal("Compra simulada", "La compra fue simulada correctamente. No se procesaron pagos reales.");
  });
}

function initLogin() {
  document.querySelector("#login-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setError("#login-error", "");
    try {
      await loginUser(
        document.querySelector("#login-email").value,
        document.querySelector("#login-password").value,
        document.querySelector("#remember-session").checked
      );
      showToast("Sesion iniciada.", "success");
    } catch (error) {
      setError("#login-error", error.message);
    }
  });
  document.querySelector("#reset-password")?.addEventListener("click", async () => {
    try {
      await resetPassword(document.querySelector("#login-email").value);
      showToast("Correo de recuperacion enviado.", "success");
    } catch (error) {
      setError("#login-error", error.message);
    }
  });
}

function initRegister() {
  document.querySelector("#register-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setError("#register-error", "");
    const password = document.querySelector("#register-password").value;
    const confirmation = document.querySelector("#register-password-confirmation").value;
    if (password !== confirmation) {
      setError("#register-error", "Las contrasenas no coinciden.");
      return;
    }
    try {
      await registerUser({
        name: document.querySelector("#register-name").value,
        email: document.querySelector("#register-email").value,
        password,
        campus: document.querySelector("#register-campus").value,
        career: document.querySelector("#register-career").value
      });
      showToast("Cuenta creada correctamente.", "success");
    } catch (error) {
      setError("#register-error", error.message);
    }
  });
}

function initPublish() {
  document.querySelector("#product-image")?.addEventListener("change", (event) => {
    const preview = document.querySelector("#image-preview");
    const file = event.target.files?.[0];
    if (preview && file) preview.textContent = `Imagen seleccionada: ${file.name}`;
  });
  document.querySelector("#publish-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    setError("#publish-error", isFirebaseConfigured ? "Publicacion lista para conectar con Firestore." : "Firebase no configurado. Completa firebase-config.js antes de publicar.");
  });
}

function initProfile() {
  const loader = document.querySelector("#profile-loader");
  const content = document.querySelector("#profile-content");
  observeAuth((user) => {
    loader?.classList.add("d-none");
    content?.classList.remove("d-none");
    document.querySelector("#profile-name").textContent = user?.displayName || "Invitado";
    document.querySelector("#profile-email").textContent = user?.email || "Firebase pendiente";
  });
  document.querySelector("#logout-button")?.addEventListener("click", async () => {
    await logoutUser();
    showToast("Sesion cerrada.", "success");
  });
}

function initContact() {
  document.querySelector("#contact-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    setError("#contact-error", "");
    const data = {
      name: document.querySelector("#contact-name").value,
      email: document.querySelector("#contact-email").value,
      subject: document.querySelector("#contact-subject").value,
      message: document.querySelector("#contact-message").value
    };
    try {
      await sendContactMessage(data);
      showToast("Mensaje enviado.", "success");
      event.target.reset();
    } catch (error) {
      setError("#contact-error", error.message);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    renderNavbar();
    renderFooter();
    updateCartCounter();
    const page = document.body.dataset.page;
    const handlers = {
      home: initHome,
      catalog: loadCatalog,
      product: loadProductDetail,
      cart: initCart,
      login: initLogin,
      register: initRegister,
      publish: initPublish,
      profile: initProfile,
      contact: initContact,
      "not-found": () => {}
    };
    handlers[page]?.();
  } catch (error) {
    console.error("Error al iniciar la pagina:", error);
  }
});
