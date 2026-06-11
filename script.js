/* =============================================
   MODA Store — script.js
   All interactivity: cart, hero, nav, filters,
   product cards, PDP, accordion, scroll effects
   ============================================= */

'use strict';

// ─── DATA STORE ─────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 1, name: 'فستان صيفي أنيق', category: 'clothing',
    price: 349, originalPrice: 499, onSale: true,
    colors: ['white','beige','navy'], sizes: ['XS','S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
      'https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80',
    ],
    description: 'فستان صيفي راقٍ مصنوع من أجود أنواع القطن المصري. يتميز بقصته الأنيقة وخامته الخفيفة المناسبة للمناخ الدافئ. مثالي للسهرات والمناسبات الاجتماعية.',
    isNew: false, rating: 4.8, sku: 'MDFW-2501',
  },
  {
    id: 2, name: 'حذاء جلد كلاسيكي', category: 'shoes',
    price: 599, originalPrice: null, onSale: false,
    colors: ['black','camel','navy'], sizes: ['38','39','40','41','42'],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    ],
    description: 'حذاء رجالي كلاسيكي مصنوع من الجلد الطبيعي عالي الجودة. تصميم أنيق يجمع بين الراحة والأناقة. مناسب للمناسبات الرسمية والعمل.',
    isNew: false, rating: 4.9, sku: 'MDSM-2502',
  },
  {
    id: 3, name: 'حقيبة يد فاخرة', category: 'accessories',
    price: 789, originalPrice: 950, onSale: true,
    colors: ['black','beige','camel'], sizes: ['M'],
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    ],
    description: 'حقيبة يد نسائية فاخرة بتصميم عصري. مصنوعة من جلد حقيقي عالي الجودة مع تفاصيل ذهبية أنيقة. سعة واسعة مع جيوب داخلية منظمة.',
    isNew: true, rating: 4.7, sku: 'MDAB-2503',
  },
  {
    id: 4, name: 'بلوزة كاجوال مودرن', category: 'clothing',
    price: 199, originalPrice: null, onSale: false,
    colors: ['white','beige','green'], sizes: ['XS','S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
    ],
    description: 'بلوزة عصرية خفيفة مناسبة للاستخدام اليومي. قماش ناعم وقصة مريحة تناسب مختلف الأجسام.',
    isNew: true, rating: 4.5, sku: 'MDFW-2504',
  },
  {
    id: 5, name: 'حذاء رياضي بريميوم', category: 'shoes',
    price: 449, originalPrice: 580, onSale: true,
    colors: ['white','black','navy'], sizes: ['38','39','40','41','42','43'],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    ],
    description: 'حذاء رياضي فاخر بتقنية متطورة لامتصاص الصدمات. مناسب للرياضة والاستخدام اليومي الأنيق.',
    isNew: false, rating: 4.6, sku: 'MDSM-2505',
  },
  {
    id: 6, name: 'ساعة كلاسيك أنالوج', category: 'accessories',
    price: 1250, originalPrice: null, onSale: false,
    colors: ['black','camel'], sizes: ['M'],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    ],
    description: 'ساعة رجالية كلاسيكية بحركة سويسرية دقيقة. إطار من الفولاذ المقاوم للصدأ مع زجاج ياقوت مقاوم للخدش.',
    isNew: false, rating: 4.9, sku: 'MDAW-2506',
  },
  {
    id: 7, name: 'عباءة أنيقة مودرن', category: 'clothing',
    price: 550, originalPrice: 720, onSale: true,
    colors: ['black','navy','beige'], sizes: ['S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    ],
    description: 'عباءة عصرية بتفاصيل راقية وقصة أنيقة. مصنوعة من قماش الكريب الفاخر ذو السقوط الجميل.',
    isNew: false, rating: 4.7, sku: 'MDFW-2507',
  },
  {
    id: 8, name: 'حذاء صندل فاخر', category: 'shoes',
    price: 320, originalPrice: null, onSale: false,
    colors: ['camel','black','white'], sizes: ['36','37','38','39','40'],
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80',
    ],
    description: 'صندل نسائي أنيق مصنوع من الجلد الطبيعي. تصميم بسيط وراقٍ مناسب لمختلف المناسبات.',
    isNew: true, rating: 4.5, sku: 'MDSF-2508',
  },
  {
    id: 9, name: 'نظارة شمسية عصرية', category: 'accessories',
    price: 380, originalPrice: 450, onSale: true,
    colors: ['black','camel'], sizes: ['M'],
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    ],
    description: 'نظارة شمسية بعدسات UV400 للحماية الكاملة. إطار أسيتات خفيف الوزن بتصميم عصري.',
    isNew: false, rating: 4.4, sku: 'MDAG-2509',
  },
  {
    id: 10, name: 'جاكيت جينز كلاسيك', category: 'clothing',
    price: 420, originalPrice: null, onSale: false,
    colors: ['navy','beige'], sizes: ['S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
    ],
    description: 'جاكيت جينز كلاسيكي بقصة مودرن. مصنوع من قماش جينز عالي الجودة مريح ومتين.',
    isNew: true, rating: 4.6, sku: 'MDMJ-2510',
  },
  {
    id: 11, name: 'كيس يد بوشيت', category: 'accessories',
    price: 290, originalPrice: null, onSale: false,
    colors: ['black','beige','white'], sizes: ['M'],
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    ],
    description: 'حقيبة بوشيت صغيرة أنيقة مثالية للمناسبات المسائية. مع حزام قابل للفصل.',
    isNew: true, rating: 4.3, sku: 'MDAC-2511',
  },
  {
    id: 12, name: 'بنطال كلاسيك رجالي', category: 'clothing',
    price: 299, originalPrice: 380, onSale: true,
    colors: ['navy','black','beige'], sizes: ['S','M','L','XL'],
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
    ],
    description: 'بنطال رسمي كلاسيكي بقصة ضيقة أنيقة. مصنوع من قماش الكتان المريح المناسب للأجواء الدافئة.',
    isNew: false, rating: 4.5, sku: 'MDMP-2512',
  },
];

// Color hex map for display
const COLOR_MAP = {
  white: '#F5F5F5', black: '#111111', beige: '#D4B896',
  navy: '#1B2A5A', camel: '#C19A6B', green: '#4A6741',
};

// ─── CART MODULE ─────────────────────────────────────────────────────────────

const Cart = (() => {
  let items = JSON.parse(localStorage.getItem('moda_cart') || '[]');

  const save = () => {
    localStorage.setItem('moda_cart', JSON.stringify(items));
    updateUI();
  };

  const add = (product, qty = 1, color = '', size = '') => {
    const key = `${product.id}-${color}-${size}`;
    const existing = items.find(i => i.key === key);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      items.push({ key, id: product.id, name: product.name, price: product.price, image: product.image, color, size, qty });
    }
    save();
    showToast(`✓ تم إضافة «${product.name}» إلى السلة`);
    bumpCartIcon();
  };

  const remove = (key) => {
    items = items.filter(i => i.key !== key);
    save();
  };

  const updateQty = (key, qty) => {
    const item = items.find(i => i.key === key);
    if (item) { item.qty = Math.max(1, Math.min(qty, 10)); save(); }
  };

  const clear = () => { items = []; save(); };

  const count = () => items.reduce((s, i) => s + i.qty, 0);
  const subtotal = () => items.reduce((s, i) => s + i.price * i.qty, 0);
  const getItems = () => [...items];

  const updateUI = () => {
    const el = document.getElementById('cartCount');
    if (!el) return;
    const n = count();
    el.textContent = n;
    el.dataset.empty = n === 0 ? 'true' : 'false';
  };

  updateUI();
  return { add, remove, updateQty, clear, count, subtotal, getItems };
})();

// ─── TOAST ───────────────────────────────────────────────────────────────────

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function bumpCartIcon() {
  const el = document.getElementById('cartCount');
  if (!el) return;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 400);
}

// ─── HEADER SCROLL ───────────────────────────────────────────────────────────

const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
}

// ─── MOBILE MENU ─────────────────────────────────────────────────────────────

const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
}

// ─── HERO SLIDER ─────────────────────────────────────────────────────────────

(function initHero() {
  const slides = document.querySelectorAll('.hero__slide');
  const dots = document.querySelectorAll('.hero__dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  const go = (n) => {
    slides[current].classList.remove('hero__slide--active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('hero__slide--active');
    dots[current]?.classList.add('active');
    // Re-trigger hero text animation
    const content = slides[current].querySelector('.hero__content');
    if (content) {
      content.querySelectorAll('.hero__eyebrow,.hero__title,.hero__sub,.hero__actions').forEach(el => {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      });
    }
  };

  const autoPlay = () => { timer = setInterval(() => go(current + 1), 5500); };
  const resetAuto = () => { clearInterval(timer); autoPlay(); };

  document.getElementById('heroNext')?.addEventListener('click', () => { go(current + 1); resetAuto(); });
  document.getElementById('heroPrev')?.addEventListener('click', () => { go(current - 1); resetAuto(); });
  dots.forEach(dot => dot.addEventListener('click', () => { go(+dot.dataset.slide); resetAuto(); }));
  autoPlay();
})();

// ─── SCROLL REVEAL ───────────────────────────────────────────────────────────

(function initReveal() {
  const els = document.querySelectorAll('.product-card, .cat-card, .trust__item, .section-header, .promo-banner__text, .promo-banner__img');
  if (!els.length) return;
  els.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
})();

// ─── PRODUCT CARD BUILDER ────────────────────────────────────────────────────

function buildProductCard(p) {
  const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const badge = p.onSale ? `<span class="product-card__badge">-${discount}%</span>` : p.isNew ? `<span class="product-card__badge product-card__badge--new">جديد</span>` : '';
  const origPrice = p.originalPrice ? `<span class="price-original">${p.originalPrice.toLocaleString()} ر.س</span>` : '';
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));

  return `
    <article class="product-card reveal" data-id="${p.id}">
      <div class="product-card__img-wrap" onclick="location.href='product.html?id=${p.id}'">
        ${badge}
        <img class="product-card__img" src="${p.image}" alt="${p.name}" loading="lazy" />
        <button class="product-card__wishlist" aria-label="أضف للمفضلة" onclick="event.stopPropagation(); toggleWishlist(this)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <button class="product-card__quick-add" onclick="event.stopPropagation(); quickAdd(${p.id})">
          + أضف إلى السلة
        </button>
      </div>
      <div class="product-card__body" onclick="location.href='product.html?id=${p.id}'" style="cursor:pointer">
        <p class="product-card__category">${{ clothing:'ملابس', shoes:'أحذية', accessories:'إكسسوارات' }[p.category]}</p>
        <h3 class="product-card__name">${p.name}</h3>
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">
          <span style="color:var(--color-gold);font-size:0.75rem;letter-spacing:1px">${stars}</span>
          <span style="font-size:0.7rem;color:var(--color-ink-soft)">(${p.rating})</span>
        </div>
        <div class="product-card__price">
          <span class="price-current ${p.onSale ? 'price-sale' : ''}">${p.price.toLocaleString()} ر.س</span>
          ${origPrice}
        </div>
      </div>
    </article>
  `;
}

function quickAdd(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  Cart.add(p, 1, p.colors[0] || '', p.sizes[0] || '');
}

function toggleWishlist(btn) {
  btn.classList.toggle('active');
  const isActive = btn.classList.contains('active');
  btn.querySelector('svg').setAttribute('fill', isActive ? 'var(--color-sale)' : 'none');
  showToast(isActive ? '♥ تمت الإضافة للمفضلة' : 'تمت الإزالة من المفضلة');
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────

const featuredGrid = document.getElementById('featuredGrid');
if (featuredGrid) {
  const featured = PRODUCTS.filter(p => p.rating >= 4.7 || p.onSale).slice(0, 4);
  featuredGrid.innerHTML = featured.map(buildProductCard).join('');
  initRevealNew();
}

const newGrid = document.getElementById('newGrid');
if (newGrid) {
  const newest = PRODUCTS.filter(p => p.isNew).slice(0, 4);
  newGrid.innerHTML = newest.map(buildProductCard).join('');
  initRevealNew();
}

function initRevealNew() {
  document.querySelectorAll('.reveal:not(.observed)').forEach(el => {
    el.classList.add('observed');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    io.observe(el);
  });
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────

const productsGrid = document.getElementById('productsGrid');
if (productsGrid) {
  let activeFilters = { cat: 'all', priceMax: 2000, size: 'all', color: 'all', onSale: false, sort: 'default' };
  let currentPage = 1;
  const PER_PAGE = 9;

  // Read URL params
  const params = new URLSearchParams(window.location.search);
  if (params.get('cat')) activeFilters.cat = params.get('cat');
  if (params.get('sale')) activeFilters.onSale = true;

  // Sync UI to initial state
  if (activeFilters.cat !== 'all') {
    const radio = document.querySelector(`input[name="cat"][value="${activeFilters.cat}"]`);
    if (radio) radio.checked = true;
  }
  if (activeFilters.onSale) {
    const toggle = document.getElementById('onSale');
    if (toggle) toggle.checked = true;
  }

  // Page title
  const titles = { clothing: 'ملابس', shoes: 'أحذية', accessories: 'إكسسوارات', all: 'جميع المنتجات' };
  const pageTitle = document.getElementById('pageTitle');
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  if (pageTitle) pageTitle.textContent = titles[activeFilters.cat] || 'جميع المنتجات';
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = titles[activeFilters.cat] || 'جميع المنتجات';

  function getFiltered() {
    return PRODUCTS
      .filter(p => activeFilters.cat === 'all' || p.category === activeFilters.cat)
      .filter(p => p.price <= activeFilters.priceMax)
      .filter(p => activeFilters.size === 'all' || p.sizes.includes(activeFilters.size))
      .filter(p => activeFilters.color === 'all' || p.colors.includes(activeFilters.color))
      .filter(p => !activeFilters.onSale || p.onSale)
      .sort((a, b) => {
        if (activeFilters.sort === 'price-asc') return a.price - b.price;
        if (activeFilters.sort === 'price-desc') return b.price - a.price;
        if (activeFilters.sort === 'name-asc') return a.name.localeCompare(b.name, 'ar');
        return 0;
      });
  }

  function render() {
    const all = getFiltered();
    const total = all.length;
    const pages = Math.ceil(total / PER_PAGE);
    currentPage = Math.min(currentPage, pages || 1);
    const slice = all.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

    productsGrid.innerHTML = slice.length
      ? slice.map(buildProductCard).join('')
      : `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--color-ink-soft)">
           <p style="font-size:2rem;margin-bottom:12px">🔍</p>
           <h3 style="margin-bottom:8px">لا توجد منتجات</h3>
           <p>حاول تغيير معايير البحث</p>
         </div>`;

    const countEl = document.getElementById('productsCount');
    if (countEl) countEl.textContent = `عرض ${total} منتج`;

    // Pagination
    const pag = document.getElementById('pagination');
    if (pag) {
      if (pages <= 1) { pag.innerHTML = ''; return; }
      let html = '';
      for (let i = 1; i <= pages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
      }
      pag.innerHTML = html;
      pag.querySelectorAll('.page-btn').forEach(btn => {
        btn.addEventListener('click', () => { currentPage = +btn.dataset.page; render(); window.scrollTo({ top: 300, behavior: 'smooth' }); });
      });
    }
    initRevealNew();
  }

  // Filter event listeners
  document.querySelectorAll('input[name="cat"]').forEach(r => r.addEventListener('change', () => { activeFilters.cat = r.value; currentPage = 1; render(); }));

  const priceInput = document.getElementById('priceMax');
  const priceVal = document.getElementById('priceVal');
  if (priceInput) {
    priceInput.addEventListener('input', () => {
      activeFilters.priceMax = +priceInput.value;
      if (priceVal) priceVal.textContent = `${priceInput.value} ر.س`;
      currentPage = 1; render();
    });
  }

  document.querySelectorAll('.size-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilters.size = btn.dataset.size;
      currentPage = 1; render();
    });
  });

  document.querySelectorAll('.color-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilters.color = btn.dataset.color;
      currentPage = 1; render();
    });
  });

  const onSaleToggle = document.getElementById('onSale');
  if (onSaleToggle) onSaleToggle.addEventListener('change', () => { activeFilters.onSale = onSaleToggle.checked; currentPage = 1; render(); });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.addEventListener('change', () => { activeFilters.sort = sortSelect.value; render(); });

  document.getElementById('clearFilters')?.addEventListener('click', () => {
    activeFilters = { cat: 'all', priceMax: 2000, size: 'all', color: 'all', onSale: false, sort: 'default' };
    document.querySelector('input[name="cat"][value="all"]').checked = true;
    document.querySelectorAll('.size-chip').forEach((b, i) => b.classList.toggle('active', i === 0));
    document.querySelectorAll('.color-chip').forEach((b, i) => b.classList.toggle('active', i === 0));
    if (priceInput) { priceInput.value = 2000; if (priceVal) priceVal.textContent = '2000 ر.س'; }
    if (onSaleToggle) onSaleToggle.checked = false;
    if (sortSelect) sortSelect.value = 'default';
    currentPage = 1; render();
  });

  // View toggle
  document.getElementById('gridView')?.addEventListener('click', () => {
    productsGrid.classList.remove('list-view');
    document.getElementById('gridView').classList.add('active');
    document.getElementById('listView').classList.remove('active');
  });
  document.getElementById('listView')?.addEventListener('click', () => {
    productsGrid.classList.add('list-view');
    document.getElementById('listView').classList.add('active');
    document.getElementById('gridView').classList.remove('active');
  });

  // Mobile filter
  const mobileBtn = document.getElementById('mobileFilterBtn');
  const sidebar = document.getElementById('filtersSidebar');
  if (mobileBtn && sidebar) {
    mobileBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', e => {
      if (!sidebar.contains(e.target) && !mobileBtn.contains(e.target)) sidebar.classList.remove('open');
    });
  }

  render();
}

// ─── PRODUCT DETAIL PAGE ─────────────────────────────────────────────────────

const pdpSection = document.getElementById('pdpSection');
if (pdpSection) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  let selectedColor = product.colors[0];
  let selectedSize = product.sizes[0];

  // Populate fields
  document.getElementById('pdpBreadcrumb').textContent = product.name;
  document.getElementById('pdpTitle').textContent = product.name;
  document.getElementById('pdpCategory').textContent = { clothing:'ملابس', shoes:'أحذية', accessories:'إكسسوارات' }[product.category];
  document.getElementById('pdpDesc').textContent = product.description;
  document.getElementById('pdpSku').textContent = product.sku;
  document.title = `${product.name} — MODA`;

  // Price
  const priceEl = document.getElementById('pdpPrice');
  if (product.onSale && product.originalPrice) {
    const disc = Math.round((1 - product.price / product.originalPrice) * 100);
    priceEl.innerHTML = `
      <span class="price-current price-sale">${product.price.toLocaleString()} ر.س</span>
      <span class="price-original">${product.originalPrice.toLocaleCompare} ${product.originalPrice.toLocaleString()} ر.س</span>
      <span class="product-card__badge" style="position:static;margin-right:8px">-${disc}%</span>
    `;
    const badge = document.getElementById('pdpBadge');
    badge.style.display = 'block';
    badge.textContent = `-${disc}%`;
  } else {
    priceEl.innerHTML = `<span class="price-current">${product.price.toLocaleString()} ر.س</span>`;
  }

  // Stars
  const starsEl = document.querySelector('.pdp__rating .stars');
  if (starsEl) starsEl.textContent = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));

  // Main image
  const mainImg = document.getElementById('pdpMainImg');
  mainImg.src = product.images[0];
  mainImg.alt = product.name;

  // Thumbnails
  const thumbsEl = document.getElementById('pdpThumbs');
  thumbsEl.innerHTML = product.images.map((src, i) => `
    <div class="pdp__thumb ${i === 0 ? 'active' : ''}" data-src="${src}">
      <img src="${src}" alt="${product.name} - ${i + 1}" loading="lazy" />
    </div>
  `).join('');
  thumbsEl.querySelectorAll('.pdp__thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbsEl.querySelectorAll('.pdp__thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.src = thumb.dataset.src;
    });
  });

  // Colors
  const colorsEl = document.getElementById('pdpColors');
  const selectedColorEl = document.getElementById('selectedColor');
  const colorNames = { white:'أبيض', black:'أسود', beige:'بيج', navy:'أزرق داكن', camel:'كاميل', green:'أخضر' };
  if (colorsEl) {
    colorsEl.innerHTML = product.colors.map((c, i) => `
      <button class="pdp__color-btn ${i === 0 ? 'active' : ''}" 
              data-color="${c}" style="--c:${COLOR_MAP[c] || '#ccc'}" 
              title="${colorNames[c] || c}"></button>
    `).join('');
    selectedColorEl.textContent = colorNames[product.colors[0]] || product.colors[0];
    colorsEl.querySelectorAll('.pdp__color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        colorsEl.querySelectorAll('.pdp__color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = btn.dataset.color;
        selectedColorEl.textContent = colorNames[selectedColor] || selectedColor;
      });
    });
  }

  // Sizes
  const sizesEl = document.getElementById('pdpSizes');
  const selectedSizeEl = document.getElementById('selectedSize');
  if (sizesEl) {
    sizesEl.innerHTML = product.sizes.map((s, i) => `
      <button class="pdp__size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
    `).join('');
    selectedSizeEl.textContent = product.sizes[0];
    sizesEl.querySelectorAll('.pdp__size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sizesEl.querySelectorAll('.pdp__size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.dataset.size;
        selectedSizeEl.textContent = selectedSize;
      });
    });
  }

  // Qty
  const qtyInput = document.getElementById('qtyInput');
  document.getElementById('qtyMinus')?.addEventListener('click', () => { if (+qtyInput.value > 1) qtyInput.value--; });
  document.getElementById('qtyPlus')?.addEventListener('click', () => { if (+qtyInput.value < 10) qtyInput.value++; });

  // Add to cart
  document.getElementById('addToCartBtn')?.addEventListener('click', () => {
    const btn = document.getElementById('addToCartBtn');
    btn.textContent = '✓ تمت الإضافة!';
    btn.style.background = 'var(--color-success)';
    Cart.add(product, +qtyInput.value, selectedColor, selectedSize);
    setTimeout(() => {
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> أضف إلى السلة`;
      btn.style.background = '';
    }, 2000);
  });

  // Wishlist
  document.getElementById('wishlistBtn')?.addEventListener('click', function() {
    this.classList.toggle('active');
    this.querySelector('svg').setAttribute('fill', this.classList.contains('active') ? 'var(--color-sale)' : 'none');
    showToast(this.classList.contains('active') ? '♥ تمت الإضافة للمفضلة' : 'تمت الإزالة من المفضلة');
  });

  // Accordion
  document.querySelectorAll('.accordion__head').forEach(head => {
    head.addEventListener('click', () => {
      const body = head.nextElementSibling;
      const isOpen = head.classList.contains('open');
      document.querySelectorAll('.accordion__head').forEach(h => {
        h.classList.remove('open');
        h.nextElementSibling.style.maxHeight = '0';
      });
      if (!isOpen) {
        head.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // Related products
  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
    relatedGrid.innerHTML = related.map(buildProductCard).join('');
    initRevealNew();
  }
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────

const cartLayout = document.getElementById('cartLayout');
if (cartLayout) {
  const SHIPPING_THRESHOLD = 200;
  const SHIPPING_COST = 25;

  function renderCart() {
    const items = Cart.getItems();
    Cart.getItems(); // refresh count

    if (!items.length) {
      cartLayout.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <h2>سلتك فارغة</h2>
          <p>لم تقم بإضافة أي منتجات إلى سلتك بعد</p>
          <a href="products.html" class="btn btn--primary btn--lg">تسوق الآن</a>
        </div>
      `;
      document.getElementById('suggestedSection').style.display = 'block';
      const sg = document.getElementById('suggestedGrid');
      if (sg) {
        sg.innerHTML = PRODUCTS.slice(0, 4).map(buildProductCard).join('');
        initRevealNew();
      }
      return;
    }

    const subtotal = Cart.subtotal();
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shipping;

    cartLayout.innerHTML = `
      <div class="cart-items">
        <div class="cart-items__header">
          <h2>المنتجات (${items.length})</h2>
          <button onclick="Cart.clear(); renderCart()" style="font-size:0.8rem;color:var(--color-ink-soft);cursor:pointer">إفراغ السلة</button>
        </div>
        ${items.map(item => `
          <div class="cart-item" id="item-${item.key.replace(/[^a-z0-9]/gi,'')}">
            <div class="cart-item__img">
              <img src="${item.image}" alt="${item.name}" />
            </div>
            <div class="cart-item__body">
              <div>
                <a href="product.html?id=${item.id}" class="cart-item__name">${item.name}</a>
                <p class="cart-item__variant">
                  ${item.color ? `اللون: ${item.color}` : ''}
                  ${item.size ? ` | المقاس: ${item.size}` : ''}
                </p>
              </div>
              <div class="cart-item__actions">
                <div class="cart-item__qty">
                  <button class="cart-item__qty-btn" onclick="updateItemQty('${item.key}', ${item.qty - 1})">−</button>
                  <div class="cart-item__qty-val">${item.qty}</div>
                  <button class="cart-item__qty-btn" onclick="updateItemQty('${item.key}', ${item.qty + 1})">+</button>
                </div>
                <span class="cart-item__price">${(item.price * item.qty).toLocaleString()} ر.س</span>
                <button class="cart-item__remove" onclick="removeItem('${item.key}')">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                  حذف
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="cart-summary">
        <h3>ملخص الطلب</h3>
        <div class="cart-summary__row">
          <span>المجموع الجزئي</span>
          <span class="val">${subtotal.toLocaleString()} ر.س</span>
        </div>
        <div class="cart-summary__row">
          <span>الشحن</span>
          <span class="val" style="${shipping === 0 ? 'color:var(--color-success);font-weight:700' : ''}">${shipping === 0 ? 'مجاني ✓' : shipping + ' ر.س'}</span>
        </div>
        ${shipping > 0 ? `<p style="font-size:0.75rem;color:var(--color-gold);margin:-8px 0 8px;text-align:start">أضف ${(SHIPPING_THRESHOLD - subtotal).toLocaleString()} ر.س للحصول على شحن مجاني</p>` : ''}
        <div class="coupon-field">
          <input type="text" placeholder="كود الخصم" id="couponInput" />
          <button class="btn btn--outline" onclick="applyCoupon()" style="padding:8px 16px;font-size:0.8rem">تطبيق</button>
        </div>
        <div class="cart-summary__row total">
          <span>الإجمالي</span>
          <span class="val">${total.toLocaleString()} ر.س</span>
        </div>
        <button class="btn btn--gold btn--full btn--lg checkout-btn" onclick="showToast('🚀 سيتم توجيهك لصفحة الدفع قريبًا!')">
          إتمام الشراء ←
        </button>
        <a href="products.html" style="display:block;text-align:center;margin-top:12px;font-size:0.85rem;color:var(--color-ink-soft)">← متابعة التسوق</a>
      </div>
    `;

    document.getElementById('suggestedSection').style.display = 'block';
    const sg = document.getElementById('suggestedGrid');
    if (sg) {
      const ids = items.map(i => i.id);
      const suggestions = PRODUCTS.filter(p => !ids.includes(p.id)).slice(0, 4);
      sg.innerHTML = suggestions.map(buildProductCard).join('');
      initRevealNew();
    }
  }

  window.updateItemQty = (key, qty) => { Cart.updateQty(key, qty); renderCart(); };
  window.removeItem = (key) => { Cart.remove(key); renderCart(); };
  window.applyCoupon = () => {
    const val = document.getElementById('couponInput')?.value.trim().toUpperCase();
    if (val === 'MODA10') showToast('✓ تم تطبيق كود الخصم: خصم 10%');
    else showToast('❌ كود الخصم غير صحيح');
  };

  renderCart();
}

// ─── ACCORDION (standalone) ──────────────────────────────────────────────────

if (!pdpSection) {
  document.querySelectorAll('.accordion__head').forEach(head => {
    head.addEventListener('click', () => {
      const body = head.nextElementSibling;
      const isOpen = head.classList.contains('open');
      document.querySelectorAll('.accordion__head').forEach(h => {
        h.classList.remove('open');
        if (h.nextElementSibling) h.nextElementSibling.style.maxHeight = '0';
      });
      if (!isOpen) {
        head.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

// ─── CART COUNT INIT ─────────────────────────────────────────────────────────

document.querySelectorAll('#cartCount').forEach(el => {
  const n = Cart.count();
  el.textContent = n;
  el.dataset.empty = n === 0 ? 'true' : 'false';
});
