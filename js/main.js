document.querySelectorAll('img[data-logo]').forEach(i => i.src = document.getElementById('splashLogo').src);

// ═══════════════════════════════
//  DATOS DE FOTOS (base + localStorage)
// ═══════════════════════════════
const BASE_PHOTOS = [
  {
    label: "Hidralips",
    desc: "Antes y después · tratamiento Hidralips",
    cat: "hidralips",
    src: "images/galeria-01.jpg"
  },
  {
    label: "Hidralips",
    desc: "Antes y después · mejora la hidratación y el color de tus labios",
    cat: "hidralips",
    src: "images/galeria-02.jpg"
  },
  {
    label: "Hidralips",
    desc: "Antes (abajo) y después (arriba) · tratamiento Hidralips",
    cat: "hidralips",
    src: "images/galeria-03.jpg"
  },
  {
    label: "Limpieza de poros",
    desc: "Antes y después · limpieza profunda y extracciones",
    cat: "faciales",
    src: "images/galeria-04.jpg"
  },
  {
    label: "Peeling + Radiofrecuencia",
    desc: "Antes y después · peeling + ultrasonido + radiofrecuencia",
    cat: "faciales",
    src: "images/galeria-05.jpg"
  },
  {
    label: "Peeling Profundo",
    desc: "1era vs 3era sesión · tratamiento peeling profundo",
    cat: "faciales",
    src: "images/galeria-06.jpg"
  },
  {
    label: "Limpieza facial profunda",
    desc: "Antes y después · limpieza facial profunda",
    cat: "faciales",
    src: "images/galeria-07.jpg"
  },
  {
    label: "Limpieza facial profunda",
    desc: "Antes y después · limpieza facial profunda",
    cat: "faciales",
    src: "images/galeria-08.jpg"
  },
  {
    label: "Limpieza facial profunda",
    desc: "Antes y después · limpieza facial profunda",
    cat: "faciales",
    src: "images/galeria-09.jpg"
  },
  {
    label: "Limpieza facial profunda",
    desc: "Antes y después · limpieza facial profunda",
    cat: "faciales",
    src: "images/galeria-10.jpg"
  },
  {
    label: "Limpieza facial profunda",
    desc: "Antes y después · limpieza facial profunda",
    cat: "faciales",
    src: "images/galeria-11.jpg"
  }
];

// Info de cada tratamiento (se ve arriba del carrusel y al ampliar una foto)
const TREATMENTS = {
  hidralips: {
    name: "Hidralips",
    desc: "Tratamiento para labios que aporta hidratación profunda, mejora su textura y realza el color natural. Podés hacerlo con o sin color.",
    benefits: ["Hidratación profunda", "Labios más suaves", "Realza el color", "Efecto jugoso y luminoso", "Mejora líneas finas"],
    wa: "https://wa.me/5491130195432?text=Hola%20Barbie%21%20Quiero%20consultar%20por%20un%20turno%20para%3A%20Hidralips%20%28con%20o%20sin%20color%29%20%F0%9F%8C%B8"
  },
  faciales: {
    name: "Faciales / Limpiezas",
    desc: "Limpiezas profundas y tratamientos faciales pensados para tu tipo de piel: extracciones, peeling, dermaplaning, radiofrecuencia y microneedling.",
    benefits: ["Poros más limpios", "Piel más uniforme", "Mejora la textura", "Ayuda a controlar el acné", "Más luminosidad"],
    wa: "https://wa.me/5491130195432?text=Hola%20Barbie%21%20Quiero%20consultar%20por%20un%20turno%20para%3A%20Limpieza%20facial%20profunda%20%F0%9F%8C%B8"
  }
};

function loadPhotos() {
  try {
    const extra = JSON.parse(localStorage.getItem('bbb-photos') || '[]');
    return [...BASE_PHOTOS, ...extra];
  } catch(e) { return BASE_PHOTOS; }
}

// ═══════════════════════════════
//  CARRUSEL GENÉRICO (detecta la carta central)
// ═══════════════════════════════
function setupCarousel(car, dotsEl, prevBtn, nextBtn, activeClass) {
  const cards = () => [...car.children];
  let current = -1;

  function center(i) {
    const c = cards()[i];
    if(!c) return;
    car.scrollTo({ left: c.offsetLeft - (car.clientWidth - c.offsetWidth) / 2, behavior:'smooth' });
  }
  function update() {
    const list = cards();
    if(!list.length) return;
    const mid = car.scrollLeft + car.clientWidth / 2;
    let best = 0, bestD = Infinity;
    list.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if(d < bestD) { bestD = d; best = i; }
    });
    if(best === current) return;
    current = best;
    list.forEach((c, i) => c.classList.toggle(activeClass, i === best));
    [...dotsEl.children].forEach((d, i) => d.classList.toggle('on', i === best));
    if(prevBtn) prevBtn.disabled = best === 0;
    if(nextBtn) nextBtn.disabled = best === list.length - 1;
  }

  let raf = 0;
  car.addEventListener('scroll', () => {
    if(!raf) raf = requestAnimationFrame(() => { raf = 0; update(); });
  }, { passive:true });
  window.addEventListener('resize', () => { current = -1; update(); });
  if(prevBtn) prevBtn.addEventListener('click', () => center(Math.max(0, current - 1)));
  if(nextBtn) nextBtn.addEventListener('click', () => center(Math.min(cards().length - 1, current + 1)));
  car.addEventListener('keydown', e => {
    if(e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = Math.max(0, Math.min(cards().length - 1, current + (e.key === 'ArrowRight' ? 1 : -1)));
    center(next);
    cards()[next].focus({ preventScroll:true });
  });
  requestAnimationFrame(update);

  return {
    center,
    refresh() { current = -1; car.scrollLeft = 0; requestAnimationFrame(update); },
    isActive: el => el.classList.contains(activeClass)
  };
}

const ICON_ZOOM = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
const ICON_ARROW = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

// ═══════════════════════════════
//  CARRUSEL RESULTADOS
// ═══════════════════════════════
let photos = [];
let lbIndex = 0;
let resCat = 'hidralips';
const carEl   = document.getElementById('carousel');
const cDotsEl = document.getElementById('c-dots');
const carCtl  = setupCarousel(carEl, cDotsEl, document.getElementById('cPrev'), document.getElementById('cNext'), 'c-active');

function renderResInfo() {
  const tr = TREATMENTS[resCat];
  document.getElementById('resInfo').innerHTML =
    `<p>${tr.desc}</p><div class="res-benefits">${tr.benefits.map(b => `<span>${b}</span>`).join('')}</div>`;
}

function buildCarousel() {
  photos = loadPhotos().filter(p => (p.cat || 'faciales') === resCat);
  carEl.innerHTML  = '';
  cDotsEl.innerHTML = '';

  photos.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'c-card';
    card.setAttribute('role','listitem');
    card.setAttribute('tabindex','0');
    card.setAttribute('aria-label', p.label + ' — tocar para ampliar');
    card.innerHTML = `
      <img src="${p.src}" alt="${p.label}" loading="lazy" decoding="async"/>
      <span class="c-idx">${String(i+1).padStart(2,'0')}</span>
      <span class="c-zoom" aria-hidden="true">${ICON_ZOOM}</span>
      <div class="c-overlay">
        <div class="c-label">${p.label}</div>
        <div class="c-desc">${p.desc}</div>
      </div>`;
    // tocar una lateral la centra; tocar la central la amplía
    card.addEventListener('click', () => carCtl.isActive(card) ? openLb(i) : carCtl.center(i));
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' ') { e.preventDefault(); openLb(i); } });
    carEl.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'c-dot';
    dot.setAttribute('aria-label', `Foto ${i+1}: ${p.label}`);
    dot.addEventListener('click', () => carCtl.center(i));
    cDotsEl.appendChild(dot);
  });
  carCtl.refresh();
}

// pestañas Hidralips / Faciales
const resTabs = document.querySelector('.res-tabs');
resTabs.dataset.cat = resCat;
resTabs.querySelectorAll('.res-tab').forEach(tab => tab.addEventListener('click', () => {
  if(tab.dataset.cat === resCat) return;
  resCat = tab.dataset.cat;
  resTabs.dataset.cat = resCat;
  resTabs.querySelectorAll('.res-tab').forEach(b => {
    b.classList.toggle('on', b === tab);
    b.setAttribute('aria-selected', b === tab ? 'true' : 'false');
  });
  const info = document.getElementById('resInfo');
  info.classList.add('swap'); carEl.classList.add('swap');
  setTimeout(() => {
    renderResInfo(); buildCarousel();
    info.classList.toggle('swap', false); carEl.classList.toggle('swap', false);
  }, 260);
}));
renderResInfo();

// ═══════════════════════════════
//  LIGHTBOX
// ═══════════════════════════════
const lb     = document.getElementById('lb');
const lbImg  = document.getElementById('lb-img');
const lbLbl  = document.getElementById('lb-label');
const lbDesc = document.getElementById('lb-desc');
const lbCount = document.getElementById('lb-count');

function openLb(i) {
  lbIndex = i;
  showLb();
  lb.classList.add('open');
  document.body.style.overflow='hidden';
  document.getElementById('lb-close').focus();
}
function closeLb() {
  lb.classList.remove('open');
  document.body.style.overflow='';
}
function showLb() {
  const p = photos[lbIndex];
  lbImg.src   = p.src;
  lbImg.alt   = p.label;
  lbLbl.textContent = p.label;
  lbDesc.textContent = p.desc;
  const tr = TREATMENTS[p.cat || 'faciales'];
  document.getElementById('lb-treat').innerHTML =
    `<p>${tr.desc}</p><ul>${tr.benefits.map(b => `<li>${b}</li>`).join('')}</ul>` +
    `<a class="btn wa-btn lb-cta" href="${tr.wa}" target="_blank" rel="noopener noreferrer">Reservar ${tr.name}</a>`;
  lbCount.textContent = `${String(lbIndex+1).padStart(2,'0')} / ${String(photos.length).padStart(2,'0')}`;
  lbImg.classList.remove('swap'); void lbImg.offsetWidth; lbImg.classList.add('swap');
}
function prevLb() { lbIndex = (lbIndex - 1 + photos.length) % photos.length; showLb(); }
function nextLb() { lbIndex = (lbIndex + 1) % photos.length; showLb(); }

document.getElementById('lb-close').addEventListener('click', closeLb);
document.getElementById('lb-prev').addEventListener('click', prevLb);
document.getElementById('lb-next').addEventListener('click', nextLb);
lb.addEventListener('click', e => { if(e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if(!lb.classList.contains('open')) return;
  if(e.key==='Escape') closeLb();
  if(e.key==='ArrowLeft') prevLb();
  if(e.key==='ArrowRight') nextLb();
});
// swipe en lightbox
let lbTX = 0;
lb.addEventListener('touchstart', e => { lbTX = e.touches[0].clientX; }, {passive:true});
lb.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - lbTX;
  if(Math.abs(dx)>40) dx<0 ? nextLb() : prevLb();
});

// ═══════════════════════════════
//  MENÚ RESERVAR TURNO (portal fijo)
// ═══════════════════════════════
const bookBtn      = document.getElementById('bookBtn');
const bookTriggers = document.querySelectorAll('.js-book');
const bookPortal   = document.getElementById('bookMenuPortal');
const bookOverlay  = document.getElementById('bookOverlay');
let bookReturnFocus = null;

function openBookMenu(trigger) {
  bookReturnFocus = trigger || bookBtn;
  bookPortal.classList.add('on');
  bookOverlay.classList.add('on');
  bookTriggers.forEach(b => { b.classList.add('open'); b.setAttribute('aria-expanded','true'); });
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('bookClose').focus({ preventScroll:true }), 60);
}
function closeBookMenu() {
  if(!bookPortal.classList.contains('on')) return;
  bookPortal.classList.remove('on');
  bookOverlay.classList.remove('on');
  bookTriggers.forEach(b => { b.classList.remove('open'); b.setAttribute('aria-expanded','false'); });
  document.body.style.overflow = '';
  if(bookReturnFocus) bookReturnFocus.focus({ preventScroll:true });
}

bookTriggers.forEach(b => b.addEventListener('click', (e) => {
  e.stopPropagation();
  b.classList.contains('open') ? closeBookMenu() : openBookMenu(b);
}));
bookOverlay.addEventListener('click', closeBookMenu);
document.getElementById('bookClose').addEventListener('click', closeBookMenu);
bookPortal.querySelectorAll('.book-item').forEach(a => a.addEventListener('click', () => setTimeout(closeBookMenu, 150)));
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closeBookMenu();
});

// ═══════════════════════════════
//  DARK MODE
// ═══════════════════════════════
const htmlEl = document.documentElement;
const togBtn = document.getElementById('themeBtn');
const togKnob= document.getElementById('togKnob');
const metaTheme = document.querySelector('meta[name="theme-color"]');
let saved = null;
try { saved = localStorage.getItem('bbb-theme'); } catch(e) {}
if(saved) htmlEl.setAttribute('data-theme', saved);
syncTog();
togBtn.addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme')==='dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  try { localStorage.setItem('bbb-theme', next); } catch(e) {}
  syncTog();
});
function syncTog() {
  const dark = htmlEl.getAttribute('data-theme')==='dark';
  togKnob.textContent = dark ? '🌙' : '☀️';
  togBtn.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  if(metaTheme) metaTheme.setAttribute('content', dark ? '#1E1618' : '#FDF6F0');
}

// ═══════════════════════════════
//  SPLASH
// ═══════════════════════════════
function hideSplash() {
  document.getElementById('splash').classList.add('out');
  document.body.classList.add('ready');
}
window.addEventListener('load', () => setTimeout(hideSplash, 2000));
setTimeout(hideSplash, 4500); // por si el load tarda

// ═══════════════════════════════
//  SCROLL REVEAL
// ═══════════════════════════════
const revEls = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) { e.target.classList.add('on'); revObs.unobserve(e.target); }
  });
}, { threshold:0.1, rootMargin:'0px 0px -28px 0px' });
revEls.forEach(el => revObs.observe(el));

// ═══════════════════════════════
//  ACTIVE NAV (sección que cruza el centro de la pantalla)
// ═══════════════════════════════
const navLinks = document.querySelectorAll('.nav-links a');
const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('on'));
      const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if(a) {
        a.classList.add('on');
        a.scrollIntoView({ block:'nearest', inline:'nearest' });
      }
    }
  });
}, { rootMargin:'-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => secObs.observe(s));

// ═══════════════════════════════
//  NAV CON SOMBRA + BOTÓN FLOTANTE
// ═══════════════════════════════
const topNav = document.getElementById('topNav');
const fab    = document.getElementById('fab');
let nearContact = false;
function onScroll() {
  topNav.classList.toggle('scrolled', window.scrollY > 10);
  fab.classList.toggle('show', window.scrollY > window.innerHeight * .75 && !nearContact);
}
new IntersectionObserver(entries => {
  nearContact = entries.some(e => e.isIntersecting);
  onScroll();
}, { threshold:0.05 }).observe(document.getElementById('contacto'));
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

// ═══════════════════════════════
//  PRODUCTOS
// ═══════════════════════════════
const PRODUCTS = [
  {
    brand:  "Libra",
    name:   "Gel de Limpieza Facial",
    price:  "$25.000",
    short:  "200ml · Disponible para pieles sensibles, mixtas/grasas y sebo reguladoras.",
    desc:   "Gel de limpieza facial de 200ml. Disponible en tres variedades según tu tipo de piel:\n• Piel sensible\n• Piel mixta / grasa\n• Sebo regulador\n\nConsultá cuál es la ideal para vos.",
    tags:   ["Piel sensible", "Piel mixta", "Piel grasa", "Sebo regulador", "200ml", "Limpieza"],
    src:    "images/producto-01.png"
  },
  {
    brand:  "Biobellus · Skincer",
    name:   "Emulsión Facial Ultra Hidratante",
    price:  "$20.000 / $25.000",
    short:  "50gr o 100gr · Hidratación profunda con Ceramidas, Hialurónico APM y Urea.",
    desc:   "Emulsión Facial Ultra Hidratante de la línea Skincer by Biobellus. Fórmula vegana, sin testeo en animales, libre de parabenos.\n\nDisponible en dos tamaños:\n• 50gr — $20.000\n• 100gr — $25.000\n\nIdeal para todo tipo de pieles, aporta hidratación intensa y duradera.",
    tags:   ["Ceramidas", "D-Pantenol", "Hialurónico APM", "Urea", "Vegano", "Sin parabenos", "Ultra hidratante"],
    src:    "images/producto-02.png"
  },
  {
    brand:  "Biobellus · Maná",
    name:   "Fotoprotector Solar FPS 60+",
    price:  "$36.000",
    short:  "50ml · Dry Touch · FPS 60+ · Con o sin color. Disponible en tono claro y medio.",
    desc:   "Fotoprotector Solar Fluido de Uso Diario FPS 60+ de la línea Maná by Biobellus.\n\nFórmula Dry Touch (toque seco), protección muy alta contra UVA + UVB + Luz Azul, amplio espectro.\n\nDisponible en:\n• Sin color (tono blanco)\n• Con color tono claro\n• Con color tono medio\n\nIdeal para uso diario, especialmente después de tratamientos faciales.",
    tags:   ["FPS 60+", "Dry Touch", "UVA + UVB", "Luz Azul", "Amplio espectro", "Uso diario", "50ml", "Con y sin color"],
    src:    "images/producto-03.jpg"
  },
  {
    brand:  "Niza Científica",
    name:   "Protector Solar Efecto Hidratante",
    price:  "$36.000",
    short:  "No Bronze FPS 50 · Hipoalergénico · Protección muy alta UVA + UVB + Luz Azul.",
    desc:   "Protector Solar Hipoalergénico No Bronze FPS 50 de Niza Científica.\n\nProtección muy alta contra UVA + UVB + Blue Light, de amplio espectro. Resistente al agua, libre de aceites y testeado dermatológicamente.\n\nIdeal para uso diario, especialmente después de tratamientos faciales.",
    tags:   ["FPS 50", "Hipoalergénico", "UVA + UVB", "Luz Azul", "Amplio espectro", "Resistente al agua", "Libre de aceites", "Efecto hidratante"],
    src:    "images/producto-04.jpg"
  },
  {
    brand:  "Libra · Booster Nº06",
    name:   "Sérum Vitamina C",
    price:  "$22.000",
    short:  "50ml · Sérum antioxidante con Ascorbato de Sodio. Luminosidad e uniformidad.",
    desc:   "Booster Therapy Nº06 — Sérum Antioxidante de Vitamina C de Libra Cosmética.\n\nContiene Ascorbato de Sodio, una forma estable de Vitamina C que ilumina, unifica el tono y combate los radicales libres.\n\nFragrance Free · Paraben Free · Alcohol Free · Cruelty Free.",
    tags:   ["Vitamina C", "Ascorbato de Sodio", "Antioxidante", "Iluminador", "Uniformador de tono", "50ml", "Sin fragancia"],
    src:    "images/producto-05.jpg"
  },
  {
    brand:  "Libra · Booster Nº09",
    name:   "Sérum HyaluB5",
    price:  "$22.000",
    short:  "50ml · Triple hidratación profunda con Ácido Hialurónico LMW & HMW + Pantenol.",
    desc:   "Booster Nº09 HyaluB5 de Libra Cosmética.\n\nFórmula de triple hidratación profunda con dos pesos moleculares de Ácido Hialurónico (LMW & HMW) más D-Pantenol (Vitamina B5). Hidrata en superficie y en profundidad, dejando la piel plump y nutrida.\n\nTambién disponibles en la línea Libra Boosters: Retinol, Ceramidas y más activos — consultá disponibilidad.",
    tags:   ["Ácido Hialurónico", "LMW & HMW", "D-Pantenol", "Vitamina B5", "Triple hidratación", "Plumping", "50ml"],
    src:    "images/producto-06.jpg"
  },
  // Los productos se van a agregar acá — cada uno con este formato:
  // {
  //   brand:  "Nombre de marca",
  //   name:   "Nombre del producto",
  //   price:  "$XX.000",
  //   short:  "Descripción corta (2 líneas)",
  //   desc:   "Descripción completa del producto...",
  //   tags:   ["Ingrediente 1", "Propiedad 2", "Beneficio 3"],
  //   src:    "data:image/jpeg;base64,..." (foto del producto)
  // },
];

const phone = "5491130195432";
const prodCarousel = document.getElementById('prodCarousel');
const pDots        = document.getElementById('pDots');
const prodModal    = document.getElementById('prodModal');
const prodSheet    = document.getElementById('prodSheet');
const sheetScroll  = document.getElementById('sheetScroll');

function buildProducts() {
  prodCarousel.innerHTML = '';
  pDots.innerHTML = '';

  if(!PRODUCTS.length) {
    prodCarousel.innerHTML = '<p style="padding:20px;color:var(--plum-l);font-size:.85rem;font-style:italic;text-align:center;">Productos próximamente...</p>';
    return;
  }

  const ctl = setupCarousel(prodCarousel, pDots, document.getElementById('pPrev'), document.getElementById('pNext'), 'p-active');

  PRODUCTS.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'prod-card';
    card.setAttribute('role','listitem');
    card.setAttribute('tabindex','0');
    card.setAttribute('aria-label', p.name + ' — tocar para ver detalle');
    card.innerHTML = `
      <div class="prod-img-wrap">
        <img src="${p.src}" alt="${p.name}" loading="lazy" decoding="async"/>
      </div>
      <div class="prod-info">
        <span class="prod-brand">${p.brand}</span>
        <div class="prod-name">${p.name}</div>
        <div class="prod-short">${p.short}</div>
        <div class="prod-foot">
          <span class="prod-price">${p.price}</span>
          <span class="prod-cta">Ver detalle ${ICON_ARROW}</span>
        </div>
      </div>`;
    card.addEventListener('click', () => ctl.isActive(card) ? openProdModal(i) : ctl.center(i));
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' ') { e.preventDefault(); openProdModal(i); } });
    prodCarousel.appendChild(card);

    const dot = document.createElement('button');
    dot.className = 'p-dot';
    dot.setAttribute('aria-label', `Producto ${i+1}: ${p.name}`);
    dot.addEventListener('click', () => ctl.center(i));
    pDots.appendChild(dot);
  });
}

// ── Modal detalle producto
let prodReturnFocus = null;
function openProdModal(i) {
  const p = PRODUCTS[i];
  document.getElementById('sheetImg').src   = p.src;
  document.getElementById('sheetImg').alt   = p.name;
  document.getElementById('sheetBrand').textContent = p.brand;
  document.getElementById('sheetName').textContent  = p.name;
  document.getElementById('sheetPrice').textContent = p.price;
  document.getElementById('sheetDesc').textContent  = p.desc;

  const tagsEl = document.getElementById('sheetTags');
  tagsEl.innerHTML = p.tags.map(t => `<span class="sheet-tag">${t}</span>`).join('');

  const msg = encodeURIComponent(`Hola Barbie! Quiero consultar disponibilidad del producto: ${p.name} 🌸`);
  document.getElementById('sheetWa').href = `https://wa.me/${phone}?text=${msg}`;

  prodReturnFocus = document.activeElement;
  prodModal.classList.remove('closing');
  prodSheet.style.transform = '';
  sheetScroll.scrollTop = 0;
  prodModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('sheetClose').focus({ preventScroll:true });
}

let closeTimer = 0;
function closeProdModal() {
  if(!prodModal.classList.contains('open') || prodModal.classList.contains('closing')) return;
  prodModal.classList.add('closing');
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    prodModal.classList.remove('open','closing');
    prodSheet.style.transform = '';
    document.body.style.overflow = '';
    if(prodReturnFocus) prodReturnFocus.focus({ preventScroll:true });
  }, 290);
}

document.getElementById('sheetClose').addEventListener('click', closeProdModal);
prodModal.addEventListener('click', e => { if(e.target === prodModal) closeProdModal(); });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && prodModal.classList.contains('open')) closeProdModal();
});

// deslizar hacia abajo para cerrar la hoja
let sheetY0 = null, sheetDY = 0;
prodSheet.addEventListener('touchstart', e => {
  if(sheetScroll.scrollTop > 0) { sheetY0 = null; return; }
  sheetY0 = e.touches[0].clientY; sheetDY = 0;
  prodSheet.style.transition = 'none';
}, { passive:true });
prodSheet.addEventListener('touchmove', e => {
  if(sheetY0 === null) return;
  sheetDY = e.touches[0].clientY - sheetY0;
  if(sheetDY > 0) prodSheet.style.transform = `translateY(${sheetDY}px)`;
}, { passive:true });
prodSheet.addEventListener('touchend', () => {
  if(sheetY0 === null) return;
  prodSheet.style.transition = '';
  if(sheetDY > 110) closeProdModal();
  else prodSheet.style.transform = '';
  sheetY0 = null;
});

// ═══════════════════════════════
//  INIT
// ═══════════════════════════════
buildCarousel();
buildProducts();
