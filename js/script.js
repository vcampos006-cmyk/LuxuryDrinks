//========Nombre: Vanessa Campos Rivas=======//
//========Asignatura: Programación y diseño de aplicaciones=======//

// Este archivo contiene el código de Javascript del
// proyecto LuxuryDrinks, que es un desarrollo web
// para una venta de bebidas alcohólicas de diferentes tipos.
//
//  1. Catálogo de productos
//  2. Utilidades (formato de precio, localStorage, avisos, imágenes)
//  3. Carrusel
//  4. Productos + categorías + búsqueda + orden
//  5. Carrito de compras
//  6. Favoritos
//  7. Vista rápida, paneles, menú móvil y verificación de edad


// ===================== 1. CATÁLOGO =====================
// "category" debe coincidir con el data-category de los botones del HTML:
//   barselection  -> Bar Selection
//   cocktailbar   -> Cocktail Bar
//   mixologia     -> Mixología
// Para poner la foto de cada drink guarda la imagen en la carpeta img/
// con el nombre que aparece en "image" (o cambia el nombre aquí).
// Campos opcionales: badge (etiqueta), oldPrice (precio anterior = oferta).
const PRODUCTS = [
  // ---------- BAR SELECTION ----------
  {
    id: "bar-01",
    name: "Champagne Moët & Chandon Brut",
    category: "barselection",
    price: 1450,
    image: "img/champagne",
    badge: "Premium",
    stock: 10,
    description:
      "Champagne francés de burbuja fina y elegante, con notas de manzana verde, cítricos y brioche. Ideal para celebrar en grande.",
    specs: ["Champagne Brut", "750 ml", "12% Alc. Vol.", "Servir a 8 °C"],
  },
  {
    id: "bar-02",
    name: "Whisky Johnnie Walker Black Label",
    category: "barselection",
    price: 899,
    oldPrice: 1049,
    image: "img/download.jpg",
    badge:"Oferta",
    stock: 12,
    description:
      "Whisky escocés añejado 12 años, con un perfil ahumado, suave y equilibrado con notas de vainilla, frutos secos y especias.",
    specs: ["Blended Scotch Whisky", "750 ml", "40% Alc. Vol.", "Añejado 12 años"],
  },
  {
    id: "bar-03",
    name: "Tequila Don Julio 70 Cristalino",
    category: "barselection",
    price: 1099,
    image: "img/bar3.jpg",
    badge: "Más vendido",
    stock: 4,
    description:
      "Tequila añejo cristalino con la complejidad de la barrica y un final limpio. Notas de vainilla, miel y roble tostado.",
    specs: ["Añejo cristalino", "700 ml", "35% Alc. Vol.", "100% agave azul"],
  },

  // ---------- COCKTAIL BAR ----------
  {
    id: "cocktail-01",
    name: "Margarita Clásica",
    category: "cocktailbar",
    price: 165,
    image: "img/margarita.jpeg",
    badge: "Favorito",
    stock: 40,
    description:
      "El clásico mexicano: tequila blanco, licor de naranja y jugo de limón fresco, servido con escarchado de sal.",
    specs: ["Tequila blanco", "Licor de naranja", "Limón fresco", "Escarchado de sal"],
  },
  {
    id: "cocktail-02",
    name: "Mojito Cubano",
    category: "cocktailbar",
    price: 155,
    image: "img/cocktail2.jpg",
    stock: 40,
    description:
      "Ron blanco, hierbabuena machacada, limón, azúcar y un toque de agua mineral. Fresco, ligero y perfecto para el calor.",
    specs: ["Ron blanco", "Hierbabuena", "Limón y azúcar", "Agua mineral"],
  },
  {
    id: "cocktail-03",
    name: "Piña Colada",
    category: "cocktailbar",
    price: 170,
    image: "img/cocktail3.jpg",
    stock: 30,
    description:
      "Cremosa mezcla de ron, crema de coco y jugo de piña, licuada con hielo y decorada con piña natural.",
    specs: ["Ron blanco", "Crema de coco", "Jugo de piña", "Frappé"],
  },

  // ---------- MIXOLOGÍA ----------
  {
    id: "mixo-01",
    name: "Espresso Martini",
    category: "mixologia",
    price: 190,
    image: "img/martini.html",
    badge: "Nuevo",
    stock: 25,
    description:
      "Vodka, licor de café y espresso recién hecho, agitado hasta lograr una espuma sedosa. Decorado con granos de café.",
    specs: ["Vodka", "Licor de café", "Espresso", "Granos de café"],
  },
  {
    id: "mixo-02",
    name: "Mezcalita de Jamaica",
    category: "mixologia",
    price: 180,
    oldPrice: 210,
    image: "img/mixologia2.jpg",
    badge: "Oferta",
    stock: 25,
    description:
      "Mezcal espadín con reducción de flor de jamaica y limón, escarchado con sal de gusano y chile. Ahumado y frutal.",
    specs: ["Mezcal espadín", "Flor de jamaica", "Limón", "Sal de gusano"],
  },
  {
    id: "mixo-03",
    name: "Carajillo de la Casa",
    category: "mixologia",
    price: 175,
    image: "img/mixologia3.jpg",
    badge: "Made in México",
    stock: 5,
    description:
      "Licor 43 y espresso servidos sobre hielo, preparados al momento frente a ti. El digestivo favorito de la casa.",
    specs: ["Licor 43", "Espresso", "Servido en las rocas", "Preparado al momento"],
  },
];

const CATEGORY_LABELS = {
  barselection: "Bar Selection",
  cocktailbar: "Cocktail Bar",
  mixologia: "Mixología",
};

const FREE_SHIPPING_FROM = 1500; // envío gratis desde este monto
const SHIPPING_COST = 99;


// ===================== 2. UTILIDADES =====================
const $ = (sel) => document.querySelector(sel);
const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
const formatPrice = (n) => money.format(n);
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

function loadStore(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}
function saveStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function showToast(message, icon = "fa-circle-check") {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span>${message}</span>`;
  $("#toastStack").appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("is-visible"));
  setTimeout(() => {
    toast.classList.remove("is-visible");
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

// Imagen de respaldo: si una foto todavía no está en la carpeta img/,
// se muestra este recuadro en lugar de una imagen rota.
const PLACEHOLDER_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
      <rect width="600" height="600" fill="#e9efdc"/>
      <path d="M220 200h160l-80 110z M300 310v90 M255 400h90" stroke="#75994A" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="300" y="470" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="30" font-weight="700" fill="#496B36">Agrega tu imagen</text>
    </svg>`
  );

document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (img.tagName !== "IMG" || img.dataset.fallback) return;
    img.dataset.fallback = "true";
    img.src = PLACEHOLDER_IMG;
  },
  true // captura: los errores de imagen no "burbujean"
);


// ===================== 3. CARRUSEL =====================
const track = document.getElementById("carouselTrack");
const slides = track.querySelectorAll(".carousel-slide");
const carouselEl = document.getElementById("carousel");
const dotsContainer = document.getElementById("carouselDots");

let current = 0;
let autoplay;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "carousel-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", "Ir a la imagen " + (i + 1));
  dot.addEventListener("click", () => {
    goTo(i);
    restartAutoplay();
  });
  dotsContainer.appendChild(dot);
});
const dots = dotsContainer.querySelectorAll(".carousel-dot");

function goTo(index) {
  current = (index + slides.length) % slides.length; // vuelve al inicio/final
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === current));
}

function restartAutoplay() {
  clearInterval(autoplay);
  autoplay = setInterval(() => goTo(current + 1), 4000);
}

document.getElementById("carouselPrev").addEventListener("click", () => {
  goTo(current - 1);
  restartAutoplay();
});
document.getElementById("carouselNext").addEventListener("click", () => {
  goTo(current + 1);
  restartAutoplay();
});

// Pausa al pasar el mouse y soporte para deslizar con el dedo
carouselEl.addEventListener("mouseenter", () => clearInterval(autoplay));
carouselEl.addEventListener("mouseleave", restartAutoplay);
let touchStartX = 0;
carouselEl.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
carouselEl.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 50) {
    goTo(current + (diff < 0 ? 1 : -1));
    restartAutoplay();
  }
});

goTo(0);
restartAutoplay();


// ===================== 4. PRODUCTOS =====================
const grid = $("#productsGrid");
const state = {
  category: "todos",
  search: "",
  sort: "destacados",
};

function getVisibleProducts() {
  const term = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const inCategory = state.category === "todos" || p.category === state.category;
    const inSearch =
      !term ||
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      CATEGORY_LABELS[p.category].toLowerCase().includes(term);
    return inCategory && inSearch;
  });

  if (state.sort === "precio-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === "precio-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === "nombre") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "es"));
  return list;
}

function badgeClass(badge) {
  return badge === "Oferta" ? "badge--sale" : badge === "Nuevo" ? "badge--new" : "";
}

function priceHTML(p) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return `
    <span class="price-now">${formatPrice(p.price)}</span>
    ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span><span class="price-off">-${discount}%</span>` : ""}`;
}

function productCardHTML(p) {
  const isFav = favorites.includes(p.id);
  const lowStock = p.stock <= 5;
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-card__media">
        ${p.badge ? `<span class="badge ${badgeClass(p.badge)}">${p.badge}</span>` : ""}
        <button class="fav-btn ${isFav ? "is-fav" : ""}" type="button" data-action="fav"
          aria-label="${isFav ? "Quitar de" : "Agregar a"} favoritos" aria-pressed="${isFav}">
          <i class="fa-${isFav ? "solid" : "regular"} fa-heart" aria-hidden="true"></i>
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <button class="quick-btn" type="button" data-action="quick">
          <i class="fa-regular fa-eye" aria-hidden="true"></i> Vista rápida
        </button>
      </div>
      <div class="product-card__body">
        <span class="product-card__cat">${CATEGORY_LABELS[p.category]}</span>
        <h3 class="product-card__title">${p.name}</h3>
        <p class="product-card__desc">${p.description}</p>
        <p class="product-card__stock ${lowStock ? "is-low" : ""}">
          <i class="fa-solid ${lowStock ? "fa-fire" : "fa-check"}" aria-hidden="true"></i>
          ${lowStock ? `¡Solo quedan ${p.stock}!` : "Disponible"}
        </p>
        <div class="product-card__footer">
          <div class="product-card__price">${priceHTML(p)}</div>
          <button class="btn btn--main add-btn" type="button" data-action="add" aria-label="Agregar ${p.name} al carrito">
            <i class="fa-solid fa-cart-plus" aria-hidden="true"></i><span>Agregar</span>
          </button>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const list = getVisibleProducts();
  grid.innerHTML = list.map(productCardHTML).join("");
  $("#productsEmpty").hidden = list.length > 0;
  $("#productsCount").textContent = `${list.length} drink${list.length === 1 ? "" : "s"}`;
}

// Delegación de eventos: un solo listener para todas las tarjetas
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (!card) return;
  const id = card.dataset.id;
  const action = e.target.closest("[data-action]")?.dataset.action;

  if (action === "add") addToCart(id);
  else if (action === "fav") toggleFavorite(id);
  else if (action === "quick" || e.target.tagName === "IMG") openQuickView(id);
});

// Categorías
const pills = document.querySelectorAll(".category-pill");
pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pills.forEach((p) => {
      p.classList.remove("is-active");
      p.setAttribute("aria-selected", "false");
    });
    pill.classList.add("is-active");
    pill.setAttribute("aria-selected", "true");
    state.category = pill.dataset.category;
    renderProducts();
  });
});

// Búsqueda y orden
$("#productSearch").addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});
$("#productSort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});


// ===================== 5. CARRITO =====================
// Estructura: [{ id: "bar-01", qty: 2 }, ...]
let cart = loadStore("ld-cart", []).filter((item) => findProduct(item.id));

function saveCart() {
  saveStore("ld-cart", cart);
  renderCart();
}

function addToCart(id, qty = 1) {
  const product = findProduct(id);
  const item = cart.find((i) => i.id === id);
  const currentQty = item ? item.qty : 0;

  if (currentQty + qty > product.stock) {
    showToast(`Solo hay ${product.stock} disponibles`, "fa-triangle-exclamation");
    return;
  }
  if (item) item.qty += qty;
  else cart.push({ id, qty });

  saveCart();
  bumpCounter();
  showToast(`${product.name} se agregó al carrito`);
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  const product = findProduct(id);
  const newQty = item.qty + delta;

  if (newQty > product.stock) {
    showToast(`Solo hay ${product.stock} disponibles`, "fa-triangle-exclamation");
    return;
  }
  if (newQty <= 0) return removeFromCart(id);
  item.qty = newQty;
  saveCart();
}

function removeFromCart(id) {
  const product = findProduct(id);
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  showToast(`${product.name} se eliminó del carrito`, "fa-trash-can");
}

function clearCart() {
  if (!cart.length) return;
  if (!confirm("¿Seguro que quieres vaciar el carrito?")) return;
  cart = [];
  saveCart();
  showToast("Carrito vacío", "fa-trash-can");
}

function cartTotals() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + findProduct(i.id).price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  return { count, subtotal, shipping, total: subtotal + shipping };
}

function bumpCounter() {
  const counter = $("#cart-count");
  counter.classList.remove("bump");
  void counter.offsetWidth; // reinicia la animación
  counter.classList.add("bump");
}

function renderCart() {
  const { count, subtotal, shipping, total } = cartTotals();
  $("#cart-count").textContent = count;

  $("#cartItems").innerHTML = cart
    .map(({ id, qty }) => {
      const p = findProduct(id);
      return `
      <li class="drawer-item" data-id="${id}">
        <img src="${p.image}" alt="${p.name}">
        <div class="drawer-item__info">
          <h4>${p.name}</h4>
          <span class="drawer-item__unit">${formatPrice(p.price)} c/u</span>
          <div class="qty">
            <button type="button" data-action="dec" aria-label="Quitar uno">−</button>
            <span aria-live="polite">${qty}</span>
            <button type="button" data-action="inc" aria-label="Agregar uno">+</button>
          </div>
        </div>
        <div class="drawer-item__side">
          <strong>${formatPrice(p.price * qty)}</strong>
          <button class="remove-btn" type="button" data-action="remove" aria-label="Eliminar ${p.name}">
            <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
          </button>
        </div>
      </li>`;
    })
    .join("");

  const isEmpty = cart.length === 0;
  $("#cartEmpty").hidden = !isEmpty;
  $("#cartFooter").hidden = isEmpty;
  $("#shippingProgress").hidden = isEmpty;

  $("#cartSubtotal").textContent = formatPrice(subtotal);
  $("#cartShipping").textContent = shipping === 0 ? "Gratis" : formatPrice(shipping);
  $("#cartTotal").textContent = formatPrice(total);

  // Barra de progreso de envío gratis
  const missing = FREE_SHIPPING_FROM - subtotal;
  $("#shippingText").innerHTML =
    missing > 0
      ? `Te faltan <strong>${formatPrice(missing)}</strong> para el <strong>envío gratis</strong>`
      : `<i class="fa-solid fa-truck-fast"></i> ¡Tu pedido tiene <strong>envío gratis</strong>!`;
  $("#shippingBar").style.width = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100) + "%";
}

$("#cartItems").addEventListener("click", (e) => {
  const item = e.target.closest(".drawer-item");
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!item || !action) return;
  const id = item.dataset.id;
  if (action === "inc") changeQty(id, 1);
  if (action === "dec") changeQty(id, -1);
  if (action === "remove") removeFromCart(id);
});

$("#clearCartBtn").addEventListener("click", clearCart);

$("#checkoutBtn").addEventListener("click", () => {
  const { total } = cartTotals();
  const order = "LD-" + Date.now().toString().slice(-6);

  // Se guarda el historial de compras en el navegador
  const compras = loadStore("ld-compras", []);
  compras.push({
    pedido: order,
    fecha: new Date().toISOString(),
    items: cart.map(({ id, qty }) => ({ id, nombre: findProduct(id).name, cantidad: qty })),
    total,
  });
  saveStore("ld-compras", compras);

  cart = [];
  saveCart();
  closePanels();
  showToast(`¡Gracias por tu compra! Pedido ${order} por ${formatPrice(total)}`, "fa-bag-shopping");
});


// ===================== 6. FAVORITOS =====================
let favorites = loadStore("ld-favs", []).filter((id) => findProduct(id));

function toggleFavorite(id) {
  const product = findProduct(id);
  if (favorites.includes(id)) {
    favorites = favorites.filter((f) => f !== id);
    showToast(`${product.name} se quitó de favoritos`, "fa-heart-crack");
  } else {
    favorites.push(id);
    showToast(`${product.name} se agregó a favoritos`, "fa-heart");
  }
  saveStore("ld-favs", favorites);
  renderFavorites();
  renderProducts();
}

function renderFavorites() {
  const favCount = $("#fav-count");
  favCount.textContent = favorites.length;
  favCount.hidden = favorites.length === 0;

  $("#favItems").innerHTML = favorites
    .map((id) => {
      const p = findProduct(id);
      return `
      <li class="drawer-item" data-id="${id}">
        <img src="${p.image}" alt="${p.name}">
        <div class="drawer-item__info">
          <h4>${p.name}</h4>
          <span class="drawer-item__unit">${formatPrice(p.price)}</span>
          <button class="btn btn--main btn--sm" type="button" data-action="add">
            <i class="fa-solid fa-cart-plus" aria-hidden="true"></i> Agregar
          </button>
        </div>
        <div class="drawer-item__side">
          <button class="remove-btn" type="button" data-action="unfav" aria-label="Quitar ${p.name} de favoritos">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
      </li>`;
    })
    .join("");
  $("#favEmpty").hidden = favorites.length > 0;
}

$("#favItems").addEventListener("click", (e) => {
  const item = e.target.closest(".drawer-item");
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!item || !action) return;
  if (action === "add") addToCart(item.dataset.id);
  if (action === "unfav") toggleFavorite(item.dataset.id);
});


// ===================== 7. PANELES, MODAL, MENÚ Y EDAD =====================
const overlay = $("#overlay");
const quickView = $("#quickView");
let lastFocused = null;

function openDrawer(drawer) {
  closePanels();
  lastFocused = document.activeElement;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.classList.add("no-scroll");
  drawer.querySelector(".drawer__close").focus();
}

function closePanels() {
  document.querySelectorAll(".drawer.is-open").forEach((d) => {
    d.classList.remove("is-open");
    d.setAttribute("aria-hidden", "true");
  });
  quickView.hidden = true;
  overlay.hidden = true;
  if ($("#ageGate").hidden) document.body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
  lastFocused = null;
}

function openQuickView(id) {
  const p = findProduct(id);
  closePanels();
  lastFocused = document.activeElement;
  const qvImg = $("#qvImg");
  delete qvImg.dataset.fallback; // permite volver a intentar la imagen real
  qvImg.src = p.image;
  qvImg.alt = p.name;
  $("#qvCat").textContent = CATEGORY_LABELS[p.category];
  $("#qvTitle").textContent = p.name;
  $("#qvDesc").textContent = p.description;
  $("#qvSpecs").innerHTML = p.specs.map((s) => `<li><i class="fa-solid fa-check"></i> ${s}</li>`).join("");
  $("#qvPrice").innerHTML = priceHTML(p);
  $("#qvAdd").dataset.id = id;
  quickView.hidden = false;
  document.body.classList.add("no-scroll");
  quickView.querySelector(".modal__close").focus();
}

$("#qvAdd").addEventListener("click", (e) => addToCart(e.currentTarget.dataset.id));
quickView.addEventListener("click", (e) => {
  if (e.target === quickView) closePanels(); // clic fuera de la caja
});

$("#cartToggle").addEventListener("click", () => openDrawer($("#cartDrawer")));
$("#favoritos").addEventListener("click", () => openDrawer($("#favDrawer")));
overlay.addEventListener("click", closePanels);
document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", closePanels));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePanels();
});

// Menú móvil
const menuToggle = $(".menu-toggle");
const mobileNav = $("#menu-principal");
menuToggle.addEventListener("click", () => {
  const open = mobileNav.hidden;
  // Se abre justo debajo del encabezado, esté donde esté en la pantalla
  mobileNav.style.top = $(".site-header").getBoundingClientRect().bottom + 8 + "px";
  mobileNav.hidden = !open;
  menuToggle.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
mobileNav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// Encabezado con sombra al hacer scroll
const header = $(".site-header");
window.addEventListener("scroll", () => header.classList.toggle("is-scrolled", window.scrollY > 10), {
  passive: true,
});

// Verificación de edad (se recuerda en el navegador)
const ageGate = $("#ageGate");
if (!loadStore("ld-age-ok", false)) {
  ageGate.hidden = false;
  document.body.classList.add("no-scroll");
}
$("#ageYes").addEventListener("click", () => {
  saveStore("ld-age-ok", true);
  ageGate.hidden = true;
  document.body.classList.remove("no-scroll");
});
$("#ageNo").addEventListener("click", () => {
  ageGate.querySelector("p").textContent = "Lo sentimos, debes ser mayor de edad para visitar este sitio.";
  ageGate.querySelector(".age-gate__actions").hidden = true;
});

// Año del footer
$("#anio").textContent = new Date().getFullYear();


// ===================== INICIO =====================
renderFavorites();
renderProducts();
renderCart();
