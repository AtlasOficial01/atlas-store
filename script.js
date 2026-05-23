/* ================================================
   ATLAS — INDUMENTARIA PREMIUM
   script.js — Cart, filters, animations, UI
   ================================================ */

'use strict';

/* Force scroll to top on refresh — page always starts at the top */
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

/* ===== PRODUCTS DATA =====
   Para agregar productos: copiá un objeto del array y editá sus valores.
   Imágenes: guardá los archivos en la carpeta /images/
   Categorías disponibles: 'hoodies' | 'remeras' | 'zapatillas'
   ================================================ */
const PRODUCTS = [
  {
    id: 1,
    name: 'Jordan Script Hoodie',
    brand: 'Jordan',
    category: 'hoodies',
    price: 28000,
    color: 'Blanco',
    image: 'images/hoodies/hoodie-jordan-white.jpg',
    gallery: [
      'images/hoodies/hoodie-jordan-white.jpg',
      'images/pantalones/pantalon-nike-blanco.jpg',
      'images/conjuntos/conjunto-4.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nuevo',
    featured: true,
    lastDrop: true
  },
  {
    id: 2,
    name: 'Jordan Jumpman Hoodie',
    brand: 'Jordan',
    category: 'hoodies',
    price: 28000,
    color: 'Negro',
    image: 'images/hoodies/hoodie-jordan-black.jpg',
    gallery: [
      'images/hoodies/hoodie-jordan-black.jpg',
      'images/pantalones/pantalon-nike-air.jpg',
      'images/conjuntos/conjunto-1.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: null,
    featured: true,
    lastDrop: true,
    description: 'La silueta más icónica del catálogo. Jumpman bordado en rojo sobre negro profundo, corte clásico y caída perfecta. La pieza que define el estilo de toda una generación.',
    material: 'Algodón premium 80%',
    colorDetail: 'Negro · Bordado rojo',
    edicion: 'Atemporal'
  },
  {
    id: 3,
    name: 'Nike Swoosh Bicolor',
    brand: 'Nike',
    category: 'hoodies',
    price: 28000,
    color: 'Negro / Blanco',
    image: 'images/hoodies/hoodie-nike-bicolor.jpg',
    gallery: [
      'images/hoodies/hoodie-nike-bicolor.jpg',
      'images/pantalones/pantalon-nike-blanco.jpg',
      'images/conjuntos/conjunto-2.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Exclusivo',
    featured: true
  },
  {
    id: 4,
    name: 'Jordan 23 Vintage',
    brand: 'Jordan',
    category: 'hoodies',
    price: 28000,
    color: 'Negro',
    image: 'images/hoodies/hoodie-jordan-23.jpg',
    gallery: [
      'images/hoodies/hoodie-jordan-23.jpg',
      'images/pantalones/pantalon-jordan-23.jpg',
      'images/conjuntos/conjunto-3.jpg'
    ],
    sizes: ['M', 'L', 'XL'],
    badge: 'Agotándose',
    featured: true
  },
  {
    id: 5,
    name: 'Jordan 23 Jogger',
    brand: 'Jordan',
    category: 'pantalones',
    price: 24000,
    color: 'Negro',
    image: 'images/pantalones/pantalon-jordan-23.jpg',
    gallery: [
      'images/pantalones/pantalon-jordan-23.jpg',
      'images/hoodies/hoodie-jordan-23.jpg',
      'images/conjuntos/conjunto-3.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nuevo',
    featured: true
  },
  {
    id: 6,
    name: 'Nike Swoosh Jogger',
    brand: 'Nike',
    category: 'pantalones',
    price: 24000,
    color: 'Blanco',
    image: 'images/pantalones/pantalon-nike-blanco.jpg',
    gallery: [
      'images/pantalones/pantalon-nike-blanco.jpg',
      'images/hoodies/hoodie-nike-bicolor.jpg',
      'images/conjuntos/conjunto-2.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: null,
    featured: true
  },
  {
    id: 7,
    name: 'Nike Air Jogger',
    brand: 'Nike',
    category: 'pantalones',
    price: 24000,
    color: 'Negro',
    image: 'images/pantalones/pantalon-nike-air.jpg',
    gallery: [
      'images/pantalones/pantalon-nike-air.jpg',
      'images/hoodies/hoodie-jordan-black.jpg',
      'images/conjuntos/conjunto-1.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nuevo',
    featured: true,
    lastDrop: true
  },
  // ===== HOODIES NUEVOS =====
  {
    id: 8,
    name: 'Nike Phantom',
    brand: 'Nike',
    category: 'hoodies',
    price: 28000,
    color: 'Negro',
    image: 'images/hoodies/hoodie-nike-phantom.jpg',
    gallery: [
      'images/hoodies/hoodie-nike-phantom.jpg',
      'images/pantalones/pantalon-nike-tech.jpg',
      'images/conjuntos/conjunto-5.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nuevo',
    featured: true
  },
  {
    id: 9,
    name: 'Jordan Legacy',
    brand: 'Jordan',
    category: 'hoodies',
    price: 28000,
    color: 'Negro',
    image: 'images/hoodies/hoodie-jordan-legacy.jpg',
    gallery: [
      'images/hoodies/hoodie-jordan-legacy.jpg',
      'images/pantalones/pantalon-jordan-court.jpg',
      'images/conjuntos/conjunto-6.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: null,
    featured: true
  },
  {
    id: 10,
    name: 'Nike Eclipse',
    brand: 'Nike',
    category: 'hoodies',
    price: 28000,
    color: 'Negro',
    image: 'images/hoodies/hoodie-nike-eclipse.jpg',
    gallery: [
      'images/hoodies/hoodie-nike-eclipse.jpg',
      'images/pantalones/pantalon-nike-street.jpg',
      'images/conjuntos/conjunto-7.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Exclusivo',
    featured: true
  },
  {
    id: 11,
    name: 'Jordan Heritage',
    brand: 'Jordan',
    category: 'hoodies',
    price: 28000,
    color: 'Negro',
    image: 'images/hoodies/hoodie-jordan-heritage.jpg',
    gallery: [
      'images/hoodies/hoodie-jordan-heritage.jpg',
      'images/pantalones/pantalon-jordan-drop.jpg',
      'images/conjuntos/conjunto-8.jpg'
    ],
    sizes: ['M', 'L', 'XL'],
    badge: 'Agotándose',
    featured: true
  },
  // ===== PANTALONES NUEVOS =====
  {
    id: 12,
    name: 'Nike Tech Jogger',
    brand: 'Nike',
    category: 'pantalones',
    price: 24000,
    color: 'Negro',
    image: 'images/pantalones/pantalon-nike-tech.jpg',
    gallery: [
      'images/pantalones/pantalon-nike-tech.jpg',
      'images/hoodies/hoodie-nike-phantom.jpg',
      'images/conjuntos/conjunto-5.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nuevo',
    featured: true
  },
  {
    id: 13,
    name: 'Jordan Court',
    brand: 'Jordan',
    category: 'pantalones',
    price: 24000,
    color: 'Negro',
    image: 'images/pantalones/pantalon-jordan-court.jpg',
    gallery: [
      'images/pantalones/pantalon-jordan-court.jpg',
      'images/hoodies/hoodie-jordan-legacy.jpg',
      'images/conjuntos/conjunto-6.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nuevo',
    featured: true,
    lastDrop: true
  },
  {
    id: 14,
    name: 'Nike Street Jogger',
    brand: 'Nike',
    category: 'pantalones',
    price: 24000,
    color: 'Negro',
    image: 'images/pantalones/pantalon-nike-street.jpg',
    gallery: [
      'images/pantalones/pantalon-nike-street.jpg',
      'images/hoodies/hoodie-nike-eclipse.jpg',
      'images/conjuntos/conjunto-9.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: null,
    featured: true
  },
  {
    id: 15,
    name: 'Jordan Drop',
    brand: 'Jordan',
    category: 'pantalones',
    price: 24000,
    color: 'Negro',
    image: 'images/pantalones/pantalon-jordan-drop.jpg',
    gallery: [
      'images/pantalones/pantalon-jordan-drop.jpg',
      'images/hoodies/hoodie-jordan-heritage.jpg',
      'images/conjuntos/conjunto-10.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Exclusivo',
    featured: true
  },
  {
    id: 16,
    name: 'Nike Performance',
    brand: 'Nike',
    category: 'pantalones',
    price: 24000,
    color: 'Negro',
    image: 'images/pantalones/pantalon-nike-performance.jpg',
    gallery: [
      'images/pantalones/pantalon-nike-performance.jpg',
      'images/hoodies/hoodie-nike-phantom.jpg',
      'images/conjuntos/conjunto-11.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Nuevo',
    featured: true
  }
];

/* ===== CONJUNTOS / LOOKS DATA =====
   Para editar: cambiá los campos. Las fotos van en images/conjuntos/
   Cada conjunto referencia productos del array PRODUCTS por su id.
   ================================================ */
const CONJUNTOS = [
  {
    id: 1,
    name: 'Mono Bicolor',
    items: 'Buzo negro + Pantalón blanco',
    productIds: [2, 6],
    image: 'images/conjuntos/conjunto-1.jpg',
    badge: 'LOOK'
  },
  {
    id: 2,
    name: 'Orange Touch',
    items: 'Total negro · Bordado naranja',
    productIds: [9, 7],
    image: 'images/conjuntos/conjunto-2.jpg',
    badge: 'LOOK'
  },
  {
    id: 3,
    name: 'Pure White',
    items: 'Jordan Script + Nike Swoosh Blanco',
    productIds: [1, 6],
    image: 'images/conjuntos/conjunto-3.jpg',
    badge: 'LOOK'
  },
  {
    id: 4,
    name: 'Black Total',
    items: 'Jumpman + Nike Air',
    productIds: [2, 7],
    image: 'images/conjuntos/conjunto-4.jpg',
    badge: 'LOOK'
  },
  {
    id: 5,
    name: 'White Heritage',
    items: 'Jordan blanco · Total light',
    productIds: [1, 6],
    image: 'images/conjuntos/conjunto-5.jpg',
    badge: 'LOOK'
  },
  {
    id: 6,
    name: 'Total Red',
    items: 'Edición carmesí',
    productIds: [11, 13],
    image: 'images/conjuntos/conjunto-6.jpg',
    badge: 'LOOK'
  },
  {
    id: 7,
    name: 'White Flight',
    items: 'Total blanco · Flight',
    productIds: [1, 6],
    image: 'images/conjuntos/conjunto-7.jpg',
    badge: 'LOOK'
  },
  {
    id: 8,
    name: 'Nike Bicolor',
    items: 'Buzo negro/blanco + Pantalón blanco',
    productIds: [3, 6],
    image: 'images/conjuntos/conjunto-8.jpg',
    badge: 'LOOK'
  },
  {
    id: 9,
    name: 'Jumpman Code',
    items: 'Jordan negro · Bordado rojo · Air',
    productIds: [2, 7],
    image: 'images/conjuntos/conjunto-9.jpg',
    badge: 'LOOK'
  },
  {
    id: 10,
    name: 'Heritage Black',
    items: 'Total negro · Bordado completo',
    productIds: [11, 14],
    image: 'images/conjuntos/conjunto-10.jpg',
    badge: 'LOOK'
  },
  {
    id: 11,
    name: 'Red Flight',
    items: 'Flight rojo + Air negro',
    productIds: [9, 7],
    image: 'images/conjuntos/conjunto-11.jpg',
    badge: 'LOOK'
  },
  {
    id: 12,
    name: 'Jordan 23 Total',
    items: 'Jordan 23 Hoodie + Jordan 23 Jogger',
    productIds: [4, 5],
    image: 'images/conjuntos/conjunto-12.jpg',
    badge: 'LOOK'
  }
];

/* ===== STATE ===== */
let cart = [];
let currentFilter = 'todos';
let pendingProduct = null;
let selectedSize = null;

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  initIntroScreen();
  loadCart();
  renderProducts('ultimo-drop');
  renderConjuntos();
  initNavbar();
  initCart();
  initFilters();
  initSizeModal();
  initMobileMenu();
  initScrollReveal();
  initHamburger();
  initIgPopup();
  initCustomCursor();
  initHeroCanvas();
  initHeroParallax();
  initRotator();
  initStatCounter();
  initMagnetic();
  initProductTilt();
  initScrollProgress();
  initMouseSpotlight();
  initLogoEasterEgg();
  initWatermarkParallax();
  initShootingStars();
  initFilterTransition();
  startAboutCarouselAutoplay();
});

/* ===== INTRO SCREEN ===== */
function initIntroScreen() {
  const screen = document.getElementById('introScreen');
  if (!screen) return;

  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    screen.classList.add('exit');
    document.body.style.overflow = '';
    setTimeout(() => {
      screen.classList.add('hidden');
    }, 850);
  }, 3400);
}

/* ===== INSTAGRAM POPUP ===== */
function initIgPopup() {
  const popup = document.getElementById('igPopup');
  const closeBtn = document.getElementById('igPopupClose');
  if (!popup || !closeBtn) return;

  // Check if user already closed it this session
  if (sessionStorage.getItem('igPopupClosed')) {
    popup.classList.add('hidden');
    return;
  }

  closeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    popup.classList.add('hidden');
    sessionStorage.setItem('igPopupClosed', '1');
  });
}

/* ===== NAVBAR ===== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });

      // Close mobile menu if open
      closeMobileMenu();
    });
  });
}

/* ===== HAMBURGER / MOBILE MENU ===== */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  btn.addEventListener('click', () => {
    const isOpen = btn.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
    document.getElementById('mobileMenu').classList.toggle('open', isOpen);
  });
}

function closeMobileMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ===== RENDER PRODUCTS ===== */
function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  const empty = document.getElementById('productsEmpty');
  const conjuntosGrid = document.getElementById('conjuntosGridInline');

  // Special case: when filter is 'conjuntos', render the conjuntos grid instead
  if (filter === 'conjuntos') {
    grid.style.display = 'none';
    empty.classList.add('hidden');
    if (conjuntosGrid) {
      conjuntosGrid.style.display = '';
      renderConjuntosInline();
    }
    return;
  }

  // Otherwise show normal products grid
  grid.style.display = '';
  if (conjuntosGrid) conjuntosGrid.style.display = 'none';

  let filtered;
  if (filter === 'ultimo-drop') {
    // Show only the 4 products marked as latest drop
    filtered = PRODUCTS.filter(p => p.lastDrop).slice(0, 4);
    if (filtered.length < 4) {
      // Fallback to first 4 if not enough flagged
      filtered = PRODUCTS.slice(0, 4);
    }
  } else if (filter === 'todos') {
    filtered = PRODUCTS;
  } else {
    filtered = PRODUCTS.filter(p => p.category === filter);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  grid.innerHTML = filtered.map((p, i) => `
    <article class="product-card" role="listitem" style="animation-delay:${i * 0.07}s">
      <div class="product-img-wrap">
        <img
          src="${p.image}"
          alt="${p.name} — ${p.color}"
          loading="lazy"
          onerror="this.style.opacity='0'"
        >
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <span class="product-brand-badge">${p.brand}</span>
        <div class="product-quick-add">
          <button class="quick-add-btn" onclick="openSizeModal(${p.id})">
            SELECCIONAR TALLE
          </button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <p class="product-color">${p.color}</p>
        <div class="product-price-row">
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="product-add-icon" onclick="openSizeModal(${p.id})" aria-label="Agregar ${p.name} al carrito">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

/* ===== RENDER CONJUNTOS (inline — within products section) ===== */
function renderConjuntosInline() {
  const grid = document.getElementById('conjuntosGridInline');
  if (!grid) return;
  // Reuse the same card markup as the original renderConjuntos
  grid.innerHTML = buildConjuntosCardsHtml();
}

function buildConjuntosCardsHtml() {
  return CONJUNTOS.map((c, i) => {
    const items = c.productIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter(Boolean);
    const totalPrice = items.reduce((sum, p) => sum + p.price, 0);
    const num = String(i + 1).padStart(3, '0');

    return `
      <article class="conjunto-card" style="animation-delay:${i * 0.08}s">
        <div class="conjunto-img-wrap">
          <span class="conjunto-num">${num} / ${String(CONJUNTOS.length).padStart(3, '0')}</span>
          <span class="conjunto-tag">${c.badge || 'LOOK'}</span>
          <img src="${c.image}" alt="${c.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="conjunto-img-fallback" style="display:none">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <circle cx="12" cy="7" r="3.5"/>
              <path d="M5 22v-3a5 5 0 015-5h4a5 5 0 015 5v3"/>
            </svg>
            <p>Foto próximamente</p>
          </div>
          <div class="conjunto-overlay">
            <button class="conjunto-cta" onclick="consultarConjunto(${c.id})">
              Consultar este look
            </button>
          </div>
        </div>
        <div class="conjunto-info">
          <h3 class="conjunto-name">${c.name}</h3>
          <p class="conjunto-items">${c.items}</p>
          <div class="conjunto-meta">
            <span class="conjunto-price">${formatPrice(totalPrice)}</span>
            <span class="conjunto-save">${items.length} prendas</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ===== RENDER CONJUNTOS (standalone section — kept for the dedicated section) ===== */
function renderConjuntos() {
  const grid = document.getElementById('conjuntosGrid');
  if (!grid) return;

  grid.innerHTML = CONJUNTOS.map((c, i) => {
    // Sum prices of the items in the look
    const items = c.productIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter(Boolean);
    const totalPrice = items.reduce((sum, p) => sum + p.price, 0);
    const num = String(i + 1).padStart(3, '0');

    return `
      <article class="conjunto-card" style="animation-delay:${i * 0.08}s">
        <div class="conjunto-img-wrap">
          <span class="conjunto-num">${num} / ${String(CONJUNTOS.length).padStart(3, '0')}</span>
          <span class="conjunto-tag">${c.badge || 'LOOK'}</span>
          <img src="${c.image}" alt="${c.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="conjunto-img-fallback" style="display:none">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <circle cx="12" cy="7" r="3.5"/>
              <path d="M5 22v-3a5 5 0 015-5h4a5 5 0 015 5v3"/>
            </svg>
            <p>Foto próximamente</p>
          </div>
          <div class="conjunto-overlay">
            <button class="conjunto-cta" onclick="consultarConjunto(${c.id})">
              Consultar este look
            </button>
          </div>
        </div>
        <div class="conjunto-info">
          <h3 class="conjunto-name">${c.name}</h3>
          <p class="conjunto-items">${c.items}</p>
          <div class="conjunto-meta">
            <span class="conjunto-price">${formatPrice(totalPrice)}</span>
            <span class="conjunto-save">${items.length} prendas</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function consultarConjunto(conjuntoId) {
  const c = CONJUNTOS.find(x => x.id === conjuntoId);
  if (!c) return;

  const items = c.productIds
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter(Boolean);
  const total = items.reduce((sum, p) => sum + p.price, 0);

  const itemLines = items.map(p =>
    `• *${p.name}* (${p.color})`
  ).join('%0A');

  const msg =
    `Hola Atlas! 👋 Me interesa el conjunto:%0A%0A` +
    `🔥 *${c.name}*%0A` +
    `${itemLines}%0A%0A` +
    `💰 *Total: ${formatPrice(total)}*%0A%0A` +
    `Querría ver disponibilidad de talles.`;

  window.open(`https://wa.me/5491133832014?text=${msg}`, '_blank');
}

/* ===== ABOUT-SECTION CAROUSEL ===== */
let aboutCarouselTimer = null;
let aboutCarouselUserTouched = false;

function aboutCarouselGoTo(idx) {
  const wrap = document.getElementById('aboutCarousel');
  if (!wrap) return;
  const imgs = wrap.querySelectorAll('.about-carousel-img');
  const dots = wrap.querySelectorAll('.about-carousel-dot');
  if (idx < 0 || idx >= imgs.length) return;
  imgs.forEach((img, i) => img.classList.toggle('active', i === idx));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === idx));
}

function aboutCarouselNav(delta) {
  aboutCarouselUserTouched = true;
  const wrap = document.getElementById('aboutCarousel');
  if (!wrap) return;
  const imgs = wrap.querySelectorAll('.about-carousel-img');
  const current = Array.from(imgs).findIndex(i => i.classList.contains('active'));
  const next = ((current + delta) % imgs.length + imgs.length) % imgs.length;
  aboutCarouselGoTo(next);
}

function startAboutCarouselAutoplay() {
  const wrap = document.getElementById('aboutCarousel');
  if (!wrap) return;
  if (aboutCarouselTimer) clearInterval(aboutCarouselTimer);
  aboutCarouselTimer = setInterval(() => {
    if (aboutCarouselUserTouched) return;
    const imgs = wrap.querySelectorAll('.about-carousel-img');
    const current = Array.from(imgs).findIndex(i => i.classList.contains('active'));
    const next = (current + 1) % imgs.length;
    aboutCarouselGoTo(next);
  }, 4500);

  // Pause autoplay on hover
  wrap.addEventListener('mouseenter', () => {
    if (aboutCarouselTimer) clearInterval(aboutCarouselTimer);
  });
  wrap.addEventListener('mouseleave', () => {
    if (!aboutCarouselUserTouched) {
      aboutCarouselTimer = setInterval(() => {
        const imgs = wrap.querySelectorAll('.about-carousel-img');
        const current = Array.from(imgs).findIndex(i => i.classList.contains('active'));
        const next = (current + 1) % imgs.length;
        aboutCarouselGoTo(next);
      }, 4500);
    }
  });
}

// Original goTo wrapper that also marks user-touched
const _aboutCarouselGoToOriginal = aboutCarouselGoTo;
window.aboutCarouselGoTo = function(idx) {
  aboutCarouselUserTouched = true;
  _aboutCarouselGoToOriginal(idx);
};

/* ===== PRODUCT CAROUSEL ===== */
function carouselGoTo(productId, idx) {
  const wrap = document.querySelector(`.product-carousel[data-product-id="${productId}"]`);
  if (!wrap) return;
  const imgs = wrap.querySelectorAll('.carousel-img');
  const dots = wrap.querySelectorAll('.carousel-dot');
  if (idx < 0 || idx >= imgs.length) return;
  imgs.forEach((img, i) => img.classList.toggle('active', i === idx));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === idx));
}

function carouselNav(productId, delta) {
  const wrap = document.querySelector(`.product-carousel[data-product-id="${productId}"]`);
  if (!wrap) return;
  const imgs = wrap.querySelectorAll('.carousel-img');
  const current = Array.from(imgs).findIndex(i => i.classList.contains('active'));
  const next = ((current + delta) % imgs.length + imgs.length) % imgs.length;
  carouselGoTo(productId, next);
}

/* ===== FILTER TABS ===== */
function initFilters() {
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      currentFilter = btn.dataset.filter;
      renderProducts(currentFilter);
    });
  });
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-tab').forEach(b => {
    const active = b.dataset.filter === filter;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active);
  });
  renderProducts(filter);
}

/* ===== SCROLL TO PRODUCTS (from category cards) ===== */
function scrollToProducts(filter) {
  setFilter(filter);
  const section = document.getElementById('productos');
  const offset = 80;
  const top = section.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ===== SHOW CONJUNTOS (revealed only when user clicks the Conjuntos category) ===== */
function showConjuntos() {
  const section = document.getElementById('conjuntos');
  if (!section) return;
  section.classList.remove('hidden-section');
  // Trigger reveal animation if not already visible
  requestAnimationFrame(() => {
    section.classList.add('visible');
    const offset = 80;
    const top = section.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
}

/* ===== SIZE MODAL ===== */
function initSizeModal() {
  document.getElementById('sizeModalClose').addEventListener('click', closeSizeModal);
  document.getElementById('sizeModalOverlay').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeSizeModal();
  });
  document.getElementById('btnAddConfirm').addEventListener('click', confirmAddToCart);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSizeModal();
  });
}

function openSizeModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  pendingProduct = product;
  selectedSize = null;

  // Meta Pixel — ViewContent event
  if (typeof fbq === 'function') {
    fbq('track', 'ViewContent', {
      content_ids: [product.id],
      content_name: product.name,
      content_type: 'product',
      content_category: product.category,
      currency: 'ARS',
      value: product.price
    });
  }

  document.getElementById('sizeModalImg').src = product.image;
  document.getElementById('sizeModalImg').alt = product.name;
  document.getElementById('sizeModalTitle').textContent = product.name;
  document.getElementById('sizeModalPrice').textContent = formatPrice(product.price);
  document.getElementById('btnAddConfirm').disabled = true;

  // Description — only shown if the product has one
  const descEl = document.getElementById('sizeModalDesc');
  if (descEl) {
    if (product.description) {
      descEl.textContent = product.description;
      descEl.style.display = '';
    } else {
      descEl.textContent = '';
      descEl.style.display = 'none';
    }
  }

  // Specs grid — material, color detail, edición
  const specsEl = document.getElementById('sizeModalSpecs');
  if (specsEl) {
    const specs = [];
    if (product.material)    specs.push(['Material', product.material]);
    if (product.colorDetail) specs.push(['Color', product.colorDetail]);
    if (product.edicion)     specs.push(['Edición', product.edicion]);

    if (specs.length > 0) {
      specsEl.innerHTML = specs.map(([label, value]) => `
        <div class="size-modal-spec">
          <span class="size-modal-spec-label">${label}</span>
          <span class="size-modal-spec-value">${value}</span>
        </div>
      `).join('');
      specsEl.style.display = '';
    } else {
      specsEl.innerHTML = '';
      specsEl.style.display = 'none';
    }
  }

  const grid = document.getElementById('sizeGrid');
  grid.innerHTML = product.sizes.map(size => `
    <button class="size-btn" data-size="${size}" onclick="selectSize('${size}')">${size}</button>
  `).join('');

  document.getElementById('sizeModalOverlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function selectSize(size) {
  selectedSize = size;
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.size === size);
  });
  document.getElementById('btnAddConfirm').disabled = false;
}

function closeSizeModal() {
  document.getElementById('sizeModalOverlay').classList.add('hidden');
  document.body.style.overflow = '';
  pendingProduct = null;
  selectedSize = null;
}

function confirmAddToCart() {
  if (!pendingProduct || !selectedSize) return;
  addToCart(pendingProduct, selectedSize);
  closeSizeModal();
}

/* ===== CART CORE ===== */
function addToCart(product, size) {
  const key = `${product.id}-${size}`;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      size,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  openCart();
  showToast(`${product.name} (${size}) agregado al carrito`, 'success');

  // Meta Pixel — AddToCart event
  if (typeof fbq === 'function') {
    fbq('track', 'AddToCart', {
      content_ids: [product.id],
      content_name: product.name,
      content_type: 'product',
      content_category: product.category,
      currency: 'ARS',
      value: product.price
    });
  }
}

function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);
  saveCart();
  updateCartUI();
}

function changeQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
}

/* ===== CART PERSISTENCE ===== */
function saveCart() {
  try { localStorage.setItem('atlas_cart', JSON.stringify(cart)); } catch {}
}

function loadCart() {
  try {
    const stored = localStorage.getItem('atlas_cart');
    if (stored) cart = JSON.parse(stored);
  } catch { cart = []; }
  updateCartUI();
}

/* ===== CART UI ===== */
function initCart() {
  document.getElementById('cartBtn').addEventListener('click', toggleCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
  document.getElementById('btnCheckout').addEventListener('click', handleCheckout);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
  });
}

function toggleCart() {
  const drawer = document.getElementById('cartDrawer');
  if (drawer.classList.contains('open')) closeCart();
  else openCart();
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Badge
  const badge = document.getElementById('cartCount');
  badge.textContent = totalItems;
  badge.classList.toggle('visible', totalItems > 0);

  // Empty / items state
  document.getElementById('cartEmpty').style.display = cart.length === 0 ? 'flex' : 'none';
  document.getElementById('cartFooter').style.display = cart.length === 0 ? 'none' : 'flex';

  // Items list
  const itemsList = document.getElementById('cartItems');
  itemsList.innerHTML = cart.map(item => `
    <li class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.style.opacity='0'">
      <div class="cart-item-details">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-size">Talle: ${item.size}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty('${item.key}', -1)" aria-label="Restar cantidad">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}', 1)" aria-label="Sumar cantidad">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
        <button class="cart-item-remove" onclick="removeFromCart('${item.key}')">Eliminar</button>
      </div>
    </li>
  `).join('');

  // Totals
  document.getElementById('cartSubtotal').textContent = formatPrice(totalPrice);
  document.getElementById('cartTotal').textContent = formatPrice(totalPrice);

  // Checkout button state
  document.getElementById('btnCheckout').disabled = cart.length === 0;
}

function handleCheckout() {
  if (cart.length === 0) return;

  const lines = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    const color = product ? product.color : item.color || '-';
    return `• *${item.name}*%0A  Modelo: ${item.name}%0A  Color: ${color}%0A  Talle: ${item.size}%0A  Cantidad: ${item.qty}`;
  }).join('%0A%0A');

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Meta Pixel — InitiateCheckout event
  if (typeof fbq === 'function') {
    fbq('track', 'InitiateCheckout', {
      content_ids: cart.map(i => i.id),
      contents: cart.map(i => ({ id: i.id, quantity: i.qty })),
      num_items: cart.reduce((sum, i) => sum + i.qty, 0),
      currency: 'ARS',
      value: total
    });
  }

  const msg =
    `Hola Atlas! 👋 Quiero hacer un pedido:%0A%0A` +
    `${lines}%0A%0A` +
    `💰 *Total: ${formatPrice(total)}*`;

  window.open(`https://wa.me/5491133832014?text=${msg}`, '_blank');
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ===== MOBILE MENU ===== */
function initMobileMenu() {
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/* ===== TOAST ===== */
let toastTimer = null;
function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.className = 'toast';
  }, 3000);
}

/* ===== POLICY MODAL =====
   Content for footer info links: Envíos / Cambios / Autenticidad / FAQ
   ================================================ */
const POLICIES = {
  cambios: `
    <p class="policy-label">POLÍTICAS</p>
    <h2>Cambios y Devoluciones</h2>
    <p>Tu satisfacción es nuestra prioridad. Queremos que ames tu nueva prenda. Si por alguna razón el talle no es el correcto o el producto no es lo que esperabas, podés realizar el cambio siguiendo estas condiciones:</p>

    <h3>Plazos para el cambio</h3>
    <p>Tenés hasta <strong>30 días corridos</strong> desde que recibiste tu compra para solicitar un cambio.</p>

    <h3>Condiciones del producto</h3>
    <p>Para que el cambio sea aceptado, la prenda debe cumplir con lo siguiente:</p>
    <ul>
      <li>Estar en las mismas condiciones en que fue enviada (sin uso, sin lavar y sin olores).</li>
      <li>Conservar todas las etiquetas y embalaje original.</li>
    </ul>

    <h3>¿Cómo realizo el cambio?</h3>
    <ul>
      <li><strong>Escribinos por WhatsApp:</strong> mandanos un mensaje con tu número de orden y la prenda que deseás cambiar.</li>
      <li><strong>Coordinación:</strong> te indicamos los pasos para hacernos llegar el producto.</li>
      <li><strong>Nuevo envío:</strong> una vez que recibimos y verificamos la prenda, procedemos a enviarte el nuevo talle o modelo solicitado.</li>
    </ul>

    <h3>Costos de envío</h3>
    <ul>
      <li><strong>Error de fábrica o talle incorrecto:</strong> el costo de envío corre 100% por nuestra cuenta.</li>
      <li><strong>Cambio por talle o modelo:</strong> los costos de envío (devolución y nuevo envío) quedan a cargo del comprador.</li>
    </ul>
    <div class="policy-tip">
      <strong>TIP —</strong> Consultá siempre la Guía de Talles antes de comprar para evitar estos gastos.
    </div>

    <h3>Devoluciones (arrepentimiento de compra)</h3>
    <p>De acuerdo a la ley vigente, tenés <strong>10 días corridos</strong> para solicitar la devolución total de tu dinero si te arrepentís de la compra. El producto debe estar en condiciones impecables.</p>
  `,
  envios: `
    <p class="policy-label">POLÍTICAS</p>
    <h2>Envíos</h2>
    <p>Trabajamos con los mejores correos para que recibas tu pedido en tiempo y forma.</p>
    <h3>Tiempos de entrega</h3>
    <ul>
      <li><strong>CABA y GBA:</strong> 24 a 48 horas hábiles.</li>
      <li><strong>Resto del país:</strong> 3 a 7 días hábiles.</li>
    </ul>
    <h3>Seguimiento</h3>
    <p>Una vez despachado, te enviamos por WhatsApp el código de seguimiento para que sigas tu paquete en tiempo real.</p>
    <div class="policy-tip">
      <strong>NOTA —</strong> Los tiempos pueden variar según la localidad y el correo. Coordinamos todo por WhatsApp.
    </div>
  `,
  autenticidad: `
    <p class="policy-label">POLÍTICAS</p>
    <h2>Autenticidad Garantizada</h2>
    <p>Cada prenda que vendemos en Atlas es 100% original. No vendemos copias, réplicas ni imitaciones.</p>
    <h3>Nuestro compromiso</h3>
    <ul>
      <li>Trabajamos solo con proveedores oficiales y autorizados.</li>
      <li>Cada producto viene con su etiqueta de marca, packaging y código de autenticidad.</li>
      <li>Si recibís una prenda que sospechás que no es original, te devolvemos el 100% del dinero sin preguntas.</li>
    </ul>
    <div class="policy-tip">
      <strong>FIRMES —</strong> Nuestra reputación se construye prenda por prenda. Por eso solo vendemos lo que nosotros usaríamos.
    </div>
  `,
  faq: `
    <p class="policy-label">PREGUNTAS FRECUENTES</p>
    <h2>FAQ</h2>

    <h3>¿Cómo compro?</h3>
    <p>Elegís tu producto, seleccionás el talle, lo agregás al carrito y al finalizar la compra te conectamos por WhatsApp para coordinar pago y envío.</p>

    <h3>¿Qué métodos de pago aceptan?</h3>
    <p>Transferencia bancaria, Mercado Pago, efectivo (solo retiro en Buenos Aires). Coordinamos todo por WhatsApp.</p>

    <h3>¿Hacen envíos a todo el país?</h3>
    <p>Sí. Enviamos a toda Argentina vía OCA, Andreani o Correo Argentino según la localidad.</p>

    <h3>¿Puedo retirar en persona?</h3>
    <p>Sí, podés retirar en Buenos Aires coordinando previamente por WhatsApp.</p>

    <h3>¿Y si no me queda el talle?</h3>
    <p>Tenés 30 días para cambiarlo. Ver sección <strong>Cambios y devoluciones</strong> para más info.</p>

    <h3>¿Los productos son originales?</h3>
    <p>Sí, 100%. Ver sección <strong>Autenticidad</strong> para más info.</p>
  `
};

function openPolicyModal(type) {
  const overlay = document.getElementById('policyModalOverlay');
  const content = document.getElementById('policyModalContent');
  if (!overlay || !content) return;
  content.innerHTML = POLICIES[type] || POLICIES.faq;
  content.scrollTop = 0;
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closePolicyModal() {
  const overlay = document.getElementById('policyModalOverlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  document.body.style.overflow = '';
}

// Cierre con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('policyModalOverlay');
    if (overlay && !overlay.classList.contains('hidden')) closePolicyModal();
  }
});

/* ===== UTILITIES ===== */
function formatPrice(amount) {
  return '$' + amount.toLocaleString('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
}

/* ===== CUSTOM CURSOR ===== */
function initCustomCursor() {
  // Skip on touch / coarse pointer devices
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const dot = document.createElement('div');
  const circle = document.createElement('div');
  dot.className = 'cursor-dot';
  circle.className = 'cursor-circle';
  document.body.appendChild(dot);
  document.body.appendChild(circle);
  document.body.classList.add('has-cursor');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let circleX = mouseX, circleY = mouseY;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function loop() {
    circleX += (mouseX - circleX) * 0.18;
    circleY += (mouseY - circleY) * 0.18;
    circle.style.transform = `translate(${circleX}px, ${circleY}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.addEventListener('mouseleave', () => {
    dot.classList.add('hidden');
    circle.classList.add('hidden');
  });
  document.addEventListener('mouseenter', () => {
    dot.classList.remove('hidden');
    circle.classList.remove('hidden');
  });

  // Hover state on interactive elements
  const observer = new MutationObserver(() => bindHover());
  observer.observe(document.body, { childList: true, subtree: true });

  function bindHover() {
    document.querySelectorAll('a, button, [role="button"], input, .product-card, .category-card, .contact-card, .filter-tab').forEach(el => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = '1';
      el.addEventListener('mouseenter', () => {
        circle.classList.add('hover');
        dot.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        circle.classList.remove('hover');
        dot.classList.remove('hover');
      });
    });
  }
  bindHover();
}

/* ===== HERO CANVAS — CONSTELLATION OF PARTICLES ===== */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let w, h, particles = [];
  let mouse = { x: -1000, y: -1000, active: false };
  let raf = null;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
  }

  function spawn() {
    particles = [];
    // Adapt particle count to viewport
    const density = Math.max(60, Math.min(140, Math.floor((w * h) / 12000)));
    for (let i = 0; i < density; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.4,
        baseR: Math.random() * 1.4 + 0.4,
        // Some are gold accent, most are white
        accent: Math.random() > 0.85,
        // Pulsing offset
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  function tick(time) {
    ctx.clearRect(0, 0, w, h);

    const maxDist = 140;
    const mouseRadius = 130;

    // Update positions
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Soft bounce off edges
      if (p.x < 0) { p.x = 0; p.vx *= -1; }
      if (p.x > w) { p.x = w; p.vx *= -1; }
      if (p.y < 0) { p.y = 0; p.vy *= -1; }
      if (p.y > h) { p.y = h; p.vy *= -1; }

      // Mouse repulsion
      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouseRadius && dist > 0.1) {
          const force = (mouseRadius - dist) / mouseRadius;
          p.x += (dx / dist) * force * 1.8;
          p.y += (dy / dist) * force * 1.8;
        }
      }

      // Subtle pulse on radius
      p.r = p.baseR + Math.sin(time * 0.001 + p.pulse) * 0.3;
    }

    // Draw connection lines
    ctx.lineWidth = 0.5;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < maxDist * maxDist) {
          const dist = Math.sqrt(dist2);
          const opacity = (1 - dist / maxDist) * 0.18;
          // Lines closer to gold near mouse
          const mouseProx = mouse.active
            ? Math.max(0, 1 - Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) / 220)
            : 0;
          if (mouseProx > 0.1) {
            ctx.strokeStyle = `rgba(201, 168, 76, ${opacity + mouseProx * 0.35})`;
          } else {
            ctx.strokeStyle = `rgba(220, 220, 240, ${opacity})`;
          }
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.accent) {
        // Gold particle with glow
        ctx.shadowColor = 'rgba(201,168,76,0.7)';
        ctx.shadowBlur = 8;
        ctx.fillStyle = 'rgba(201,168,76,0.9)';
      } else {
        ctx.shadowColor = 'rgba(255,255,255,0.4)';
        ctx.shadowBlur = 3;
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    raf = requestAnimationFrame(tick);
  }

  // Track mouse over hero
  const hero = document.querySelector('.hero');
  hero.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });
  hero.addEventListener('mouseleave', () => {
    mouse.active = false;
    mouse.x = -1000;
    mouse.y = -1000;
  });

  // Touch support
  hero.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;
    mouse.active = true;
  }, { passive: true });

  // Pause when hero leaves viewport (perf)
  const heroVisible = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!raf) raf = requestAnimationFrame(tick);
      } else {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
      }
    });
  });
  heroVisible.observe(hero);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); spawn(); }, 150);
  });

  resize();
  spawn();
  raf = requestAnimationFrame(tick);
}

/* ===== HERO PARALLAX ===== */
function initHeroParallax() {
  const content = document.querySelector('.hero-content');
  const watermark = document.querySelector('.hero-watermark');
  const canvas = document.getElementById('heroCanvas');
  if (!content) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          content.style.transform = `translateY(${y * 0.25}px)`;
          content.style.opacity = Math.max(0, 1 - y / 550);
          if (watermark) watermark.style.transform = `translateY(${y * 0.5}px) scale(${1 + y * 0.0004})`;
          if (canvas) canvas.style.transform = `translateY(${y * 0.12}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ===== WATERMARK MOUSE PARALLAX ===== */
function initWatermarkParallax() {
  const watermark = document.querySelector('.hero-watermark');
  const hero = document.querySelector('.hero');
  if (!watermark || !hero) return;
  if (!window.matchMedia('(hover: hover)').matches) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const tx = x * -20;
    const ty = y * -10 + 8;
    watermark.style.transform = `translate(${tx}px, ${ty}%)`;
  });
  hero.addEventListener('mouseleave', () => {
    watermark.style.transform = '';
  });
}

/* ===== SHOOTING STARS ===== */
function initShootingStars() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  function fireStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    const startY = Math.random() * window.innerHeight * 0.5;
    const startX = -100;
    const endX = window.innerWidth + 200;
    const endY = startY + Math.random() * 200 + 50;
    const duration = 1200 + Math.random() * 800;

    star.style.cssText = `
      position: absolute;
      top: ${startY}px;
      left: ${startX}px;
      width: 2px;
      height: 2px;
      background: linear-gradient(90deg, transparent, #fff, var(--gold));
      border-radius: 50%;
      box-shadow: 0 0 8px #fff, 0 0 14px var(--gold);
      z-index: 2;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    hero.appendChild(star);

    requestAnimationFrame(() => {
      star.style.opacity = '1';
      star.style.transition = `transform ${duration}ms cubic-bezier(0.4, 0, 0.6, 1), opacity 0.3s ease`;
      const dx = endX - startX;
      const dy = endY - startY;
      const angle = Math.atan2(dy, dx);
      star.style.boxShadow = `0 0 8px #fff, ${-Math.cos(angle) * 60}px ${-Math.sin(angle) * 60}px 8px var(--gold), ${-Math.cos(angle) * 30}px ${-Math.sin(angle) * 30}px 14px #fff`;
      star.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    setTimeout(() => {
      star.style.opacity = '0';
      setTimeout(() => star.remove(), 400);
    }, duration);
  }

  // Fire periodically with random intervals
  function schedule() {
    const delay = 6000 + Math.random() * 8000;
    setTimeout(() => {
      // Only fire if hero is visible
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        fireStar();
      }
      schedule();
    }, delay);
  }
  // First star after intro
  setTimeout(schedule, 4500);
}

/* ===== SCROLL PROGRESS BAR ===== */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  let ticking = false;
  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + '%';
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

/* ===== MOUSE SPOTLIGHT ===== */
function initMouseSpotlight() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const spot = document.getElementById('mouseSpotlight');
  if (!spot) return;

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let cx = tx, cy = ty;

  document.addEventListener('mousemove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    if (!document.body.classList.contains('mouse-active')) {
      document.body.classList.add('mouse-active');
    }
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('mouse-active');
  });

  function loop() {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    spot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();
}

/* ===== FILTER TRANSITION ===== */
function initFilterTransition() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  // Wrap each filter change in a fade-out/fade-in transition
  const originalRender = window.renderProducts;
  // We override the filter click handler to add transition
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      grid.style.opacity = '0';
      grid.style.transform = 'translateY(12px)';
      grid.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => {
        grid.style.opacity = '';
        grid.style.transform = '';
      }, 280);
    }, true);
  });
}

/* ===== HOODIE 3D — handled by hoodie3d.js (Three.js module) =====
   Old image-based code removed. See hoodie3d.js for the real 3D model.
*/
function initHoodie3D_DEPRECATED() {
  const section = document.getElementById('hoodie3dSection');
  const stage = document.getElementById('hoodie3dStage');
  const card = document.getElementById('hoodie3dCard');
  const glow = document.getElementById('hoodie3dGlow');
  const axisX = document.getElementById('hoodie3dAxisX');
  const axisY = document.getElementById('hoodie3dAxisY');
  const reset = document.getElementById('hoodie3dReset');
  if (!stage || !card) return;

  const MAX_ROT_Y = 45; // horizontal drag → rotateY (-45° to +45°)
  const MAX_ROT_X = 25; // vertical drag   → rotateX (-25° to +25°)
  const SENSITIVITY = 0.35; // degrees per pixel

  // Target & current angles (with lerp smoothing)
  let tgtY = 0, tgtX = 0;
  let curY = 0, curX = 0;
  let scale = 1, tgtScale = 1;
  let dragging = false;
  let userControlled = false; // true once user dragged — disables hover-parallax
  let dragStartX = 0, dragStartY = 0;
  let rotStartY = 0, rotStartX = 0;
  let raf = null;
  let teaserDone = false;

  function applyTransform() {
    card.style.transform = `rotateX(${curX.toFixed(2)}deg) rotateY(${curY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    if (axisX) axisX.textContent = Math.round(curX) + '°';
    if (axisY) axisY.textContent = Math.round(curY) + '°';

    // Show reset button when rotated away from center
    if (Math.abs(curX) > 3 || Math.abs(curY) > 3) {
      reset?.classList.add('visible');
    } else {
      reset?.classList.remove('visible');
    }
  }

  function loop() {
    curY += (tgtY - curY) * 0.15;
    curX += (tgtX - curX) * 0.15;
    scale += (tgtScale - scale) * 0.15;

    applyTransform();

    const dY = Math.abs(tgtY - curY);
    const dX = Math.abs(tgtX - curX);
    const dS = Math.abs(tgtScale - scale);

    if (dragging || dY > 0.05 || dX > 0.05 || dS > 0.002) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = null;
    }
  }

  function startLoop() { if (!raf) raf = requestAnimationFrame(loop); }

  // --- Drag start ---
  function onStart(clientX, clientY) {
    cancelTeaser();
    dragging = true;
    dragStartX = clientX;
    dragStartY = clientY;
    rotStartY = tgtY;
    rotStartX = tgtX;
    tgtScale = 1.03;
    stage.classList.add('interacting', 'grabbing');
    startLoop();
  }

  function onMove(clientX, clientY) {
    if (!dragging) return;
    const dx = clientX - dragStartX;
    const dy = clientY - dragStartY;
    tgtY = clamp(rotStartY + dx * SENSITIVITY, -MAX_ROT_Y, MAX_ROT_Y);
    tgtX = clamp(rotStartX - dy * SENSITIVITY, -MAX_ROT_X, MAX_ROT_X);

    // Reactive glow position
    if (glow) {
      const rect = stage.getBoundingClientRect();
      const gx = ((clientX - rect.left) / rect.width) * 100;
      const gy = ((clientY - rect.top) / rect.height) * 100;
      stage.style.setProperty('--gx', gx + '%');
      stage.style.setProperty('--gy', gy + '%');
    }
  }

  function onEnd() {
    if (!dragging) return;
    dragging = false;
    tgtScale = 1;
    stage.classList.remove('grabbing');
    // Mark as user-controlled — hover parallax won't override the angle
    if (Math.abs(tgtY) > 1 || Math.abs(tgtX) > 1) userControlled = true;
    setTimeout(() => {
      if (!dragging) stage.classList.remove('interacting');
    }, 600);
  }

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  // --- Hover-based subtle tilt (when not dragging) ---
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / rect.width) * 100;
    const gy = ((e.clientY - rect.top) / rect.height) * 100;
    stage.style.setProperty('--gx', gx + '%');
    stage.style.setProperty('--gy', gy + '%');

    if (!dragging && !teaserDone) cancelTeaser();

    if (!dragging && !userControlled) {
      // Light parallax tilt when hovering — only if user hasn't dragged yet
      const px = (gx - 50) / 50; // -1..1
      const py = (gy - 50) / 50;
      tgtY = px * 8;
      tgtX = -py * 5;
      startLoop();
    }
  });

  stage.addEventListener('mouseleave', () => {
    if (!dragging && !userControlled) {
      tgtY = 0;
      tgtX = 0;
      startLoop();
    }
  });

  // --- Mouse drag ---
  stage.addEventListener('mousedown', (e) => {
    e.preventDefault();
    onStart(e.clientX, e.clientY);
  });
  window.addEventListener('mousemove', (e) => {
    if (dragging) onMove(e.clientX, e.clientY);
  });
  window.addEventListener('mouseup', onEnd);

  // --- Touch drag ---
  stage.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    onStart(t.clientX, t.clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (dragging && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchend', onEnd);

  // --- Keyboard ---
  stage.addEventListener('keydown', (e) => {
    let handled = true;
    if (e.key === 'ArrowLeft')       tgtY = clamp(tgtY - 8, -MAX_ROT_Y, MAX_ROT_Y);
    else if (e.key === 'ArrowRight') tgtY = clamp(tgtY + 8, -MAX_ROT_Y, MAX_ROT_Y);
    else if (e.key === 'ArrowUp')    tgtX = clamp(tgtX + 5, -MAX_ROT_X, MAX_ROT_X);
    else if (e.key === 'ArrowDown')  tgtX = clamp(tgtX - 5, -MAX_ROT_X, MAX_ROT_X);
    else handled = false;
    if (handled) {
      e.preventDefault();
      cancelTeaser();
      stage.classList.add('interacting');
      startLoop();
      setTimeout(() => { if (!dragging) stage.classList.remove('interacting'); }, 800);
    }
  });

  // --- Reset button ---
  if (reset) {
    reset.addEventListener('click', () => {
      tgtY = 0; tgtX = 0;
      userControlled = false;
      startLoop();
    });
  }

  // --- Teaser: small rotation on first viewport entry ---
  function playTeaser() {
    if (teaserDone) return;
    teaserDone = true;
    const steps = [
      { y:  15, x: -5,  delay: 0 },
      { y: -15, x:  5,  delay: 700 },
      { y:   0, x:  0,  delay: 1500 }
    ];
    steps.forEach(s => {
      setTimeout(() => {
        if (dragging) return;
        tgtY = s.y; tgtX = s.x;
        startLoop();
      }, s.delay);
    });
  }
  function cancelTeaser() {
    teaserDone = true;
  }

  if (section && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(playTeaser, 600);
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });
    obs.observe(section);
  }

  applyTransform();
}

/* ===== LOGO EASTER EGG ===== */
function initLogoEasterEgg() {
  const logo = document.querySelector('.nav-logo');
  if (!logo) return;
  let clicks = 0;
  let timer;
  logo.addEventListener('click', (e) => {
    clicks++;
    clearTimeout(timer);
    if (clicks >= 3) {
      e.preventDefault();
      clicks = 0;
      document.body.classList.add('atlas-flash');
      setTimeout(() => document.body.classList.remove('atlas-flash'), 700);
      showToast('⚡ ATLAS — Firme en lo tuyo.', 'success');
      return;
    }
    timer = setTimeout(() => { clicks = 0; }, 600);
  });
}

/* ===== HERO ROTATOR ===== */
function initRotator() {
  const words = document.querySelectorAll('.rotator-word');
  if (words.length === 0) return;

  let idx = 0;
  words[0].classList.add('active');

  setInterval(() => {
    const current = words[idx];
    const nextIdx = (idx + 1) % words.length;
    const next = words[nextIdx];

    current.classList.remove('active');
    current.classList.add('exit');

    setTimeout(() => {
      current.classList.remove('exit');
    }, 500);

    next.classList.add('active');
    idx = nextIdx;
  }, 2400);
}

/* ===== STAT COUNTER ===== */
function initStatCounter() {
  const stats = document.querySelectorAll('.stat-num[data-count]');
  if (stats.length === 0) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.dataset.animated) return;
      el.dataset.animated = '1';

      const target = parseInt(el.dataset.count, 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const t = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        const value = Math.round(target * eased);
        el.textContent = prefix + value + suffix;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });

  stats.forEach(s => obs.observe(s));
}

/* ===== MAGNETIC BUTTONS ===== */
function initMagnetic() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const elements = document.querySelectorAll('.magnetic');
  elements.forEach(el => {
    const strength = 0.35;
    const labels = el.querySelectorAll('.btn-hero-label, .btn-hero-arrow');

    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      labels.forEach(l => {
        l.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      labels.forEach(l => { l.style.transform = ''; });
    });
  });
}

/* ===== PRODUCT 3D TILT ===== */
function initProductTilt() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  function bind() {
    document.querySelectorAll('.product-card').forEach(card => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';

      // Add shine element
      if (!card.querySelector('.product-shine')) {
        const shine = document.createElement('div');
        shine.className = 'product-shine';
        card.appendChild(shine);
      }

      const maxTilt = 8;
      let rafId = null;

      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const tiltX = (0.5 - y) * maxTilt;
        const tiltY = (x - 0.5) * maxTilt;

        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
          card.classList.add('tilting');

          const shine = card.querySelector('.product-shine');
          if (shine) {
            const shineX = x * 100;
            const shineY = y * 100;
            shine.style.background = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.12) 0%, transparent 50%)`;
          }
        });
      });

      card.addEventListener('mouseleave', () => {
        cancelAnimationFrame(rafId);
        card.style.transform = '';
        card.classList.remove('tilting');
        const shine = card.querySelector('.product-shine');
        if (shine) shine.style.background = '';
      });
    });
  }

  bind();
  // Re-bind when products are re-rendered
  const obs = new MutationObserver(bind);
  const grid = document.getElementById('productsGrid');
  if (grid) obs.observe(grid, { childList: true });
}

