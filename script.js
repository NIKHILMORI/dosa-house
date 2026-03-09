/* ========================================
   DOSA DELIGHT — Interactive Functionality
   ======================================== */

// ==================== MENU DATA ====================
const menuItems = [
  // Dosas
  { id: 1,  name: "Classic Masala Dosa",   category: "dosa",    price: 80,  emoji: "🫓", desc: "Crispy golden crepe stuffed with spiced potato masala", badge: "Bestseller" },
  { id: 2,  name: "Mysore Masala Dosa",    category: "dosa",    price: 100, emoji: "🫓", desc: "Layered with fiery red chutney and buttery potato filling" },
  { id: 3,  name: "Rava Dosa",             category: "dosa",    price: 90,  emoji: "🫓", desc: "Crispy semolina crepe with a delicate, lacy texture" },
  { id: 4,  name: "Onion Dosa",            category: "dosa",    price: 70,  emoji: "🧅", desc: "Classic dosa topped with golden caramelized onions" },
  { id: 5,  name: "Cheese Dosa",           category: "dosa",    price: 120, emoji: "🧀", desc: "Melted cheese oozing inside a crispy golden dosa" },
  { id: 6,  name: "Paneer Dosa",           category: "dosa",    price: 130, emoji: "🫓", desc: "Stuffed with crumbled paneer and aromatic spices" },
  { id: 7,  name: "Ghee Roast Dosa",       category: "dosa",    price: 110, emoji: "✨", desc: "Paper-thin dosa roasted in pure ghee until golden" },
  { id: 8,  name: "Paper Dosa",            category: "dosa",    price: 60,  emoji: "📜", desc: "Ultra-thin, extra-crispy — a true South Indian classic" },
  // Sides
  { id: 9,  name: "Idli (2 pcs)",          category: "side",    price: 40,  emoji: "⚪", desc: "Soft, fluffy steamed rice cakes served with chutney" },
  { id: 10, name: "Medu Vada (2 pcs)",     category: "side",    price: 50,  emoji: "🍩", desc: "Crispy lentil fritters with a soft, fluffy center" },
  { id: 11, name: "Upma",                  category: "side",    price: 45,  emoji: "🍚", desc: "Savory semolina porridge with vegetables and cashews" },
  { id: 12, name: "Pongal",                category: "side",    price: 55,  emoji: "🍛", desc: "Creamy rice-lentil comfort dish with pepper and ghee" },
  // Beverages
  { id: 13, name: "Filter Coffee",         category: "beverage", price: 30,  emoji: "☕", desc: "Authentic South Indian filter coffee, frothy and bold", badge: "Signature" },
  { id: 14, name: "Masala Chai",           category: "beverage", price: 25,  emoji: "🍵", desc: "Spiced tea brewed with cardamom, ginger, and cloves" },
  { id: 15, name: "Butter Milk",           category: "beverage", price: 20,  emoji: "🥛", desc: "Cool, refreshing spiced buttermilk with curry leaves" },
  { id: 16, name: "Fresh Lime Soda",       category: "beverage", price: 35,  emoji: "🍋", desc: "Tangy lime fizz — choose sweet, salty, or mixed" },
  // Specials
  { id: 17, name: "Spring Dosa",           category: "special",  price: 150, emoji: "🌱", desc: "Loaded with crunchy veggies and a hint of spring spices", badge: "New" },
  { id: 18, name: "Family Dosa (XL)",      category: "special",  price: 200, emoji: "👨‍👩‍👧‍👦", desc: "Giant 2-foot dosa — perfect for sharing with the family", badge: "Popular" },
  { id: 19, name: "Schezwan Dosa",         category: "special",  price: 140, emoji: "🌶️", desc: "Indo-Chinese fusion with spicy schezwan sauce and veggies" },
  { id: 20, name: "Chocolate Dosa",        category: "special",  price: 130, emoji: "🍫", desc: "Sweet dessert dosa drizzled with molten chocolate" },
];

// ==================== STATE ====================
let cart = JSON.parse(localStorage.getItem('dosadelight_cart')) || [];

// ==================== DOM REFERENCES ====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const navbar      = $('#navbar');
const navLinks    = $('#navLinks');
const hamburger   = $('#hamburger');
const menuGrid    = $('#menuGrid');
const cartToggle  = $('#cartToggle');
const cartCount   = $('#cartCount');
const cartSidebar = $('#cartSidebar');
const cartOverlay = $('#cartOverlay');
const cartClose   = $('#cartClose');
const cartItemsEl = $('#cartItems');
const cartFooter  = $('#cartFooter');
const cartTotal   = $('#cartTotal');
const checkoutBtn = $('#checkoutBtn');
const checkoutModal = $('#checkoutModal');
const modalClose  = $('#modalClose');
const modalTotal  = $('#modalTotal');
const bookingForm = $('#bookingForm');
const checkoutForm = $('#checkoutForm');
const toast       = $('#toast');

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  renderMenu('all');
  updateCartUI();
  setupScrollAnimations();
  setMinDate();
});

// ==================== PARTICLES ====================
function createParticles() {
  const container = $('#heroParticles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 8 + 6) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (Math.random() * 4 + 2) + 'px';
    container.appendChild(p);
  }
}

// ==================== NAVBAR ====================
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ==================== RENDER MENU ====================
function renderMenu(filter) {
  const items = filter === 'all' ? menuItems : menuItems.filter(i => i.category === filter);
  menuGrid.innerHTML = '';

  items.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = `menu-card ${item.category}`;
    card.style.animationDelay = `${idx * 0.05}s`;
    card.innerHTML = `
      <div class="menu-card-image">
        <div class="card-bg"></div>
        ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
        <span class="food-emoji">${item.emoji}</span>
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p class="description">${item.desc}</p>
        <div class="menu-card-footer">
          <span class="price">₹${item.price}</span>
          <button class="add-to-cart-btn" data-id="${item.id}" id="add-btn-${item.id}">
            + Add
          </button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  // Attach add-to-cart handlers
  $$('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      addToCart(parseInt(btn.dataset.id));
      // Button animation
      btn.textContent = '✓ Added';
      btn.classList.add('added');
      setTimeout(() => {
        btn.textContent = '+ Add';
        btn.classList.remove('added');
      }, 1200);
    });
  });
}

// Menu filter buttons
$$('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.filter);
  });
});

// ==================== CART LOGIC ====================
function addToCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast('Added to Cart!', `${menuItems.find(i => i.id === id).name} added to your cart`, '🛒');
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function updateQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('dosadelight_cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, c) => {
    const item = menuItems.find(i => i.id === c.id);
    return sum + (item ? item.price * c.qty : 0);
  }, 0);
}

function updateCartUI() {
  // Count
  const totalQty = cart.reduce((s, c) => s + c.qty, 0);
  cartCount.textContent = totalQty;
  cartCount.style.display = totalQty > 0 ? 'flex' : 'none';

  // Cart items
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <span>Add tasty dosas from our menu!</span>
      </div>
    `;
    cartFooter.style.display = 'none';
  } else {
    cartItemsEl.innerHTML = cart.map(c => {
      const item = menuItems.find(i => i.id === c.id);
      if (!item) return '';
      return `
        <div class="cart-item">
          <span class="cart-item-emoji">${item.emoji}</span>
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <span class="item-price">₹${item.price * c.qty}</span>
          </div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${c.id}, -1)">−</button>
            <span class="qty-num">${c.qty}</span>
            <button class="qty-btn" onclick="updateQty(${c.id}, 1)">+</button>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${c.id})" aria-label="Remove">🗑️</button>
        </div>
      `;
    }).join('');
    cartFooter.style.display = 'block';
    const total = getCartTotal();
    cartTotal.textContent = `₹${total}`;
    modalTotal.textContent = `₹${total}`;
  }
}

// ==================== CART SIDEBAR TOGGLE ====================
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ==================== CHECKOUT MODAL ====================
checkoutBtn.addEventListener('click', () => {
  closeCart();
  setTimeout(() => {
    checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }, 300);
});

modalClose.addEventListener('click', () => {
  checkoutModal.classList.remove('open');
  document.body.style.overflow = '';
});

checkoutModal.addEventListener('click', (e) => {
  if (e.target === checkoutModal) {
    checkoutModal.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ==================== FORM VALIDATION ====================
function validateField(input, condition) {
  const group = input.closest('.form-group');
  if (!condition) {
    group.classList.add('error');
    return false;
  }
  group.classList.remove('error');
  return true;
}

// Live validation — remove error on input
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
  el.addEventListener('input', () => {
    el.closest('.form-group').classList.remove('error');
  });
  el.addEventListener('change', () => {
    el.closest('.form-group').classList.remove('error');
  });
});

// ==================== BOOKING FORM ====================
function setMinDate() {
  const dateInput = $('#bookDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
}

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = $('#bookName');
  const phone   = $('#bookPhone');
  const date    = $('#bookDate');
  const time    = $('#bookTime');
  const guests  = $('#bookGuests');

  let valid = true;
  valid = validateField(name, name.value.trim().length >= 2) && valid;
  valid = validateField(phone, /^[6-9]\d{9}$/.test(phone.value.trim())) && valid;
  valid = validateField(date, date.value) && valid;
  valid = validateField(time, time.value) && valid;
  valid = validateField(guests, guests.value) && valid;

  if (!valid) return;

  // Success
  showToast(
    'Table Reserved! 🎉',
    `${name.value}, your table for ${guests.value} on ${formatDate(date.value)} at ${time.value} is confirmed!`,
    '📅'
  );
  bookingForm.reset();
});

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

// ==================== CHECKOUT FORM ====================
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = $('#orderName');
  const phone   = $('#orderPhone');
  const address = $('#orderAddress');
  const payment = $('#orderPayment');

  let valid = true;
  valid = validateField(name, name.value.trim().length >= 2) && valid;
  valid = validateField(phone, /^[6-9]\d{9}$/.test(phone.value.trim())) && valid;
  valid = validateField(address, address.value.trim().length >= 10) && valid;
  valid = validateField(payment, payment.value) && valid;

  if (!valid) return;

  // Success
  const total = getCartTotal();
  showToast(
    'Order Placed! 🎉',
    `₹${total} order confirmed. Preparing your delicious dosas, ${name.value}!`,
    '✅'
  );

  // Clear cart
  cart = [];
  saveCart();
  updateCartUI();
  checkoutForm.reset();
  checkoutModal.classList.remove('open');
  document.body.style.overflow = '';
});

// ==================== TOAST ====================
function showToast(title, msg, icon = '✅') {
  const toastTitle = $('#toastTitle');
  const toastMsg = $('#toastMsg');
  const toastIcon = $('#toastIcon');

  toastTitle.textContent = title;
  toastMsg.textContent = msg;
  toastIcon.textContent = icon;

  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ==================== SCROLL ANIMATIONS ====================
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  $$('.fade-in').forEach(el => observer.observe(el));
}

// ==================== BUTTON RIPPLE EFFECT ====================
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn');
  if (!btn) return;

  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    checkoutModal.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  }
});
