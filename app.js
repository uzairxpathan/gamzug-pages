"use strict";

const icons = {
  camera: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="m8 6 2-3h4l2 3"/><circle cx="12" cy="13" r="3"/>',
  printer: '<path d="M6 8V3h12v5m0 8h3v-5a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v5h3"/><rect x="6" y="13" width="12" height="8"/><path d="M17 11h1"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  user: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20v-1.8a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V20"/>',
  bag: '<path d="M5 8h14l1.2 13H3.8L5 8Z"/><path d="M9 9V6a3 3 0 1 1 6 0v3"/>',
  heart: '<path d="M20.8 5.6a4.9 4.9 0 0 0-6.9 0L12 7.5l-1.9-1.9a4.9 4.9 0 0 0-6.9 6.9l1.9 1.9L12 21l6.9-6.6 1.9-1.9a4.9 4.9 0 0 0 0-6.9Z"/>',
  check: '<path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="10" opacity=".45"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
  cash: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.1m12 0h.1"/>',
  card: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M3 10h18M6 15h3"/>',
  bolt: '<path d="M13 2 5 14h6l-1 8 9-12h-6l1-8Z"/>',
  bank: '<path d="m3 8 9-5 9 5H3Zm0 12h18M6 9v7m6-7v7m6-7v7"/>',
  wallet: '<path d="M19 7V5H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7m18 7h-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l3 2"/>',
  headphones: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3.5" y="12" width="4" height="8" rx="1.5"/><rect x="16.5" y="12" width="4" height="8" rx="1.5"/>',
  speaker: '<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="7.5" r="1"/><circle cx="12" cy="15" r="3.5"/>',
  keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.1m3 0h.1m3 0h.1m3 0h.1m3 0h.1M6 14h.1m3 0h6m3 0h.1"/>',
  mouse: '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4"/>',
  drive: '<rect x="3" y="7" width="18" height="10" rx="3"/><path d="M7 13h.1m4 0h.1m4 0h2"/>',
  book: '<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/>',
  game: '<path d="M8 7h8c3 0 4 2 5 6 1 4 0 5-2 5l-4-3H9l-4 3c-2 0-3-1-2-5 1-4 2-6 5-6Zm-1 4h4M9 9v4m7-2h.1m2 1h.1"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M6 11a6 6 0 0 0 12 0m-6 6v4m-4 0h8"/>',
  plug: '<path d="M7 9h10v3a5 5 0 0 1-10 0V9Zm2-5v5m6-5v5m-3 8v4"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 5h4m-3 14h2"/>',
  cup: '<path d="M5 8h13l-1 12H6L5 8Zm-1 0h15m-12-4h9l2 4"/>',
  backpack: '<rect x="5" y="5" width="14" height="16" rx="4"/><path d="M9 5V3h6v2m-7 9h8v4H8z"/>',
  mat: '<path d="M8 5h9a4 4 0 0 1 4 4v8H7m1-12a5 5 0 1 0 0 10h13M8 9a1 1 0 1 0 0 2"/>'
};

function icon(name) {
  return '<svg class="icon ' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
}

const main = document.querySelector("#main");
const search = document.querySelector("#query");
const dialog = document.querySelector("#shop-dialog");
const toast = document.querySelector("#toast");
const themeMenu = document.querySelector("#theme-menu");
const productById = new Map(catalog.map(product => [product.id, product]));
const brandById = new Map(phoneBrands.map(brand => [brand.id, brand]));
const searchable = catalog.map(product => [product, normalize([product.name, product.brand, product.department, product.type, product.description, ...(product.retailers?.map(([name]) => name) ?? [])].join(" "))]);
const money = new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR", maximumFractionDigits:0});
const number = new Intl.NumberFormat("en-IN");
const pageSize = 12;
const state = {department:departments[0], source:"all", order:"featured", query:"", page:1};
const themes = {midnight:"#090f1b", aurora:"#130e20", alien:"#061411", daylight:"#edf3f7"};
const paymentMethods = {
  cod:["Cash on delivery", "cash"],
  upi:["UPI", "bolt"],
  card:["Credit or debit card", "card"],
  banking:["Net banking", "bank"],
  wallet:["Digital wallet", "wallet"],
  installment:["EMI or pay later", "clock"]
};
const gateways = ["Razorpay", "Cashfree Payments", "PayU", "PhonePe Payment Gateway", "CCAvenue", "BillDesk", "Stripe", "PayPal"];
const addresses = {
  surat:["Demo address · Surat, Gujarat", "Gamzug Demo · 100 Preview Lane · Surat, Gujarat 395001"],
  vadodara:["Demo address · Vadodara, Gujarat", "Gamzug Demo · 200 Preview Lane · Vadodara, Gujarat 390001"]
};
const storageKeys = {cart:"gamzug:cart", saved:"gamzug:wishlist", theme:"gamzug:theme", session:"gamzug:demo-session"};
let cart = readCart();
let wishlist = readWishlist();
let demoSignedIn = readStorage("sessionStorage", storageKeys.session) === true;
let receipt = null;
let toastTimer;
let dialogKind = "";
let visiblePath = "";
let showCatalogOnRoute = false;
let pendingSignIn = false;
let currentTheme = "midnight";

function readStorage(store, key) {
  try { return JSON.parse(window[store].getItem(key)); } catch { return null; }
}

function writeStorage(store, key, value) {
  try { window[store].setItem(key, JSON.stringify(value)); } catch { /* This tab can still use its in-memory state. */ }
}

function readCart() {
  const data = readStorage("localStorage", storageKeys.cart);
  return new Map(Object.entries(data ?? {}).filter(([id, quantity]) => productById.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= 9));
}

function readWishlist() {
  const data = readStorage("localStorage", storageKeys.saved);
  return new Set(Array.isArray(data) ? data.filter(id => productById.has(id)) : []);
}

function hasCheckoutSession() {
  return demoSignedIn;
}

function updateAccountViews() {
  updateHeader();
  if (dialogKind === "cart" && dialog.open) renderCart();
  if (getPath() === "/checkout") renderCheckout();
  else if (getPath() === "/checkout/complete") renderReceipt();
}

function notify(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toastTimer = window.setTimeout(() => { toast.textContent = ""; }, 3000);
}

function setTheme(theme) {
  currentTheme = Object.hasOwn(themes, theme) ? theme : "midnight";
  document.documentElement.dataset.theme = currentTheme;
  document.querySelector('meta[name="theme-color"]').content = themes[currentTheme];
  document.querySelectorAll("[data-theme-choice]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === currentTheme));
  });
}

function updateHeader() {
  const count = Array.from(cart.values()).reduce((total, quantity) => total + quantity, 0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-control").setAttribute("aria-label", "Cart, " + count + (count === 1 ? " item" : " items"));
  document.querySelector("#wishlist-control").setAttribute("aria-label", "Wishlist, " + wishlist.size + (wishlist.size === 1 ? " item" : " items"));
  const label = demoSignedIn ? "Demo account" : "Demo sign-in";
  document.querySelector("#account-label").textContent = label;
  document.querySelector("#account-control").setAttribute("aria-label", label);
}

function getPath() {
  const hash = location.hash.slice(1);
  return hash.startsWith("/") ? hash : "/";
}

function phoneBrandFor(path = getPath()) {
  if (path === "/phones") return "all";
  if (!path.startsWith("/phones/")) return null;
  const brand = path.slice("/phones/".length);
  return brandById.has(brand) ? brand : null;
}

function go(path) {
  if (getPath() === path) return;
  location.hash = path;
}

function normalize(value) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[character]));
}

function pathFor(product) {
  return "#/product/" + product.id;
}

function imageFor(product, compact = false) {
  if (product.image) {
    const display = product.imageKind === "manufacturer" ? " manufacturer" : product.imageKind === "sample" ? " sample-photo" : "";
    return '<span class="art photo' + display + '" data-finish="' + (product.finish ?? "") + '"><img src="./assets/' + product.image + '.webp" width="512" height="512" loading="' + (compact ? "eager" : "lazy") + '" alt=""></span>';
  }
  if (product.cover) {
    return '<span class="art"><span class="book-cover ' + product.cover + '"><strong>' + escapeHtml(product.name) + '</strong><small>' + escapeHtml(product.brand) + '</small></span></span>';
  }
  return '<span class="art" data-finish="' + (product.finish ?? "ink") + '">' + icon(product.symbol ?? "bag") + '</span>';
}

function badgeFor(product) {
  if (!product.source) return '<span class="badge sample">Sample listing</span>';
  if (product.sourceType === "retailer-feed") return '<span class="badge">Retailer-linked</span>';
  return '<span class="badge">' + icon("check") + 'Verified ' + (product.department === "Books" ? "details" : "specs") + "</span>";
}

function savedButton(product, card) {
  const saved = wishlist.has(product.id);
  return '<button type="button" class="' + (card ? "icon-button card-heart" : "button ghost saved-action") + '" data-action="save" data-id="' + product.id + '" aria-pressed="' + saved + '" aria-label="' + (saved ? "Remove from wishlist: " : "Add to wishlist: ") + escapeHtml(product.name) + '">' + icon("heart") + (card ? "" : (saved ? "Saved to wishlist" : "Save to wishlist")) + "</button>";
}

function productCard(product) {
  return '<article class="product-card"><a class="card-image" href="' + pathFor(product) + '" aria-label="View ' + escapeHtml(product.name) + '">' + imageFor(product) + '</a><span class="card-badge">' + badgeFor(product) + '</span>' + savedButton(product, true) +
    '<div class="card-copy"><p class="card-category">' + escapeHtml(product.department) + '</p><h3 class="card-title"><a href="' + pathFor(product) + '">' + escapeHtml(product.name) + '</a></h3><p class="card-type">' + escapeHtml(product.type) + '</p><div class="card-bottom"><span class="price">' + money.format(product.price) + '</span><button type="button" class="button secondary" data-action="add" data-id="' + product.id + '" aria-label="Add ' + escapeHtml(product.name) + ' to cart">' + icon("plus") + 'Add</button></div></div></article>';
}

function browseEmpty(title, message, controls) {
  return '<div class="empty"><h2>' + title + '</h2><p>' + message + '</p>' + controls + '</div>';
}

function browseButton(label = "Browse products") {
  return '<a href="#/" class="button primary" data-action="browse">' + label + '</a>';
}

function selectWrap(control) {
  return '<label class="select">' + control + '<span aria-hidden="true">' + icon("chevron") + '</span></label>';
}

function mobileBrandShelf(selected) {
  const link = ({id, name, logo}) => {
    const path = id === "all" ? "#/phones" : "#/phones/" + id;
    const mark = id === "all" ? icon("phone") : '<img src="./assets/brands/' + logo + '" alt="" width="36" height="28">';
    return '<a href="' + path + '" class="brand-link" data-action="phone-brand" data-brand="' + id + '"' +
      (selected === id ? ' aria-current="page"' : "") + '><span class="brand-disc" aria-hidden="true">' + mark + '</span><span>' + escapeHtml(name) + '</span></a>';
  };
  return '<section class="phone-shelf frame' + (selected ? ' phone-shelf-page' : '') + '" aria-label="Shop phones by brand">' +
    (selected ? "" : '<div class="phone-shelf-heading"><h2>Mobile phones</h2><p>Shop by brand</p></div>') +
    '<nav class="phone-brands" aria-label="Phone brands">' + [{id:"all",name:"All phones"}, ...phoneBrands].map(link).join("") + '</nav></section>';
}

function renderCatalog(brand = null) {
  const phoneTitle = brand === "all" ? "All mobile phones" : brand ? brandById.get(brand).name + " phones" : "";
  const hero = '<section class="hero frame" aria-labelledby="hero-title">' +
    '<img class="hero-image" src="./assets/hero-headphones.webp" width="1750" height="825" fetchpriority="high" alt="">' +
    '<div class="hero-copy"><p class="eyebrow">The Gamzug edit</p><h1 id="hero-title">Upgrade your<br><span>everyday.</span></h1><p>Premium tech for better sound, smarter work and a cleaner setup.</p><div class="hero-actions"><button type="button" class="button primary" data-action="browse">Explore products</button><a href="#/phones" class="button hero-secondary" data-action="phone-brand" data-brand="all">Shop phones</a></div></div>' +
    '<a class="hero-feature" href="#/product/sony-wh-1000xm6"><small>Featured audio</small><strong>Sony WH-1000XM6</strong></a></section>';
  const heading = brand ? '<h1 class="page-heading" id="collection-title">' + escapeHtml(phoneTitle) + '</h1>' :
    '<h2 id="collection-title">The collection</h2><p>Explore electronics, books and everyday gear.</p>';
  main.innerHTML = (brand ? "" : hero) + mobileBrandShelf(brand) +
    '<section class="collection frame' + (brand ? ' phone-collection' : '') + '" id="collection" aria-labelledby="collection-title"><div class="collection-heading"><div>' + heading + '</div><p class="collection-label">Prices in INR · Storefront preview</p></div>' +
    '<div class="filters"><div class="categories" role="group" aria-label="Product categories">' + departments.map(department => '<button class="chip" type="button" data-action="category" data-department="' + escapeHtml(department) + '">' + escapeHtml(department) + '</button>').join("") + '</div>' +
    '<div class="catalog-tools">' + selectWrap('<span class="sr-only">Listing source</span><select id="source-filter"><option value="all">All listings</option><option value="verified">Verified listings</option><option value="amazon">Amazon-linked</option><option value="flipkart">Flipkart-linked</option><option value="samples">Sample listings</option></select>') +
    selectWrap('<span class="sr-only">Sort products</span><select id="sort-filter"><option value="featured">Featured</option><option value="price-asc">Price: Low to high</option><option value="price-desc">Price: High to low</option><option value="name">Name: A to Z</option></select>') + '</div></div>' +
    '<p class="catalog-count" id="catalog-count" role="status"></p><div id="product-results"></div><div id="catalog-pages"></div><p class="note">Verified product details include source links. Sample listings feature illustrative images.</p></section>';
  document.querySelector("#source-filter").value = state.source;
  document.querySelector("#sort-filter").value = state.order;
  updateCatalog();
  const activeBrand = main.querySelector('.brand-link[aria-current="page"]');
  if (activeBrand) window.requestAnimationFrame(() => {
    if (!activeBrand.isConnected) return;
    const rail = activeBrand.parentElement;
    rail.scrollLeft += activeBrand.getBoundingClientRect().left - rail.getBoundingClientRect().left -
      (rail.clientWidth - activeBrand.offsetWidth) / 2;
  });
}

function matchingSource(product) {
  switch (state.source) {
    case "verified": return Boolean(product.source) && product.sourceType !== "retailer-feed";
    case "samples": return !product.source;
    case "amazon": return product.retailers?.some(([name]) => name === "Amazon India");
    case "flipkart": return product.retailers?.some(([name]) => name === "Flipkart");
    default: return true;
  }
}

function updateCatalog() {
  const result = document.querySelector("#product-results");
  if (!result) return;
  const terms = normalize(state.query).split(/\s+/).filter(Boolean);
  const brand = phoneBrandFor();
  const products = searchable.filter(([product, label]) => (state.department === departments[0] || product.department === state.department) &&
    (!brand || brand === "all" || product.brandId === brand) &&
    matchingSource(product) && terms.every(term => label.includes(term))).map(([product]) => product);
  if (state.order === "price-asc") products.sort((a, b) => a.price - b.price);
  if (state.order === "price-desc") products.sort((a, b) => b.price - a.price);
  if (state.order === "name") products.sort((a, b) => a.name.localeCompare(b.name, "en-IN"));
  const pages = Math.max(1, Math.ceil(products.length / pageSize));
  state.page = Math.min(state.page, pages);
  const start = (state.page - 1) * pageSize;
  const visible = products.slice(start, start + pageSize);
  document.querySelectorAll("[data-action=category]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.department === state.department)));
  document.querySelector("#catalog-count").textContent = products.length ? "Showing " + number.format(start + 1) + "–" + number.format(start + visible.length) + " of " + number.format(products.length) + (products.length === 1 ? " product" : " products") : "0 products";
  result.innerHTML = products.length ? '<div class="product-grid">' + visible.map(productCard).join("") + '</div>' :
    browseEmpty("No products found", "Try a different search or clear the filters.", '<button type="button" class="button secondary" data-action="reset">Clear search and filters</button>');
  document.querySelector("#catalog-pages").innerHTML = pages > 1 ? '<nav class="pagination" aria-label="Catalog pages"><button type="button" class="button secondary" data-action="previous"' + (state.page === 1 ? " disabled" : "") + '>Previous</button><span>Page ' + state.page + ' of ' + pages + '</span><button type="button" class="button secondary" data-action="next"' + (state.page === pages ? " disabled" : "") + '>Next</button></nav>' : "";
}

function externalLinks(entries) {
  return '<div class="source-links">' + entries.map(([label, url]) => '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label) + '</a>').join("") + '</div>';
}

function breadcrumb(label, brandId) {
  const store = brandId ? '<a href="#/phones/' + brandId + '" data-action="phone-brand" data-brand="' + brandId + '">' + escapeHtml(brandById.get(brandId).name) + ' phones</a>' :
    '<a href="#/" data-action="browse">Collection</a>';
  return '<div class="breadcrumb">' + store + '<span aria-hidden="true">/</span><span>' + escapeHtml(label) + '</span></div>';
}

function renderProduct(product) {
  const specifications = product.source ? '<div class="info-box"><h2>' + (product.department === "Books" ? "Book details" : "Specifications") + '</h2><dl class="specs">' + product.specs.map(([key, value]) => '<div><dt>' + escapeHtml(key) + '</dt><dd>' + escapeHtml(value) + '</dd></div>').join("") + '</dl>' + externalLinks([product.source, product.extraSource].filter(Boolean)) + (product.retailers ? '<div class="retailers"><h2>Retailer references</h2>' + externalLinks(product.retailers) + '</div>' : "") + '</div>' :
    '<div class="info-box"><h2>Gamzug sample listing</h2><p>Fictional product created for the storefront demonstration.</p></div>';
  const imageNote = product.imageKind === "manufacturer" ? "Manufacturer product image." :
    product.imageKind === "sample" ? "Sample image for this product family." : product.cover ? "Illustrative cover." : "Illustrative product image.";
  const imageDescription = product.imageCredit ? externalLinks([product.imageCredit]) : '<p class="note">' + imageNote + '</p>';
  main.innerHTML = '<section class="page frame">' + breadcrumb(product.brandId ? product.name : product.department, product.brandId) + '<div class="detail-layout">' +
    '<div class="detail-media">' + imageFor(product, true) + imageDescription + '</div>' +
    '<div class="detail-copy">' + badgeFor(product) + '<h1 class="page-heading">' + escapeHtml(product.name) +
    '</h1><p class="product-description">' + escapeHtml(product.description) + '</p><p>Gamzug demo price</p><div class="price detail-price">' + money.format(product.price) + '</div>' +
    '<div class="detail-actions"><button type="button" class="button primary" data-action="add" data-id="' + product.id + '">' + icon("bag") + 'Add to cart</button>' + savedButton(product, false) + '</div>' + specifications + '</div></div></section>';
}

function renderWishlist() {
  const products = Array.from(wishlist, id => productById.get(id));
  main.innerHTML = '<section class="page frame">' + breadcrumb("Wishlist") + '<div class="list-title"><h1 class="page-heading" tabindex="-1">Your wishlist</h1><p>' + products.length + (products.length === 1 ? " saved product" : " saved products") + '</p></div>' +
    (products.length ? '<div class="product-grid">' + products.map(productCard).join("") + '</div>' : browseEmpty("Your wishlist is empty", "Select a heart to save something for later.", browseButton())) + '</section>';
}

function cartTotal() {
  return Array.from(cart, ([id, quantity]) => productById.get(id).price * quantity).reduce((sum, value) => sum + value, 0);
}

function updateQuantity(id, quantity) {
  if (!productById.has(id) || !Number.isInteger(quantity) || quantity < 0 || quantity > 9) return false;
  if (quantity === 0) cart.delete(id);
  else cart.set(id, quantity);
  writeStorage("localStorage", storageKeys.cart, Object.fromEntries(cart));
  updateHeader();
  return true;
}

function changeSaved(id, button) {
  if (!productById.has(id)) return;
  const product = productById.get(id);
  const removed = wishlist.delete(id);
  if (!removed) wishlist.add(id);
  writeStorage("localStorage", storageKeys.saved, Array.from(wishlist));
  updateHeader();
  if (getPath() === "/wishlist") {
    renderWishlist();
    (main.querySelector("[data-action=save]") ?? main.querySelector("[data-action=browse]"))?.focus();
  } else {
    button.outerHTML = savedButton(product, button.classList.contains("card-heart"));
    main.querySelector('[data-action="save"][data-id="' + id + '"]')?.focus();
  }
  notify(removed ? "Removed from your wishlist." : "Saved to your wishlist.");
}

function dialogHeading(title) {
  return '<div class="dialog-heading"><h2 id="dialog-title">' + title + '</h2><button type="button" class="icon-button" data-action="close" autofocus aria-label="Close">' + icon("close") + '</button></div>';
}

function renderCart() {
  const canCheckout = hasCheckoutSession();
  const rows = Array.from(cart, ([id, quantity]) => {
    const product = productById.get(id);
    const name = escapeHtml(product.name);
    return '<li class="cart-line">' + imageFor(product, true) + '<div><a href="' + pathFor(product) + '">' + name + '</a><div class="quantity">' +
      '<button type="button" data-action="less" data-id="' + id + '" aria-label="Decrease quantity of ' + name + '">' + icon("minus") + '</button><span aria-label="Quantity">' + quantity + '</span>' +
      '<button type="button" data-action="more" data-id="' + id + '" aria-label="Increase quantity of ' + name + '"' + (quantity === 9 ? " disabled" : "") + '>' + icon("plus") + '</button><button type="button" class="remove" data-action="remove" data-id="' + id + '" aria-label="Remove ' + name + ' from cart">Remove</button></div></div><span class="price">' + money.format(product.price * quantity) + '</span></li>';
  }).join("");
  dialog.innerHTML = '<div class="dialog-content">' + dialogHeading("Your cart") +
    (cart.size ? '<ul class="cart-list">' + rows + '</ul><div class="cart-summary"><div class="total"><span>Subtotal</span><strong>' + money.format(cartTotal()) + '</strong></div><p class="dialog-note">' + (canCheckout ? "Choose a simulated payment method at checkout." : "Sign in before continuing to checkout.") + '</p><button type="button" class="button primary" data-action="checkout">' + (canCheckout ? "Continue to checkout" : "Sign in to check out") + '</button></div>' :
      '<p>Your cart is empty.</p><button type="button" class="button secondary" data-action="browse">Continue shopping</button>') + '</div>';
}

function openCart() {
  dialogKind = "cart";
  dialog.className = "drawer";
  renderCart();
  if (!dialog.open) dialog.showModal();
}

function openAccount(forCheckout = false) {
  dialogKind = "account";
  pendingSignIn = forCheckout;
  dialog.className = "";
  const title = demoSignedIn ? "Your demo account" : "Gamzug demo sign-in";
  const account = demoSignedIn ?
    '<p>This tab has an active demo shopper session.</p><button type="button" class="button secondary" data-action="sign-out">End demo session</button>' :
    '<p>Start a demo shopper session to try checkout.</p><button type="button" class="button primary" data-action="demo-sign-in">Continue as demo shopper</button>';
  dialog.innerHTML = '<div class="dialog-content">' + dialogHeading(title) + account + '</div>';
  if (!dialog.open) dialog.showModal();
  else dialog.querySelector('[data-action="close"]').focus();
}

function checkoutGuard() {
  if (!cart.size) {
    main.innerHTML = '<section class="page frame">' + breadcrumb("Checkout") + '<h1 class="page-heading list-title">Gamzug checkout</h1>' +
      browseEmpty("Your cart is empty", "Add a product to try checkout.", browseButton()) + '</section>';
    return false;
  }
  if (!hasCheckoutSession()) {
    const gate = browseEmpty("Sign in to check out", "Start a demo shopper session to continue.", '<button type="button" class="button primary" data-action="checkout">' + icon("lock") + 'Demo sign-in</button>');
    main.innerHTML = '<section class="page frame">' + breadcrumb("Checkout") + '<h1 class="page-heading list-title">Gamzug checkout</h1>' +
      gate + '</section>';
    return false;
  }
  return true;
}

function renderCheckout() {
  if (!checkoutGuard()) return;
  const methodInputs = Object.entries(paymentMethods).map(([id, [label, symbol]]) => '<label class="payment-choice"><input type="radio" name="payment" value="' + id + '"' + (id === "cod" ? " checked" : "") + ' required>' + icon(symbol) + '<span>' + label + '</span></label>').join("");
  const addressOptions = Object.entries(addresses).map(([value, [label]]) => '<option value="' + value + '">' + label + '</option>').join("");
  const gatewayOptions = gateways.map(gateway => '<option>' + escapeHtml(gateway) + '</option>').join("");
  const contents = Array.from(cart, ([id, quantity]) => {
    const product = productById.get(id);
    return '<li><span>' + quantity + ' × ' + escapeHtml(product.name) + '</span><strong>' + money.format(product.price * quantity) + '</strong></li>';
  }).join("");
  main.innerHTML = '<section class="page frame">' + breadcrumb("Checkout") + '<h1 class="page-heading">Gamzug checkout</h1><p>Demo shopper session</p>' +
    '<div class="checkout-grid"><form id="checkout-form" class="checkout-form" autocomplete="off"><p class="checkout-notice">Use a sample delivery address and preview a payment method. No payment or order is sent.</p>' +
    '<fieldset><legend>Sample delivery address</legend>' + selectWrap('<span class="sr-only">Delivery address</span><select id="shipping" required name="shipping">' + addressOptions + '</select>') + '<p class="dialog-note" id="sample-address">' + addresses.surat[1] + '</p></fieldset>' +
    '<fieldset><legend>Payment method · simulation</legend><div class="payment-list">' + methodInputs + '</div></fieldset>' +
    '<fieldset id="gateway-field" hidden><legend>Gateway simulator</legend>' + selectWrap('<span class="sr-only">Demo payment gateway</span><select name="gateway" id="gateway" disabled>' + gatewayOptions + '</select>') + '<p class="dialog-note">Every gateway above is a local simulation.</p></fieldset>' +
    '<button type="submit" class="button primary" id="confirm-demo">Simulate cash-on-delivery order</button></form><aside class="basket-panel"><h2>Order preview</h2><ul class="summary-lines">' + contents + '</ul><div class="total"><span>Demo total</span><strong>' + money.format(cartTotal()) + '</strong></div><button type="button" class="button secondary" data-action="cart">Edit cart</button></aside></div></section>';
}

function renderReceipt() {
  if (!receipt || !hasCheckoutSession()) {
    main.innerHTML = '<section class="page frame">' + breadcrumb("Checkout") + browseEmpty("No demo confirmation", "Complete a checkout simulation to get a confirmation.", browseButton()) + '</section>';
    return;
  }
  const [payment] = paymentMethods[receipt.method];
  main.innerHTML = '<section class="page frame">' + breadcrumb("Confirmation") + '<h1 class="page-heading">Demo checkout complete</h1>' +
    '<div class="empty confirmation">' + icon("check") + '<p>No real order was placed and no payment was taken.</p><ul><li>' + escapeHtml(payment) + '</li>' +
    (receipt.gateway ? '<li>' + escapeHtml(receipt.gateway) + ' simulator</li>' : "") + '<li>Demo total: ' + money.format(receipt.total) + '</li><li>' + escapeHtml(addresses[receipt.address][0]) + '</li></ul>' + browseButton("Continue shopping") + '</div></section>';
}

function scrollToCatalog() {
  document.querySelector("#collection")?.scrollIntoView({block:"start"});
}

function renderRoute(moveFocus = true) {
  const path = getPath();
  const previous = visiblePath;
  const brand = phoneBrandFor(path);
  if (dialog.open && path !== previous) dialog.close();
  visiblePath = path;
  if (path === "/") {
    if (state.department === phoneDepartment) state.department = departments[0];
    document.title = "Gamzug | Premium tech";
    renderCatalog();
  } else if (brand) {
    state.department = phoneDepartment;
    state.page = 1;
    document.title = (brand === "all" ? "All mobile phones" : brandById.get(brand).name + " phones") + " | Gamzug";
    renderCatalog(brand);
  } else if (path === "/wishlist") {
    document.title = "Wishlist | Gamzug";
    renderWishlist();
  } else if (path === "/checkout") {
    document.title = "Checkout | Gamzug";
    renderCheckout();
  } else if (path === "/checkout/complete") {
    document.title = "Demo confirmation | Gamzug";
    renderReceipt();
  } else {
    const product = path.startsWith("/product/") ? productById.get(path.slice("/product/".length)) : null;
    if (product) {
      document.title = product.name + " | Gamzug";
      renderProduct(product);
    } else {
      document.title = "Page unavailable | Gamzug";
      main.innerHTML = '<section class="page frame"><h1 class="page-heading list-title">Page unavailable</h1>' + browseEmpty("Explore Gamzug", "This page could not be found.", browseButton()) + '</section>';
    }
  }
  if (!moveFocus || path === previous) return;
  if (path === "/" && showCatalogOnRoute) {
    showCatalogOnRoute = false;
    scrollToCatalog();
    if (document.activeElement !== search) {
      const title = document.querySelector("#collection-title");
      title.setAttribute("tabindex", "-1");
      title.focus({preventScroll:true});
    }
  } else {
    window.scrollTo({top:0, behavior:"instant"});
    main.focus({preventScroll:true});
  }
}

function browse() {
  if (dialog.open) dialog.close();
  if (getPath() === "/") {
    scrollToCatalog();
    return;
  }
  showCatalogOnRoute = true;
  go("/");
}

function applySearch(submit = false) {
  state.query = search.value.trim();
  state.page = 1;
  if (getPath() !== "/" && !phoneBrandFor()) browse();
  else {
    updateCatalog();
    if (submit) scrollToCatalog();
  }
}

function updateCartInView(id, action) {
  const quantity = cart.get(id) ?? 0;
  if (!updateQuantity(id, action === "remove" ? 0 : quantity + (action === "more" ? 1 : -1))) return;
  if (getPath() === "/checkout") renderCheckout();
  renderCart();
  (dialog.querySelector('[data-action="' + action + '"][data-id="' + id + '"]:not(:disabled)') ??
    dialog.querySelector("[data-action=checkout]") ?? dialog.querySelector("[data-action=close]"))?.focus();
}

document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });
document.querySelector(".search-icon").innerHTML = icon("search");
setTheme(readStorage("localStorage", storageKeys.theme));
updateHeader();
renderRoute(false);

document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  main.focus({preventScroll:true});
  main.scrollIntoView({block:"start"});
});

window.addEventListener("hashchange", () => renderRoute());
window.addEventListener("storage", event => {
  if (event.key === storageKeys.theme) setTheme(readStorage("localStorage", storageKeys.theme));
  if (event.key === storageKeys.cart) {
    cart = readCart();
    if (getPath() === "/checkout") renderCheckout();
    if (dialogKind === "cart" && dialog.open) renderCart();
  }
  if (event.key === storageKeys.saved) {
    wishlist = readWishlist();
    if (getPath() === "/wishlist") renderWishlist();
    else if (getPath() === "/" || phoneBrandFor()) updateCatalog();
    else if (getPath().startsWith("/product/")) renderRoute(false);
  }
  updateHeader();
});

search.addEventListener("input", () => applySearch());
document.querySelector("#search-form").addEventListener("submit", event => {
  event.preventDefault();
  applySearch(true);
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !dialog.open && !event.target.closest("input, select, textarea, [contenteditable]")) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && themeMenu.open) {
    themeMenu.open = false;
    document.querySelector("#theme-control").focus();
  }
});

document.addEventListener("change", event => {
  const control = event.target;
  if (control.id === "source-filter" || control.id === "sort-filter") {
    if (control.id === "source-filter") state.source = control.value;
    else state.order = control.value;
    state.page = 1;
    updateCatalog();
  }
  if (control.id === "shipping") document.querySelector("#sample-address").textContent = addresses[control.value][1];
  if (control.name === "payment") {
    const cash = control.value === "cod";
    document.querySelector("#gateway-field").hidden = cash;
    document.querySelector("#gateway").disabled = cash;
    document.querySelector("#confirm-demo").textContent = cash ? "Simulate cash-on-delivery order" : "Simulate online payment";
  }
});

main.addEventListener("submit", event => {
  if (event.target.id !== "checkout-form") return;
  event.preventDefault();
  if (getPath() !== "/checkout" || !hasCheckoutSession() || !cart.size) {
    renderCheckout();
    return;
  }
  const form = event.target;
  const submit = form.querySelector("#confirm-demo");
  if (submit.disabled) return;
  const details = new FormData(form);
  const method = details.get("payment");
  const address = details.get("shipping");
  const gateway = method === "cod" ? null : details.get("gateway");
  if (!Object.hasOwn(paymentMethods, method) || !Object.hasOwn(addresses, address) || (method !== "cod" && !gateways.includes(gateway))) return;

  submit.disabled = true;
  receipt = {method, address, gateway, total:cartTotal()};
  cart.clear();
  writeStorage("localStorage", storageKeys.cart, {});
  updateHeader();
  go("/checkout/complete");
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action], [data-theme-choice]");
  if (themeMenu.open && !themeMenu.contains(event.target)) themeMenu.open = false;
  if (!button) return;
  if (button.dataset.themeChoice) {
    setTheme(button.dataset.themeChoice);
    writeStorage("localStorage", storageKeys.theme, currentTheme);
    themeMenu.open = false;
    document.querySelector("#theme-control").focus();
    return;
  }
  const {action, id} = button.dataset;
  switch (action) {
    case "browse": event.preventDefault(); browse(); break;
    case "account": openAccount(); break;
    case "cart": openCart(); break;
    case "wishlist": go("/wishlist"); break;
    case "close": dialog.close(); break;
    case "save": changeSaved(id, button); break;
    case "phone-brand": {
      event.preventDefault();
      const brand = button.dataset.brand;
      state.query = "";
      state.source = "all";
      state.page = 1;
      search.value = "";
      const destination = brand === "all" ? "/phones" : "/phones/" + brand;
      if (getPath() === destination) {
        document.querySelector("#source-filter").value = state.source;
        updateCatalog();
      } else go(destination);
      break;
    }
    case "category":
      state.department = button.dataset.department;
      state.page = 1;
      if (state.department === phoneDepartment && !phoneBrandFor()) {
        state.source = "all";
        go("/phones");
        break;
      }
      if (state.department !== phoneDepartment && phoneBrandFor()) {
        browse();
        break;
      }
      updateCatalog();
      break;
    case "reset": {
      const brand = phoneBrandFor();
      Object.assign(state, {department:brand ? phoneDepartment : departments[0], source:"all", order:"featured", query:"", page:1});
      search.value = "";
      renderCatalog(brand);
      document.querySelector("[data-action=category]").focus({preventScroll:true});
      break;
    }
    case "previous":
    case "next":
      state.page += action === "next" ? 1 : -1;
      updateCatalog();
      (document.querySelector('[data-action="' + action + '"]:not(:disabled)') ??
        document.querySelector("#catalog-pages button:not(:disabled)"))?.focus({preventScroll:true});
      document.querySelector("#catalog-count").scrollIntoView({block:"start"});
      break;
    case "add":
      if (updateQuantity(id, (cart.get(id) ?? 0) + 1)) notify("Added to your Gamzug cart.");
      else notify("Your cart already contains 9 of this product.");
      break;
    case "less":
    case "more":
    case "remove":
      updateCartInView(id, action);
      break;
    case "checkout":
      if (!cart.size) break;
      if (!hasCheckoutSession()) {
        openAccount(true);
        break;
      }
      if (dialog.open) dialog.close();
      go("/checkout");
      break;
    case "demo-sign-in": {
      const resume = pendingSignIn;
      demoSignedIn = true;
      writeStorage("sessionStorage", storageKeys.session, true);
      dialog.close();
      updateAccountViews();
      if (resume && getPath() !== "/checkout" && cart.size) go("/checkout");
      else notify("Signed in to the Gamzug demo.");
      break;
    }
    case "sign-out": {
      demoSignedIn = false;
      receipt = null;
      writeStorage("sessionStorage", storageKeys.session, false);
      if (button.isConnected && dialog.open) dialog.close();
      updateAccountViews();
      notify("Signed out of Gamzug.");
      break;
    }
  }
});
