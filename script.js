// Shared product catalog used across the home, shop, modal, and details pages.
const products = [
  { id: "phone-1", name: "iphone 14", category: "phones", price: 689000, image: "images/iphone 14 acessories.jpg", description: "A premium smartphone with a brilliant AMOLED display, pro-grade cameras, and all-day battery life.", specs: ["6.7-inch AMOLED display", "256GB storage", "50MP triple camera", "5000mAh battery"] },
  { id: "phone-2", name: "Google Pixel 10 Pro XL 5G", category: "phones", price: 749000, image: "images/Google Pixel 10 Pro XL 5G Dual Sim 16GB RAM 256GB – Porcelaine (1).jpg", description: "Balanced performance for everyday use with a sleek design and fast charging support.", specs: ["6.4-inch FHD+ display", "128GB storage", "Dual camera", "33W fast charging"] },
  { id: "laptop-1", name: "AeroBook 14", category: "laptops", price: 1249000, image: "images/Take a look at Senford HP 840 Series Picks this Autumn.jpg", description: "A lightweight laptop designed for productivity, online classes, and creative work on the move.", specs: ["14-inch QHD display", "Intel Core i7", "16GB RAM", "512GB SSD"] },
  { id: "laptop-2", name: "Macbook Air", category: "laptops", price: 2599000, image: "images/download (1).jpg", description: "A performance laptop built for demanding workflows, multitasking, and content creation.", specs: ["15.6-inch display", "AMD Ryzen 7", "16GB RAM", "1TB SSD"] },
  { id: "accessory-1", name: "Phones accessories", category: "accessories", price: 9000, image: "images/download (9).jpg", description: "Wireless earbuds with rich sound, noise isolation, and a compact charging case.", specs: ["Bluetooth 5.3", "24-hour battery life", "Noise isolation", "USB-C charging"] },
  { id: "accessory-2", name: "MOVSSOU E7", category: "accessories", price: 79000, image: "images/MOVSSOU E7 Active Noise Cancelling Headphones Bluetooth Headphones Wireless Headphones Over Ear with Microphone Deep Bass, Comfortable Protein Earpads, 30 Hours Playtime for Travel_Work, Black.jpg", description: "A stylish smartwatch for wellness tracking, notifications, and active daily routines.", specs: ["1.8-inch AMOLED", "Heart-rate tracking", "5-day battery", "Water resistant"] },
  { id: "tv-1", name: "VisionMax 55 4K TV", category: "tvs", price: 989000, image: "images/download (7).jpg", description: "A vibrant 55-inch 4K smart TV built for immersive streaming, sports, and family entertainment.", specs: ["55-inch 4K UHD", "Smart apps built in", "Dolby audio", "Slim bezel design"] },
  { id: "tv-2", name: "CinemaCore 65", category: "tvs", price: 1549000, image: "images/The Samsung UE49RU8005 is cheaper at Amazon, for 589_99 euros (1).jpg", description: "A cinematic large-screen TV with crisp detail, bold color, and smart connectivity features.", specs: ["65-inch 4K display", "HDR support", "Voice control", "Wi-Fi + Bluetooth"] }
];

const currency = new Intl.NumberFormat("en-RW");
const cartKey = "kigali-gadgets-cart";
const themeKey = "kigali-gadgets-theme";
const formatPrice = (price) => `${currency.format(price)} RWF`;
const getCart = () => JSON.parse(localStorage.getItem(cartKey) || "[]");
const saveCart = (cart) => localStorage.setItem(cartKey, JSON.stringify(cart));

function renderProducts(selector, list) {
  const container = document.querySelector(selector);
  if (!container) return;
  container.innerHTML = list.map((product) => `
    <article class="product-card" data-category="${product.category}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge">${product.category}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta"><span class="product-price">${formatPrice(product.price)}</span></div>
        <div class="product-actions">
          <button class="btn btn-secondary preview-btn" type="button" data-id="${product.id}">Preview</button>
          <button class="btn btn-primary add-cart-btn" type="button" data-id="${product.id}">Add to Cart</button>
        </div>
        <div class="product-actions"><a class="btn btn-icon" href="product-details.html?id=${product.id}">View Details</a></div>
      </div>
    </article>
  `).join("");
}

// Persisted cart state is mirrored into every page header and drawer.
function updateCartUI() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((el) => { el.textContent = count; });
  document.querySelectorAll(".cart-total").forEach((el) => { el.textContent = formatPrice(total); });
  const cartItems = document.querySelector(".cart-items");
  if (!cartItems) return;
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-state">Your cart is empty. Add a few devices to get started.</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div><h3>${item.name}</h3><p>${formatPrice(item.price)} x ${item.quantity}</p></div>
      <button type="button" class="remove-cart-item" data-id="${item.id}">Remove</button>
    </article>
  `).join("");
}

function addToCart(productId) {
  const cart = getCart();
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart(cart);
  updateCartUI();
}

function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.id !== productId));
  updateCartUI();
}

function setupCartDrawer() {
  const drawer = document.querySelector(".cart-drawer");
  if (!drawer) return;
  document.querySelectorAll(".cart-button").forEach((button) => button.addEventListener("click", () => drawer.classList.add("open")));
  document.querySelector(".close-cart")?.addEventListener("click", () => drawer.classList.remove("open"));
  drawer.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-cart-item");
    if (removeButton) removeFromCart(removeButton.dataset.id);
  });
}

function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const panel = document.querySelector(".nav-panel");
  if (!toggle || !panel) return;
  toggle.addEventListener("click", () => panel.classList.toggle("open"));
}

function setupTheme() {
  if (localStorage.getItem(themeKey) === "dark") document.body.classList.add("dark-mode");
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      localStorage.setItem(themeKey, document.body.classList.contains("dark-mode") ? "dark" : "light");
    });
  });
}

function setupGreeting() {
  const greeting = document.getElementById("dynamicGreeting");
  if (!greeting) return;
  const hour = new Date().getHours();
  greeting.textContent = hour < 12
    ? "Good morning. Start your day with fresh tech deals at Eric Tech Shop."
    : hour < 18
      ? "Good afternoon. Explore premium electronics picked for Rwanda's modern lifestyle."
      : "Good evening. Relax and browse our latest phones, laptops, and entertainment devices.";
}

function setupLiveTime() {
  const timeElements = document.querySelectorAll(".live-time");
  if (!timeElements.length) return;
  const updateTime = () => {
    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    timeElements.forEach((element) => {
      element.textContent = time;
    });
  };
  updateTime();
  setInterval(updateTime, 1000);
}

// Simple autoplay slider for the home promotions section.
function setupSlider() {
  const slider = document.querySelector("[data-slider]");
  if (!slider) return;
  const slides = [...slider.querySelectorAll(".slide")];
  const dotsContainer = slider.querySelector(".slider-dots");
  let index = 0;
  const showSlide = (newIndex) => {
    slides.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === newIndex));
    dotsContainer.querySelectorAll("button").forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === newIndex));
    index = newIndex;
  };
  slides.forEach((_, dotIndex) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.classList.toggle("active", dotIndex === 0);
    dot.addEventListener("click", () => showSlide(dotIndex));
    dotsContainer.appendChild(dot);
  });
  slider.querySelector(".prev")?.addEventListener("click", () => showSlide((index - 1 + slides.length) % slides.length));
  slider.querySelector(".next")?.addEventListener("click", () => showSlide((index + 1) % slides.length));
  setInterval(() => showSlide((index + 1) % slides.length), 5000);
}

// Product preview modal lets shoppers inspect items without leaving the page.
function setupModal() {
  const backdrop = document.querySelector(".modal-backdrop");
  const modalContent = document.querySelector(".modal-content");
  if (!backdrop || !modalContent) return;
  document.addEventListener("click", (event) => {
    const previewButton = event.target.closest(".preview-btn");
    const addButton = event.target.closest(".add-cart-btn");
    if (addButton) addToCart(addButton.dataset.id);
    if (!previewButton) return;
    const product = products.find((item) => item.id === previewButton.dataset.id);
    if (!product) return;
    modalContent.innerHTML = `
      <div class="modal-preview">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <p class="eyebrow">${product.category}</p>
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <strong class="detail-price">${formatPrice(product.price)}</strong>
          <ul class="spec-list">${product.specs.map((spec) => `<li>${spec}</li>`).join("")}</ul>
          <div class="product-actions">
            <button class="btn btn-primary add-cart-btn" type="button" data-id="${product.id}">Add to Cart</button>
            <a class="btn btn-secondary" href="product-details.html?id=${product.id}">Open Details</a>
          </div>
        </div>
      </div>
    `;
    backdrop.classList.add("open");
  });
  document.querySelector(".close-modal")?.addEventListener("click", () => backdrop.classList.remove("open"));
  backdrop.addEventListener("click", (event) => { if (event.target === backdrop) backdrop.classList.remove("open"); });
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".shop-products .product-card");
  if (!buttons.length || !cards.length) return;
  const applyFilter = (filter) => {
    buttons.forEach((btn) => btn.classList.toggle("active", btn.dataset.filter === filter));
    cards.forEach((card) => {
      card.style.display = filter === "all" || card.dataset.category === filter ? "" : "none";
    });
  };
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      applyFilter(filter);
      if (filter === "all") history.replaceState(null, "", "products.html");
      else history.replaceState(null, "", `#${filter}`);
    });
  });
  const hashFilter = window.location.hash.replace("#", "");
  if (hashFilter && [...buttons].some((btn) => btn.dataset.filter === hashFilter)) applyFilter(hashFilter);
}

function setupProductDetail() {
  const wrapper = document.getElementById("productDetail");
  if (!wrapper) return;
  const productId = new URLSearchParams(window.location.search).get("id") || products[0].id;
  const product = products.find((item) => item.id === productId) || products[0];
  wrapper.innerHTML = `
    <div class="detail-media"><img src="${product.image}" alt="${product.name}"></div>
    <article class="detail-info">
      <p class="eyebrow">${product.category}</p>
      <h1>${product.name}</h1>
      <p>${product.description}</p>
      <strong class="detail-price">${formatPrice(product.price)}</strong>
      <ul class="spec-list">${product.specs.map((spec) => `<li>${spec}</li>`).join("")}</ul>
      <div class="product-actions">
        <button class="btn btn-primary add-cart-btn" type="button" data-id="${product.id}">Add to Cart</button>
        <button class="btn btn-secondary preview-btn" type="button" data-id="${product.id}">Quick Preview</button>
      </div>
    </article>
  `;
  renderProducts(".related-products", products.filter((item) => item.id !== product.id).slice(0, 4));
}

// Front-end validation keeps the contact form user-friendly without a backend.
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const fields = ["name", "email", "message"];
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;
    fields.forEach((fieldName) => {
      const field = form.elements[fieldName];
      const error = field.nextElementSibling;
      error.textContent = "";
      if (!field.value.trim()) {
        error.textContent = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required.`;
        isValid = false;
      } else if (fieldName === "email" && !/^\S+@\S+\.\S+$/.test(field.value.trim())) {
        error.textContent = "Enter a valid email address.";
        isValid = false;
      } else if (fieldName === "message" && field.value.trim().length < 10) {
        error.textContent = "Message should be at least 10 characters.";
        isValid = false;
      }
    });
    if (!isValid) {
      status.textContent = "Please correct the highlighted fields and try again.";
      status.style.color = "#e5484d";
      return;
    }
    status.textContent = "Thank you. Your message has been sent successfully.";
    status.style.color = "#16a34a";
    form.reset();
  });
}

function setupCheckoutNotice() {
  document.querySelector(".checkout-btn")?.addEventListener("click", () => {
    alert("This is a front-end demo cart. You can continue building a real checkout flow from here.");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts(".featured-products", products.slice(0, 4));
  renderProducts(".shop-products", products);
  setupProductDetail();
  setupMenu();
  setupTheme();
  setupGreeting();
  setupLiveTime();
  setupSlider();
  setupModal();
  setupCartDrawer();
  setupFilters();
  setupContactForm();
  setupCheckoutNotice();
  updateCartUI();
});
