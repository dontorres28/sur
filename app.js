/* SUR. storefront logic — catalog, CSS/SVG garment art, cart, drawers.
   Vanilla, no build. Cart persists in localStorage. */

/* ---------- Catalog (from SUR Brand Book §5) ---------- */
const PRODUCTS = [
  { id: "out-01", name: "Featherfinch Shell", dept: "outdoor", ref: "OUT-01", price: 172,
    img: "assets/jacket.webp", imgpos: "center 38%",
    meta: "Washed black, aurora print, full-zip", sil: "hoodie", sizes: ["XS","S","M","L","XL"],
    base: "#17191e", logo: "rgba(242,238,230,0.82)",
    studio: ["#eceae3","#dcd6ca"], wash: [[0,"rgba(150,120,205,0.3)"],[0.5,"rgba(92,122,192,0.18)"],[1,"rgba(92,122,192,0)"]],
    desc: "Featherfinch packable shell in washed black with a full aurora print across the body. Ripstop hood and panels, zip hand pockets and bonded seams. Para el Sur." },

  { id: "clb-01", name: "Everyday Tee", dept: "club", ref: "CLB-01", price: 68,
    img: "assets/everyday-tee.webp",
    meta: "Washed olive, smoke print", sil: "tee", sizes: ["XS","S","M","L","XL"],
    base: "#3d4a31", logo: "rgba(242,238,230,0.85)",
    studio: ["#efece4","#ddd8cc"], wash: [[0,"rgba(214,218,196,0.34)"],[0.45,"rgba(120,135,96,0.16)"],[1,"rgba(120,135,96,0)"]],
    desc: "Garment-dyed everyday staple in a soft washed olive, finished with a low-contrast smoke print. Relaxed, boxy, built to be worn into the ground." },

  { id: "clb-04", name: "Por el Sur Hoodie", dept: "club", ref: "CLB-04", price: 185,
    img: "assets/hoodie.webp",
    meta: "Washed black, ripstop panels", sil: "hoodie", sizes: ["XS","S","M","L","XL"],
    base: "#1b1f26", logo: "rgba(242,238,230,0.82)",
    studio: ["#eceae3","#dcd6ca"], wash: [[0,"rgba(120,132,150,0.26)"],[0.5,"rgba(60,66,76,0.14)"],[1,"rgba(60,66,76,0)"]],
    desc: "Heavyweight washed-black hoodie with ripstop shoulder and side panels. The flagship Club piece, quiet in colour and loud in construction." },

  { id: "prf-02", name: "MothTech Performance Tee", dept: "performance", ref: "PRF-02", price: 92,
    img: "assets/mothtech-tee.png",
    meta: "Black, aurora wash, mesh panels", sil: "tee", sizes: ["XS","S","M","L","XL"],
    base: "#141620", logo: "rgba(242,238,230,0.82)",
    studio: ["#d9dadd","#c7c8cc"], wash: [[0,"rgba(150,120,205,0.36)"],[0.5,"rgba(92,122,192,0.22)"],[1,"rgba(92,122,192,0)"]],
    desc: "Sublimated aurora wash on a lightweight MothTech body with laser-bonded mesh at the back and underarms. Moves fast, dries faster." },

  { id: "prf-05", name: "Training Shorts", dept: "performance", ref: "PRF-05", price: 78,
    img: "assets/training-shorts.webp",
    meta: "Black, smoke print, 2-in-1", sil: "shorts", sizes: ["XS","S","M","L","XL"],
    base: "#16181d", logo: "rgba(242,238,230,0.8)",
    studio: ["#d9dadd","#c7c8cc"], wash: [[0,"rgba(156,162,172,0.24)"],[0.55,"rgba(70,76,86,0.12)"],[1,"rgba(70,76,86,0)"]],
    desc: "Two-in-one training short with a bonded liner and laser-cut vents. Smoke-print shell, zero rattle, nothing to think about once you start." },

  { id: "prf-03", name: "UV Performance LS", dept: "outdoor", ref: "PRF-03", price: 110,
    img: "assets/uv-ls.webp",
    meta: "White, mountain print, UPF 50+", sil: "longsleeve", sizes: ["XS","S","M","L","XL"],
    base: "#e9eaec", logo: "rgba(40,46,54,0.9)", washPos: [0.5, 0.86],
    studio: ["#f1efe9","#e2ddd2"], wash: [[0,"rgba(70,82,100,0.34)"],[0.5,"rgba(110,120,136,0.14)"],[1,"rgba(110,120,136,0)"]],
    desc: "Sun-blocking long sleeve with UPF 50+ and a gradient mountain print rising from the hem. Made for long, bright days above the tree line." },

  { id: "acc-01", name: "Mesh Running Cap", dept: "outdoor", ref: "ACC-01", price: 54,
    img: "assets/running-cap.webp",
    meta: "Washed olive, five-panel, mesh", sil: "cap", sizes: ["One size"],
    base: "#3d4a31", logo: "rgba(242,238,230,0.85)", washPos: [0.5, 0.4],
    studio: ["#efece4","#ddd8cc"], wash: [[0,"rgba(214,218,196,0.32)"],[0.5,"rgba(120,135,96,0.14)"],[1,"rgba(120,135,96,0)"]],
    desc: "Lightweight five-panel running cap in washed olive with full mesh side panels. Packs flat, shrugs off sweat, keeps the sun out of your eyes." },
];

/* ---------- Garment silhouettes (viewBox 200x240) ---------- */
const SIL = {
  tee: { d: ["M78,38 C82,49 118,49 122,38 L140,44 L176,76 L170,86 L150,96 L150,206 L50,206 L50,96 L30,86 L24,76 L60,44 Z"],
         lines: '<path d="M78,38 C82,55 122,55 122,38" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.1"/>' },
  longsleeve: { d: ["M78,38 C82,49 118,49 122,38 L140,44 L172,70 L186,150 L168,156 L150,100 L150,208 L50,208 L50,100 L32,156 L14,150 L28,70 L60,44 Z"],
         lines: '<path d="M78,38 C82,55 122,55 122,38" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="1.1"/>' },
  hoodie: { d: ["M58,70 C56,30 144,30 142,70 L170,92 L154,106 L154,212 L46,212 L46,106 L30,92 Z"],
         extra: '<ellipse cx="100" cy="66" rx="27" ry="15" fill="rgba(0,0,0,0.34)"/>',
         lines: '<path d="M74,150 L80,186 L120,186 L126,150 M92,58 L90,92 M108,58 L110,92" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1.2" stroke-linejoin="round"/>' },
  shorts: { d: ["M44,74 L156,74 L150,154 L112,154 L100,120 L88,154 L50,154 Z"],
         lines: '<path d="M44,88 L156,88" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.2"/>' },
  cap: { d: ["M46,124 C46,64 154,64 154,124 Z","M150,124 C186,124 194,142 150,143 L120,143 C120,133 120,128 117,124 Z"],
         extra: '<circle cx="100" cy="70" r="4" fill="rgba(0,0,0,0.25)"/>',
         lines: '<path d="M100,124 L100,65 M74,122 C76,96 88,78 100,66 M126,122 C124,96 112,78 100,66" fill="none" stroke="rgba(255,255,255,0.13)" stroke-width="1.1"/>' },
};

const MONO_POS = { tee:[100,118,0.62], longsleeve:[100,116,0.6], hoodie:[100,122,0.56], shorts:[118,112,0.4], cap:[100,100,0.42] };

function monogram(color, x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})" opacity="0.6">
    <path d="M-24,9 L-8,-10 L2,2 L15,-13 L26,9" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></g>`;
}

function garment(p, uid) {
  const sil = SIL[p.sil];
  const [cx, cy] = p.washPos || [0.5, 0.42];
  const stops = p.wash.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("");
  const clip = sil.d.map((d) => `<path d="${d}"/>`).join("");
  const outline = sil.d.map((d) => `<path d="${d}" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="1.3" stroke-linejoin="round"/>`).join("");
  const [mx, my, ms] = MONO_POS[p.sil];
  const lightMark = parseInt(p.base.slice(1, 3), 16) < 90; // dark garment -> light outline
  const outlineColor = lightMark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.22)";
  const outline2 = sil.d.map((d) => `<path d="${d}" fill="none" stroke="${outlineColor}" stroke-width="1.3" stroke-linejoin="round"/>`).join("");
  return `<svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${p.name}">
    <defs>
      <linearGradient id="bg-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.studio[0]}"/><stop offset="1" stop-color="${p.studio[1]}"/></linearGradient>
      <radialGradient id="w-${uid}" cx="${cx}" cy="${cy}" r="0.72">${stops}</radialGradient>
      <linearGradient id="sh-${uid}" x1="0" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="rgba(255,255,255,0.12)"/><stop offset="0.55" stop-color="rgba(255,255,255,0)"/></linearGradient>
      <clipPath id="c-${uid}">${clip}</clipPath>
    </defs>
    <rect width="200" height="240" fill="url(#bg-${uid})"/>
    <g clip-path="url(#c-${uid})">
      <rect width="200" height="240" fill="${p.base}"/>
      <rect width="200" height="240" fill="url(#w-${uid})"/>
      <rect width="200" height="240" fill="url(#sh-${uid})"/>
      ${sil.extra || ""}
      ${sil.lines || ""}
    </g>
    ${outline2}
    ${monogram(p.logo, mx, my, ms)}
  </svg>`;
}

function media(p, uid) {
  if (p.img) return `<img class="pimg" src="${p.img}" alt="${p.name}" loading="lazy"${p.imgpos ? ` style="object-position:${p.imgpos}"` : ""}>`;
  return garment(p, uid);
}

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const money = (n) => "$" + n;
const DEPT_LABEL = { outdoor: "Outdoor", performance: "Performance", club: "Club" };
const DEPT_COLOR = { outdoor: "#7ea7c2", performance: "#9fb08f", club: "#d9c7a8" };
let uidSeq = 0;

/* ---------- Grid ---------- */
function productCard(p) {
  const uid = "g" + uidSeq++;
  const el = document.createElement("article");
  el.className = "card";
  el.dataset.dept = p.dept;
  el.innerHTML = `
    <div class="card__media" role="button" tabindex="0" aria-label="View ${p.name}">
      <span class="card__cat">${DEPT_LABEL[p.dept]}</span>
      <span class="card__ref">${p.ref}</span>
      ${media(p, uid)}
      <span class="card__add">Quick view</span>
    </div>
    <div class="card__info">
      <div><h3 class="card__name">${p.name}</h3><p class="card__meta">${p.meta}</p></div>
      <span class="card__price">${money(p.price)}</span>
    </div>`;
  const mediaEl = $(".card__media", el);
  const open = () => openQuickView(p.id);
  mediaEl.addEventListener("click", open);
  mediaEl.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  return el;
}

function renderGrid(filter = "all") {
  const grid = $("#grid");
  grid.innerHTML = "";
  PRODUCTS.filter((p) => filter === "all" || p.dept === filter).forEach((p) => grid.appendChild(productCard(p)));
}

/* Filters */
$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  $$(".chip").forEach((c) => c.setAttribute("aria-selected", String(c === btn)));
  renderGrid(btn.dataset.filter);
});
function $$(s, r = document) { return [...r.querySelectorAll(s)]; }

/* ---------- Cart ---------- */
const STORE = "sur_cart_v1";
let cart = load();
function load() { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; } }
function save() { try { localStorage.setItem(STORE, JSON.stringify(cart)); } catch {} }
function count() { return cart.reduce((n, i) => n + i.qty, 0); }
function subtotal() { return cart.reduce((n, i) => n + i.qty * (PRODUCTS.find((p) => p.id === i.id)?.price || 0), 0); }

function addToCart(id, size, qty = 1) {
  const key = id + "|" + size;
  const found = cart.find((i) => i.key === key);
  if (found) found.qty += qty; else cart.push({ key, id, size, qty });
  save();
  updateBadge();
}
function setQty(key, delta) {
  const i = cart.find((x) => x.key === key);
  if (!i) return;
  i.qty += delta;
  if (i.qty <= 0) cart = cart.filter((x) => x.key !== key);
  save();
  updateBadge();
  renderCart();
}
function removeItem(key) { cart = cart.filter((x) => x.key !== key); save(); updateBadge(); renderCart(); }

function updateBadge() {
  const c = count();
  const el = $("#cartCount");
  el.textContent = c;
  el.dataset.empty = c === 0 ? "true" : "false";
}

/* ---------- Drawer ---------- */
const drawer = $("#drawer"), scrim = $("#scrim");
let lastFocus = null;

function openDrawer(title) {
  $("#drawerTitle").textContent = title;
  lastFocus = document.activeElement;
  scrim.hidden = false; drawer.hidden = false;
  requestAnimationFrame(() => { scrim.classList.add("is-open"); drawer.classList.add("is-open"); });
  document.body.style.overflow = "hidden";
  $("#drawerClose").focus();
}
function closeDrawer() {
  scrim.classList.remove("is-open"); drawer.classList.remove("is-open");
  document.body.style.overflow = "";
  const done = () => { scrim.hidden = true; drawer.hidden = true; drawer.removeEventListener("transitionend", done); };
  drawer.addEventListener("transitionend", done);
  if (lastFocus) lastFocus.focus();
}
$("#drawerClose").addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) closeDrawer(); });

/* ---------- Cart view ---------- */
$("#cartBtn").addEventListener("click", () => { renderCart(); openDrawer("Cart"); });

function renderCart() {
  $("#drawerTitle").textContent = "Cart";
  const body = $("#drawerBody");
  if (!cart.length) {
    body.innerHTML = `<p class="cart-empty">Your cart is empty.<br />Para el Sur awaits.</p>`;
    return;
  }
  const items = cart.map((i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return `<div class="citem">
      <div class="citem__media">${media(p, "c" + uidSeq++)}</div>
      <div>
        <p class="citem__name">${p.name}</p>
        <p class="citem__meta">Size ${i.size} &middot; ${p.ref}</p>
        <div class="qty" role="group" aria-label="Quantity for ${p.name}">
          <button data-dec="${i.key}" aria-label="Decrease">&minus;</button>
          <span>${i.qty}</span>
          <button data-inc="${i.key}" aria-label="Increase">+</button>
        </div>
        <button class="citem__remove" data-rm="${i.key}">Remove</button>
      </div>
      <span class="citem__price">${money(p.price * i.qty)}</span>
    </div>`;
  }).join("");
  body.innerHTML = items + `
    <div class="cart-foot">
      <div class="cart-row"><span>Subtotal</span><span>${money(subtotal())}</span></div>
      <div class="cart-row"><span>Shipping</span><span>Calculated at checkout</span></div>
      <div class="cart-row cart-row--total"><span>Total</span><span>${money(subtotal())}</span></div>
      <button class="btn btn--primary" id="checkout">Checkout</button>
      <p class="cart-note">Demo storefront. No payment is processed.</p>
    </div>`;

  body.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => setQty(b.dataset.inc, 1)));
  body.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => setQty(b.dataset.dec, -1)));
  body.querySelectorAll("[data-rm]").forEach((b) => b.addEventListener("click", () => removeItem(b.dataset.rm)));
  $("#checkout").addEventListener("click", () => {
    body.innerHTML = `<p class="cart-empty">Thanks. This is a demo checkout, so no order was placed.<br /><br />Para el Sur.</p>`;
  });
}

/* ---------- Quick view ---------- */
function openQuickView(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  let size = p.sizes[0];
  const body = $("#drawerBody");
  body.innerHTML = `
    <div class="qv__media">${media(p, "q" + uidSeq++)}</div>
    <p class="qv__cat" style="--qvdept:${DEPT_COLOR[p.dept]}">${DEPT_LABEL[p.dept]} &middot; ${p.ref}</p>
    <h3 class="qv__name">${p.name}</h3>
    <p class="qv__price">${money(p.price)}</p>
    <p class="qv__desc">${p.desc}</p>
    <p class="qv__label">Size</p>
    <div class="qv__sizes" role="group" aria-label="Select size">
      ${p.sizes.map((s, idx) => `<button class="size" data-size="${s}" aria-pressed="${idx === 0}">${s}</button>`).join("")}
    </div>
    <button class="btn btn--primary qv__add" id="qvAdd">Add to cart &middot; ${money(p.price)}</button>`;
  openDrawer("Quick view");

  body.querySelectorAll(".size").forEach((b) => b.addEventListener("click", () => {
    size = b.dataset.size;
    body.querySelectorAll(".size").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
  $("#qvAdd").addEventListener("click", () => { addToCart(p.id, size, 1); renderCart(); });
}

/* ---------- Newsletter ---------- */
$("#joinForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#email"), msg = $("#joinMsg");
  if (!input.validity.valid || !input.value) { msg.style.color = "#e0857a"; msg.textContent = "Enter a valid email to join."; return; }
  msg.style.color = ""; msg.textContent = "You're in. Welcome to el Sur.";
  input.value = "";
});

/* ---------- Init ---------- */
renderGrid();
updateBadge();

/* ponytail: no payment backend — checkout is a demo stub. Wire Stripe/Shopify when going live. */

/* ======================================================================
   Club gate  (section + image reveals are CSS-only; see styles.css)
   ====================================================================== */
const prefersReduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Gate: 8s B&W film with a rolling 0–100% counter, then a lock that
   springs open and turns into a checkmark, then zooms into the store. */
const gate = $("#gate");
const GATE_MS = 8000;
const odoO = $("#odoO"), odoT = $("#odoT"), odoH = $("#odoH"), digH = $("#digH");

/* Odometer: ones roll continuously, tens step up, hundreds reveal at 100 */
function setOdometer(v) {
  if (odoO) odoO.style.transform = `translateY(${-(v % 10)}em)`;
  if (odoT) odoT.style.transform = `translateY(${-Math.floor(v / 10)}em)`;
  if (v >= 100 && digH) { digH.classList.add("on"); odoH.style.transform = "translateY(-1em)"; }
}
function endGate() {
  gate.classList.add("is-zooming");
  document.documentElement.classList.remove("gate-open");
  try { sessionStorage.setItem("sur_entered", "1"); } catch {}
  setTimeout(() => { gate.style.display = "none"; }, prefersReduce ? 200 : 980);
}
function unlock() {
  $("#gateCounter").style.display = "none";
  gate.classList.add("is-locked");                               // lock materializes
  if (prefersReduce) { gate.classList.add("is-unlocked", "is-success"); endGate(); return; }
  setTimeout(() => gate.classList.add("is-unlocked"), 320);      // shackle springs open (overshoot)
  setTimeout(() => gate.classList.add("is-success"), 860);       // lock -> checkmark
  setTimeout(endGate, 1360);                                     // then zoom in
}
function runGate() {
  document.documentElement.classList.add("gate-open");
  const v = $("#gateVideo");
  if (v) v.play().catch(() => {});
  if (prefersReduce) { setOdometer(100); unlock(); return; }
  let start = null;
  const tick = (t) => {
    if (start === null) start = t;
    const p = Math.min(1, (t - start) / GATE_MS);
    setOdometer(p * 100);
    if (p < 1) requestAnimationFrame(tick);
    else { setOdometer(100); setTimeout(unlock, 260); }          // brief hold on 100, then lock
  };
  requestAnimationFrame(tick);
}
let entered = false;
try { entered = !!sessionStorage.getItem("sur_entered"); } catch {}
if (entered) { gate.style.display = "none"; } else { runGate(); }

/* ---------- Smooth inertia scroll (Valerian/Morrow feel) ---------- */
if (!prefersReduce && window.Lenis) {
  const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length > 1) { const el = document.querySelector(id); if (el) { e.preventDefault(); lenis.scrollTo(el); } }
    });
  });
}
