// ===================== APP.JS =====================
// Full application logic for QuickBite

// ─── STATE ───────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('qb_cart') || '[]');
let currentFilter = 'all';
let heroIdx = 0;
let reviewIdx = 0;
let modalItem = null;
let modalQty = 1;
let modalSize = 'Regular';
let modalAddons = [];
let dishesShown = 9;
let trackingInterval = null;

// ─── DOM READY ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
});

// ─── LOADER ───────────────────────────────────────
function initLoader() {
  const fill    = document.getElementById('loaderFill');
  const text    = document.getElementById('loaderText');
  const emoji   = document.getElementById('loaderEmoji');
  const loader  = document.getElementById('loader');
  const texts   = ['Firing up the kitchen...','Chopping fresh ingredients...','Warming up the oven...','Almost ready to serve...','Your feast awaits! 🎉'];
  const emojis  = ['🍕','🍔','🍜','🍣','🍛'];
  let pct = 0;
  let step = 0;

  const interval = setInterval(() => {
    pct += Math.random() * 18 + 5;
    if (pct > 100) pct = 100;
    fill.style.width = pct + '%';
    step = Math.floor((pct / 100) * (texts.length - 1));
    text.textContent = texts[step];
    emoji.textContent = emojis[step % emojis.length];
    if (pct >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.transform = 'scale(1.05)';
        setTimeout(() => {
          loader.style.display = 'none';
          initApp();
        }, 600);
      }, 500);
    }
  }, 120);
}

// ─── INIT APP ─────────────────────────────────────
function initApp() {
  initCursor();
  initParticles();
  buildCategories();
  buildDishes();
  buildRestaurants();
  buildReviews();
  initHeroCarousel();
  initNav();
  initScrollReveal();
  initCartUI();
  initSearchUI();
  initFilterTabs();
  initCarouselControls();
  initLiveCount();
  updateCartBadge();
  initScrollCounters();
  initNavLinks();
  initSmoothScroll();
}

// ─── CUSTOM CURSOR ────────────────────────────────
function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;

  // Use transform instead of left/top — GPU-accelerated, zero lag
  // Ring uses slight lerp but fast (0.35) so it feels intentional not laggy
  let mx = 0, my = 0, rx = 0, ry = 0;
  let rafId;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    // Move cursor dot INSTANTLY via transform — no lag at all
    cursor.style.transform = `translate(${mx - 7}px, ${my - 7}px)`;
  }, { passive: true });

  function animRing() {
    // Ring follows with very small, fast lerp — feels like a "trail" not "lag"
    rx += (mx - rx) * 0.35;
    ry += (my - ry) * 0.35;
    ring.style.transform = `translate(${rx - 21}px, ${ry - 21}px)`;
    rafId = requestAnimationFrame(animRing);
  }
  animRing();

  const grow   = () => { cursor.style.width='22px'; cursor.style.height='22px'; ring.style.opacity='.2'; ring.style.width='56px'; ring.style.height='56px'; };
  const shrink = () => { cursor.style.width='14px'; cursor.style.height='14px'; ring.style.opacity='.6'; ring.style.width='42px'; ring.style.height='42px'; };

  document.addEventListener('mouseover', e => {
    if (e.target.closest('button,a,.dish-card,.cat-card,.restaurant-card,.store-btn,.review-card,.how-card')) grow();
    else shrink();
  }, { passive: true });
}

// ─── PARTICLE CANVAS ──────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  let W, H, particles = [];
  let paused = false;

  // Pause when tab not visible — saves CPU
  document.addEventListener('visibilitychange', () => { paused = document.hidden; });

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const EMOJIS = ['🍕','🍔','🍜','🍣','🍛','🍦','☕','🥗'];

  class Particle {
    constructor(spreadY) {
      this.reset(spreadY);
    }
    reset(spreadY) {
      this.x     = Math.random() * W;
      this.y     = spreadY !== undefined ? Math.random() * H : H + 40;
      this.size  = Math.random() * 12 + 8;
      this.speed = Math.random() * 0.4 + 0.15;
      this.alpha = Math.random() * 0.25 + 0.08;
      this.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      this.rot   = Math.random() * 360;
      this.rotS  = (Math.random() - 0.5) * 0.8;
      this.drift = (Math.random() - 0.5) * 0.3;
    }
    update() {
      this.y   -= this.speed;
      this.x   += this.drift;
      this.rot += this.rotS;
      if (this.y < -40) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.font = this.size + 'px serif';
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot * Math.PI / 180);
      ctx.fillText(this.emoji, -this.size / 2, this.size / 2);
      ctx.restore();
    }
  }

  // Reduced from 28 → 12 particles
  for (let i = 0; i < 12; i++) particles.push(new Particle(true));

  let lastTime = 0;
  function animate(ts) {
    if (!paused) {
      // Throttle to ~30fps for particles — plenty smooth, half the CPU
      if (ts - lastTime > 33) {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        lastTime = ts;
      }
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

// ─── BUILD CATEGORIES ─────────────────────────────
function buildCategories() {
  const grid = document.getElementById('catGrid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map((c, i) => `
    <div class="cat-card stagger-child" style="--cat-color:${c.color};animation-delay:${i*0.07}s" 
         onclick="filterByCategory('${c.id}')">
      <span class="cat-emoji">${c.emoji}</span>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count} places</div>
    </div>
  `).join('');
  setTimeout(() => grid.querySelectorAll('.stagger-child').forEach(el => el.classList.add('visible')), 100);
}

function filterByCategory(cat) {
  currentFilter = cat;
  document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    document.querySelectorAll('.filter-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.cat === cat);
    });
    buildDishes();
  }, 400);
}

// ─── BUILD DISHES ─────────────────────────────────
function buildDishes(reset = true) {
  const grid = document.getElementById('dishesGrid');
  if (!grid) return;
  if (reset) dishesShown = 9;

  const filtered = currentFilter === 'all' ? DISHES : DISHES.filter(d => d.cat === currentFilter);
  const shown    = filtered.slice(0, dishesShown);

  grid.innerHTML = shown.map((d, i) => `
    <div class="dish-card" style="animation-delay:${i*0.07}s" data-id="${d.id}">
      <div class="dish-img" style="background:${d.imgBg}">
        <span class="dish-emoji-anim">${d.emoji}</span>
        <div class="dish-badge" style="background:${d.badgeColor}">${d.badge}</div>
        <button class="dish-quick-add" onclick="event.stopPropagation();quickAddToCart(${d.id})">+</button>
      </div>
      <div class="dish-body" onclick="openItemModal(${d.id})">
        <div class="dish-name">${d.name}</div>
        <div class="dish-desc">${d.desc}</div>
        <div class="dish-tags">
          <span class="dish-tag">🔥 ${d.calories} kcal</span>
          <span class="dish-tag">⭐ ${d.rating}</span>
          <span class="dish-tag">🕐 ${d.time}m</span>
        </div>
        <div class="dish-footer">
          <div class="dish-price">₹${d.price}</div>
          <button class="cart-btn" onclick="event.stopPropagation();quickAddToCart(${d.id})">🛒 Add</button>
        </div>
      </div>
    </div>
  `).join('');

  // animate in
  setTimeout(() => {
    grid.querySelectorAll('.dish-card').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }, 50);

  // load more button
  const btn = document.getElementById('loadMoreBtn');
  if (btn) {
    btn.style.display = filtered.length > dishesShown ? 'inline-flex' : 'none';
  }
}

// ─── BUILD RESTAURANTS ────────────────────────────
function buildRestaurants() {
  const grid = document.getElementById('restaurantsGrid');
  if (!grid) return;
  grid.innerHTML = RESTAURANTS.map((r, i) => `
    <div class="restaurant-card stagger-child" style="animation-delay:${i*0.08}s"
         onclick="openRestaurant(${r.id})">
      <div class="rest-header" style="background:linear-gradient(135deg,${r.color}22,${r.color}08)">
        <span class="rest-emoji">${r.emoji}</span>
        <span class="rest-tag">${r.tag}</span>
      </div>
      <div class="rest-body">
        <div class="rest-name">${r.name}</div>
        <div class="rest-cuisine">${r.cuisine}</div>
        <div class="rest-meta">
          <span>⭐ ${r.rating}</span>
          <span>🕐 ${r.time} min</span>
          <span>🛒 Min ₹${r.minOrder}</span>
        </div>
        <div class="rest-promo">🎁 ${r.promo}</div>
      </div>
    </div>
  `).join('');
  setTimeout(() => grid.querySelectorAll('.stagger-child').forEach(el => el.classList.add('visible')), 100);
}

// ─── BUILD REVIEWS ────────────────────────────────
function buildReviews() {
  const track = document.getElementById('reviewsTrack');
  const dots  = document.getElementById('reviewDots');
  if (!track || !dots) return;

  track.innerHTML = REVIEWS.map(r => `
    <div class="review-slide">
      <div class="review-card">
        <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div>
        <p class="review-text">"${r.text}"</p>
        <div class="reviewer">
          <div class="reviewer-avatar" style="background:linear-gradient(135deg,${r.bg})">${r.avatar}</div>
          <div>
            <div class="reviewer-name">${r.name}</div>
            <div class="reviewer-loc">📍 ${r.loc}</div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  dots.innerHTML = REVIEWS.map((_, i) => `<span class="dot ${i===0?'active':''}" onclick="goToReview(${i})"></span>`).join('');
}

// ─── HERO CAROUSEL ────────────────────────────────
function initHeroCarousel() {
  const scene    = document.getElementById('foodScene');
  const card     = document.getElementById('foodCard3d');
  const addBtn   = document.getElementById('heroAddBtn');
  const cardDots = document.querySelectorAll('.card-dots .dot');

  // 3D tilt
  if (scene && card) {
    scene.addEventListener('mousemove', e => {
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2) / (r.width/2);
      const y = (e.clientY - r.top  - r.height/2) / (r.height/2);
      card.style.animation = 'none';
      card.style.transform = `rotateX(${-y*14}deg) rotateY(${x*16}deg) translateZ(30px)`;
    });
    scene.addEventListener('mouseleave', () => {
      card.style.animation = 'float3d 6s ease-in-out infinite';
    });
  }

  // card dots
  cardDots.forEach(d => {
    d.addEventListener('click', () => {
      heroIdx = +d.dataset.idx;
      updateHeroCard();
    });
  });

  // add btn on hero card
  if (addBtn) addBtn.addEventListener('click', () => {
    const item = HERO_CARDS[heroIdx];
    const dish = DISHES.find(d => d.id === item.id);
    if (dish) { addToCart(dish); showCart(); }
  });

  // auto-cycle
  setInterval(() => {
    heroIdx = (heroIdx + 1) % HERO_CARDS.length;
    updateHeroCard();
  }, 3800);

  updateHeroCard();

  // rotating headline words
  const words = ['Hits Different','Tastes Amazing','Arrives Fast','Makes You Happy','Changes Everything'];
  let wi = 0;
  const wordEl = document.getElementById('rotatingWord');
  setInterval(() => {
    if (!wordEl) return;
    wordEl.style.opacity = '0';
    wordEl.style.transform = 'translateY(10px)';
    setTimeout(() => {
      wi = (wi+1) % words.length;
      wordEl.textContent = words[wi];
      wordEl.style.opacity = '1';
      wordEl.style.transform = 'translateY(0)';
    }, 350);
  }, 2800);
}

function updateHeroCard() {
  const c = HERO_CARDS[heroIdx];
  const fields = {
    '#heroEmoji': c.emoji,
    '#heroLabel': c.name,
    '#heroMeta':  c.meta,
    '#heroPrice': c.price
  };
  Object.entries(fields).forEach(([sel, val]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => {
      el.textContent = val;
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 300);
  });
  document.querySelectorAll('.card-dots .dot').forEach((d, i) => d.classList.toggle('active', i === heroIdx));
}

// ─── NAV ─────────────────────────────────────────
function initNav() {
  const navbar = document.getElementById('navbar');
  // Throttle scroll with rAF — never blocks main thread
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  document.getElementById('hamburger')?.addEventListener('click', toggleMobileNav);
  document.getElementById('searchBtn')?.addEventListener('click', openSearch);
  document.getElementById('navCartBtn')?.addEventListener('click', showCart);
  document.getElementById('cartClose')?.addEventListener('click', hideCart);
  document.getElementById('cartOverlay')?.addEventListener('click', hideCart);
  document.getElementById('watchBtn')?.addEventListener('click', openVideoModal);
  document.getElementById('videoClose')?.addEventListener('click', closeVideoModal);
  document.getElementById('loadMoreBtn')?.addEventListener('click', loadMoreDishes);
  document.getElementById('checkoutBtn')?.addEventListener('click', checkout);
  document.getElementById('qtyMinus')?.addEventListener('click', () => changeQty(-1));
  document.getElementById('qtyPlus')?.addEventListener('click', () => changeQty(1));
  document.getElementById('itemModalClose')?.addEventListener('click', closeItemModal);
  document.getElementById('itemModal')?.addEventListener('click', e => { if (e.target.id === 'itemModal') closeItemModal(); });
  document.getElementById('searchClose')?.addEventListener('click', closeSearch);
  document.getElementById('searchInput')?.addEventListener('input', handleSearch);
  document.getElementById('prevReview')?.addEventListener('click', () => stepReview(-1));
  document.getElementById('nextReview')?.addEventListener('click', () => stepReview(1));
  document.getElementById('modalAddBtn')?.addEventListener('click', addModalItemToCart);
}

function initNavLinks() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
}

function toggleMobileNav() {
  document.getElementById('mobileNav')?.classList.toggle('open');
}
function closeMobileNav() {
  document.getElementById('mobileNav')?.classList.remove('open');
}

// ─── FILTER TABS ─────────────────────────────────
function initFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.cat;
      buildDishes();
    });
  });
}

// ─── LOAD MORE ────────────────────────────────────
function loadMoreDishes() {
  dishesShown += 6;
  buildDishes(false);
  showToast('🍽️ Loaded more dishes!');
}

// ─── CART ─────────────────────────────────────────
function addToCart(dish, qty=1, size='Regular', addons=[]) {
  const addonPrice = addons.reduce((s, a) => s + a.price, 0);
  const totalPrice = (dish.price + addonPrice) * qty;
  const existing = cart.find(i => i.id === dish.id && i.size === size);

  if (existing) {
    existing.qty += qty;
    existing.total = (existing.price + addonPrice) * existing.qty;
  } else {
    cart.push({
      id: dish.id, name: dish.name, emoji: dish.emoji,
      price: dish.price + addonPrice, size, qty, total: totalPrice, addons
    });
  }

  saveCart();
  updateCartBadge();
  renderCart();
  showToast(`🛒 ${dish.name} added to cart!`);
}

function quickAddToCart(id) {
  const dish = DISHES.find(d => d.id === id);
  if (dish) { addToCart(dish); }
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartBadge();
  renderCart();
  showToast('🗑️ Item removed from cart');
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  item.total = item.price * item.qty;
  saveCart();
  updateCartBadge();
  renderCart();
}

function saveCart() {
  localStorage.setItem('qb_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }
}

function renderCart() {
  const itemsEl  = document.getElementById('cartItems');
  const emptyEl  = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'flex';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = 'block';

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">${item.size}</div>
        <div class="cart-item-price">₹${item.price} × ${item.qty}</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn sm" onclick="changeCartQty(${item.id},-1)">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn sm" onclick="changeCartQty(${item.id},1)">+</button>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
      </div>
    </div>
  `).join('');

  const sub = cart.reduce((s, i) => s + i.total, 0);
  const sub2 = document.getElementById('cartSubtotal');
  const tot  = document.getElementById('cartTotal');
  if (sub2) sub2.textContent = '₹' + sub;
  if (tot)  tot.textContent  = '₹' + (sub + 49);
}

function initCartUI() {
  renderCart();
}

function showCart() {
  document.getElementById('cartSidebar')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('active');
  renderCart();
}

function hideCart() {
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('active');
}

function checkout() {
  if (cart.length === 0) { showToast('⚠️ Your cart is empty!'); return; }
  hideCart();
  showToast('🎉 Order placed successfully! Delivery in ~28 min');
  cart = [];
  saveCart();
  updateCartBadge();
  renderCart();
  setTimeout(() => simulateTracking(), 1000);
}

// ─── ITEM MODAL ───────────────────────────────────
function openItemModal(id) {
  const dish = DISHES.find(d => d.id === id);
  if (!dish) return;
  modalItem = dish;
  modalQty  = 1;
  modalSize = 'Regular';
  modalAddons = [];

  document.getElementById('modalEmoji').textContent  = dish.emoji;
  document.getElementById('modalName').textContent   = dish.name;
  document.getElementById('modalDesc').textContent   = dish.desc;
  document.getElementById('modalBadge').textContent  = dish.badge;
  document.getElementById('modalBadge').style.background = dish.badgeColor;
  document.getElementById('modalCal').textContent    = `🔥 ${dish.calories} kcal`;
  document.getElementById('modalTime').textContent   = `🕐 ${dish.time} min`;
  document.getElementById('modalRating').textContent = `⭐ ${dish.rating}`;
  document.getElementById('qtyNum').textContent      = 1;
  updateModalPrice();

  // sizes
  const sizes  = ['Regular','Large','Family'];
  const sizeEl = document.getElementById('sizeOptions');
  if (sizeEl) sizeEl.innerHTML = sizes.map(s => `
    <button class="size-btn ${s==='Regular'?'active':''}" onclick="selectSize('${s}',this)">${s}</button>
  `).join('');

  // addons
  const addonEl = document.getElementById('addonOptions');
  if (addonEl) addonEl.innerHTML = ADDONS.map(a => `
    <label class="addon-label">
      <input type="checkbox" onchange="toggleAddon('${a.name}',${a.price},this)"/>
      <span>${a.name}</span>
      <span style="color:var(--orange)">+₹${a.price}</span>
    </label>
  `).join('');

  document.getElementById('itemModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeItemModal() {
  document.getElementById('itemModal').classList.remove('open');
  document.body.style.overflow = '';
}

function selectSize(size, btn) {
  modalSize = size;
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updateModalPrice();
}

function toggleAddon(name, price, el) {
  if (el.checked) {
    modalAddons.push({ name, price });
  } else {
    modalAddons = modalAddons.filter(a => a.name !== name);
  }
  updateModalPrice();
}

function changeQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  const el = document.getElementById('qtyNum');
  if (el) el.textContent = modalQty;
  updateModalPrice();
}

function updateModalPrice() {
  if (!modalItem) return;
  const sizeExtra   = modalSize === 'Large' ? 80 : modalSize === 'Family' ? 180 : 0;
  const addonTotal  = modalAddons.reduce((s, a) => s + a.price, 0);
  const totalPerItem= modalItem.price + sizeExtra + addonTotal;
  const grand       = totalPerItem * modalQty;
  const el          = document.getElementById('modalPrice');
  if (el) el.textContent = '₹' + grand;
}

function addModalItemToCart() {
  if (!modalItem) return;
  const sizeExtra  = modalSize === 'Large' ? 80 : modalSize === 'Family' ? 180 : 0;
  const addonTotal = modalAddons.reduce((s, a) => s + a.price, 0);
  const fullPrice  = modalItem.price + sizeExtra + addonTotal;

  const fake = { ...modalItem, price: fullPrice };
  addToCart(fake, modalQty, modalSize, modalAddons);
  closeItemModal();
  setTimeout(showCart, 300);
}

// ─── RESTAURANT OPEN ─────────────────────────────
function openRestaurant(id) {
  const r = RESTAURANTS.find(x => x.id === id);
  if (!r) return;
  const dishes = DISHES.filter(d => d.restaurant === r.name);
  if (dishes.length === 0) { showToast(`🍽️ Browsing ${r.name} — coming soon!`); return; }
  currentFilter = 'all';
  document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const grid = document.getElementById('dishesGrid');
    if (grid) {
      grid.innerHTML = dishes.map((d, i) => `
        <div class="dish-card visible" style="animation-delay:${i*0.07}s" data-id="${d.id}">
          <div class="dish-img" style="background:${d.imgBg}">
            <span class="dish-emoji-anim">${d.emoji}</span>
            <div class="dish-badge" style="background:${d.badgeColor}">${d.badge}</div>
            <button class="dish-quick-add" onclick="event.stopPropagation();quickAddToCart(${d.id})">+</button>
          </div>
          <div class="dish-body" onclick="openItemModal(${d.id})">
            <div class="dish-name">${d.name}</div>
            <div class="dish-desc">${d.desc}</div>
            <div class="dish-tags">
              <span class="dish-tag">🔥 ${d.calories} kcal</span>
              <span class="dish-tag">⭐ ${d.rating}</span>
            </div>
            <div class="dish-footer">
              <div class="dish-price">₹${d.price}</div>
              <button class="cart-btn" onclick="event.stopPropagation();quickAddToCart(${d.id})">🛒 Add</button>
            </div>
          </div>
        </div>
      `).join('');
    }
    showToast(`🍽️ Showing ${r.name} menu`);
  }, 600);
}

// ─── SEARCH ───────────────────────────────────────
function initSearchUI() {
  document.getElementById('searchInput')?.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
  });
}

function openSearch() {
  document.getElementById('searchOverlay')?.classList.add('open');
  setTimeout(() => document.getElementById('searchInput')?.focus(), 200);
}

function closeSearch() {
  document.getElementById('searchOverlay')?.classList.remove('open');
  const inp = document.getElementById('searchInput');
  if (inp) inp.value = '';
  const res = document.getElementById('searchResults');
  if (res) res.innerHTML = '';
}

function handleSearch() {
  const q   = document.getElementById('searchInput')?.value?.toLowerCase() || '';
  const res = document.getElementById('searchResults');
  if (!res) return;

  if (!q) { res.innerHTML = ''; return; }

  const matches = DISHES.filter(d =>
    d.name.toLowerCase().includes(q) ||
    d.desc.toLowerCase().includes(q) ||
    d.restaurant.toLowerCase().includes(q) ||
    d.cat.includes(q)
  );

  if (matches.length === 0) {
    res.innerHTML = '<div class="search-empty">No results found 😢 Try "pizza", "burger" or "Indian"</div>';
    return;
  }

  res.innerHTML = matches.slice(0, 8).map(d => `
    <div class="search-result" onclick="closeSearch();setTimeout(()=>openItemModal(${d.id}),300)">
      <span class="sr-emoji">${d.emoji}</span>
      <div class="sr-info">
        <div class="sr-name">${d.name}</div>
        <div class="sr-meta">${d.restaurant} · ₹${d.price} · ⭐ ${d.rating}</div>
      </div>
      <div class="sr-price">₹${d.price}</div>
    </div>
  `).join('');
}

// ─── LIVE COUNT ───────────────────────────────────
function initLiveCount() {
  const el = document.getElementById('liveCount');
  if (!el) return;
  setInterval(() => {
    const count = 1200 + Math.floor(Math.random() * 200);
    el.textContent = count.toLocaleString('en-IN');
  }, 3500);
}

// ─── SCROLL REVEAL ────────────────────────────────
function initScrollReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal,.stagger').forEach(el => io.observe(el));
}

// ─── COUNTER ANIMATION ────────────────────────────
function initScrollCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.stat-num').forEach(n => animCount(n));
        io.unobserve(e.target);
      }
    });
  }, { threshold: .4 });
  const stats = document.getElementById('stats');
  if (stats) io.observe(stats);
}

function animCount(el) {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || '';
  let cur = 0;
  const inc = target / 60;
  const timer = setInterval(() => {
    cur = Math.min(cur + inc, target);
    el.textContent = Math.round(cur) + suffix;
    if (cur >= target) clearInterval(timer);
  }, 25);
}

// ─── REVIEWS CAROUSEL ────────────────────────────
function goToReview(idx) {
  reviewIdx = idx;
  const track = document.getElementById('reviewsTrack');
  if (track) track.style.transform = `translateX(-${idx * 100}%)`;
  document.querySelectorAll('#reviewDots .dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

function stepReview(delta) {
  reviewIdx = (reviewIdx + delta + REVIEWS.length) % REVIEWS.length;
  goToReview(reviewIdx);
}

function initCarouselControls() {
  let autoplay = setInterval(() => stepReview(1), 4500);
  document.getElementById('prevReview')?.addEventListener('click', () => { clearInterval(autoplay); autoplay = setInterval(() => stepReview(1), 4500); });
  document.getElementById('nextReview')?.addEventListener('click', () => { clearInterval(autoplay); autoplay = setInterval(() => stepReview(1), 4500); });
}

// ─── TOAST ────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

// ─── PROMO CODES ─────────────────────────────────
function copyCode(code) {
  navigator.clipboard?.writeText(code).then(() => showToast(`✅ Code "${code}" copied to clipboard!`))
    .catch(() => showToast(`📋 Code: ${code} — Copy manually!`));
}

// ─── VIDEO MODAL ─────────────────────────────────
function openVideoModal() {
  document.getElementById('videoModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  const bar = document.getElementById('fakeProgress');
  if (bar) {
    bar.style.width = '0';
    setTimeout(() => { bar.style.transition = 'width 8s linear'; bar.style.width = '85%'; }, 100);
  }
}

function closeVideoModal() {
  document.getElementById('videoModal')?.classList.remove('open');
  document.body.style.overflow = '';
  const bar = document.getElementById('fakeProgress');
  if (bar) { bar.style.transition = 'none'; bar.style.width = '0'; }
}

// ─── LIVE TRACKING SIMULATION ─────────────────────
function simulateTracking() {
  document.getElementById('tracker')?.scrollIntoView({ behavior:'smooth' });
  const etaEl  = document.getElementById('etaNum');
  const ts1    = document.getElementById('ts1');
  const ts2    = document.getElementById('ts2');
  const ts3    = document.getElementById('ts3');
  const ts4    = document.getElementById('ts4');
  const rider  = document.getElementById('riderDot');

  if (trackingInterval) clearInterval(trackingInterval);

  // Reset
  [ts1,ts2,ts3,ts4].forEach(el => { if(el){ el.className='tracker-step'; } });
  if (ts1) ts1.classList.add('done');
  if (etaEl) etaEl.textContent = '28';

  let eta = 28;
  let rLeft = 20, rTop = 80;
  let phase = 0;

  if (rider) { rider.style.left = '20%'; rider.style.top = '80%'; }

  setTimeout(() => { if(ts2) ts2.classList.add('done'); showToast('👨‍🍳 Preparing your order...'); }, 1500);
  setTimeout(() => { if(ts3) ts3.classList.add('active'); showToast('🏍️ Rider is on the way!'); }, 3000);

  trackingInterval = setInterval(() => {
    eta--;
    if (etaEl) etaEl.textContent = Math.max(0, eta);
    if (rider) {
      rLeft = Math.min(rLeft + 2, 75);
      rTop  = Math.max(rTop  - 2, 25);
      rider.style.left = rLeft + '%';
      rider.style.top  = rTop  + '%';
    }
    if (eta <= 0) {
      clearInterval(trackingInterval);
      if(ts3) ts3.classList.remove('active');
      if(ts4) ts4.classList.add('done');
      showToast('🏠 Your order has been delivered! Enjoy your meal! 🎉');
    }
  }, 400);
}

// ─── NEWSLETTER ───────────────────────────────────
function subscribeNewsletter() {
  const email = document.getElementById('emailInput')?.value;
  if (!email || !email.includes('@')) { showToast('⚠️ Please enter a valid email!'); return; }
  showToast(`🎉 Subscribed! Watch your inbox for exclusive deals, ${email.split('@')[0]}!`);
  const inp = document.getElementById('emailInput');
  if (inp) inp.value = '';
}

// ─── CONTACT FORM ────────────────────────────────
function submitContact(e) {
  e.preventDefault();
  showToast('📩 Message sent! We\'ll reply within 2 hours.');
  e.target.reset();
}

// ─── PHONE TABS ───────────────────────────────────
document.addEventListener('click', e => {
  if (e.target.classList.contains('p-tab')) {
    document.querySelectorAll('.p-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
  }
});

// ─── KEYBOARD SHORTCUTS ──────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeItemModal();
    closeVideoModal();
    closeSearch();
    hideCart();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    openSearch();
  }
});