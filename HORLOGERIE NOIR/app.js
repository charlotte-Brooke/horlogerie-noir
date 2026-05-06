// ===== HORLOGERIE NOIR — APP.JS =====
// ADMIN ACCESS: Visit yoursite.com/#admin-panel to open admin login.

// ===== FIREBASE SETUP (Realtime Database) =====
const firebaseConfig = {
  apiKey: "AIzaSyB3Em54HTTsQEZ7GXg1f713doB3wk-mChs",
  authDomain: "horlogerie-noir.firebaseapp.com",
  databaseURL: "https://horlogerie-noir-default-rtdb.firebaseio.com",
  projectId: "horlogerie-noir",
  storageBucket: "horlogerie-noir.firebasestorage.app",
  messagingSenderId: "924830332321",
  appId: "1:924830332321:web:81fa81c3e26e037eaf47e0"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ===== ADMIN CREDENTIALS =====
const ADMIN_CREDS = { user: 'admin', pass: 'HN-Admin-2024!' };

// ===== STATE =====
let cart = [];
let orders = JSON.parse(localStorage.getItem('hn_orders_v3') || '[]');
let cartOpen = false;
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'default';
let visibleCount = 12;
let filteredWatches = [];
let adminLoggedIn = false;
let _scrollY = 0; // stores page scroll position when modal opens

// ===== SCROLL LOCK HELPERS =====
function lockBodyScroll() {
  _scrollY = window.scrollY;
  document.body.style.top = `-${_scrollY}px`;
  document.body.classList.add('modal-open');
}
function unlockBodyScroll() {
  document.body.classList.remove('modal-open');
  document.body.style.top = '';
  window.scrollTo(0, _scrollY);
}

// ===== LOADER =====
window.addEventListener('load', () => {
  const pct = document.getElementById('loaderPct');
  let p = 0;
  const iv = setInterval(() => {
    p = Math.min(p + Math.random() * 18, 100);
    if (pct) pct.textContent = Math.floor(p) + '%';
    if (p >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('gone');
      }, 400);
    }
  }, 100);

  renderWatches();
  renderAdminTable();
  updateAdminStats();
  setupPaymentToggle();

  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('slim', window.scrollY > 40);
  });

  // ===== HIDDEN ADMIN ACCESS via URL hash =====
  // Users navigate to yoursite.com/#admin-panel to trigger login
  if (window.location.hash === '#admin-panel') {
    setTimeout(() => showAdminLogin(), 600);
  }
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin-panel') showAdminLogin();
  });
});

// ===== SECTION NAVIGATION =====
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const s = document.getElementById(id);
  if (s) { s.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
window.showSection = showSection;

function filterAndGo(cat) {
  showSection('collection');
  setTimeout(() => {
    currentFilter = cat;
    document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.fbtn').forEach(b => {
      if (b.getAttribute('onclick') && b.getAttribute('onclick').includes(`'${cat}'`)) b.classList.add('active');
    });
    applyFilters();
  }, 100);
}
window.filterAndGo = filterAndGo;

function toggleMobile() {
  document.getElementById('mobMenu').classList.toggle('open');
}
window.toggleMobile = toggleMobile;

// ===== RENDER WATCHES =====
function applyFilters() {
  currentSearch = document.getElementById('searchInput')?.value?.toLowerCase() || '';
  currentSort = document.getElementById('sortSelect')?.value || 'default';
  visibleCount = 12;

  filteredWatches = WATCHES.filter(w => {
    const matchCat = currentFilter === 'all' || w.category.includes(currentFilter);
    const matchSearch = !currentSearch ||
      w.brand.toLowerCase().includes(currentSearch) ||
      w.model.toLowerCase().includes(currentSearch) ||
      w.ref.toLowerCase().includes(currentSearch) ||
      (w.desc && w.desc.toLowerCase().includes(currentSearch));
    return matchCat && matchSearch;
  });

  if (currentSort === 'low') filteredWatches.sort((a, b) => a.price - b.price);
  else if (currentSort === 'high') filteredWatches.sort((a, b) => b.price - a.price);
  else if (currentSort === 'name') filteredWatches.sort((a, b) => a.brand.localeCompare(b.brand));

  renderWatchGrid();
}

function renderWatches() {
  filteredWatches = [...WATCHES];
  renderWatchGrid();
}

function setFilter(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilters();
}
window.setFilter = setFilter;

function renderWatchGrid() {
  const grid = document.getElementById('watchGrid');
  const countEl = document.getElementById('resultsCount');
  const lmBtn = document.getElementById('loadMoreBtn');
  if (!grid) return;

  const slice = filteredWatches.slice(0, visibleCount);
  if (countEl) countEl.textContent = `Showing ${slice.length} of ${filteredWatches.length} timepieces`;
  if (lmBtn) lmBtn.style.display = visibleCount >= filteredWatches.length ? 'none' : 'inline-block';

  grid.innerHTML = slice.map(w => `
    <div class="wcard" data-id="${w.id}">
      <div class="wcard-img">
        <img src="${w.img}" alt="${w.brand} ${w.model}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80'">
        ${w.badge ? `<div class="wbadge">${w.badge}</div>` : ''}
        <div class="wstock ${w.stock === 'in-stock' ? 'in' : 'lim'}">
          ${w.stock === 'in-stock' ? '✓ In Stock' : '⚡ Limited'}
        </div>
      </div>
      <div class="wcard-body">
        <div class="wbrand">${w.brand}</div>
        <div class="wname">${w.model}</div>
        <div class="wref">${w.ref}</div>
        <div class="wdesc">${w.desc}</div>
        <div class="wspecs">
          <div class="wspec"><span class="wspec-l">Case</span><span class="wspec-v">${w.case}</span></div>
          <div class="wspec"><span class="wspec-l">Movement</span><span class="wspec-v">${w.movement || 'Various'}</span></div>
        </div>
        <div class="wcard-foot">
          <div>
            <div class="wprice">$${w.price.toLocaleString()}</div>
            <div class="wyear">${w.year} · ${w.category[0].charAt(0).toUpperCase() + w.category[0].slice(1)}</div>
          </div>
          <button class="wadd" onclick="addToCart(${w.id})" title="Add to cart">+</button>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.wcard').forEach((c, i) => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(16px)';
    setTimeout(() => {
      c.style.transition = 'opacity .35s ease, transform .35s ease';
      c.style.opacity = '1';
      c.style.transform = 'translateY(0)';
    }, i * 40);
  });
}

function loadMore() {
  visibleCount += 12;
  renderWatchGrid();
}
window.loadMore = loadMore;

// ===== CART =====
function addToCart(id) {
  const w = WATCHES.find(x => x.id === id);
  if (!w) return;
  if (cart.find(x => x.id === id)) { showToast(`${w.model} is already in your cart`); return; }
  cart.push({ ...w });
  updateCartUI();
  showToast(`${w.brand} ${w.model} added to cart`);
  const el = document.querySelector('.cart-wrap');
  if (el) { el.style.transform = 'scale(1.3)'; setTimeout(() => el.style.transform = 'scale(1)', 200); }
}
window.addToCart = addToCart;

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
  renderCartBody();
}
window.removeFromCart = removeFromCart;

function updateCartUI() {
  document.getElementById('cartBadge').textContent = cart.length;
  document.getElementById('mobCartCount').textContent = cart.length;
  renderCartBody();
}

function renderCartBody() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if (!cart.length) {
    body.innerHTML = '<p class="empty-msg">Your cart is empty</p>';
    foot.style.display = 'none';
    return;
  }
  const total = cart.reduce((s, i) => s + i.price, 0);
  body.innerHTML = cart.map(item => `
    <div class="citem">
      <img src="${item.img}" alt="${item.model}" class="citem-img"
        onerror="this.src='https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=120&q=80'">
      <div class="citem-info">
        <div class="citem-brand">${item.brand}</div>
        <div class="citem-name">${item.model}</div>
        <div class="citem-price">$${item.price.toLocaleString()}</div>
      </div>
      <button class="citem-rm" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');
  document.getElementById('cartSubtotal').textContent = `$${total.toLocaleString()}`;
  document.getElementById('cartTotal').textContent = `$${total.toLocaleString()}`;
  foot.style.display = 'block';
}

function toggleCart() {
  cartOpen = !cartOpen;
  document.getElementById('cartSidebar').classList.toggle('open', cartOpen);
  document.getElementById('cartOverlay').classList.toggle('open', cartOpen);
}
window.toggleCart = toggleCart;

// ===== CHECKOUT =====
function openCheckout() {
  if (!cart.length) return;
  toggleCart();
  const total = cart.reduce((s, i) => s + i.price, 0);
  const summary = document.getElementById('orderSummary');
  summary.innerHTML = cart.map(i => `
    <div class="osum-item"><span>${i.brand} ${i.model}</span><span>$${i.price.toLocaleString()}</span></div>
  `).join('') + `<div class="osum-item"><span>TOTAL DUE</span><span>$${total.toLocaleString()}</span></div>`;
  document.getElementById('payBtnTotal').textContent = `$${total.toLocaleString()}`;
  document.getElementById('checkoutBg').classList.add('open');
  lockBodyScroll();
}
window.openCheckout = openCheckout;

function closeCheckout() {
  document.getElementById('checkoutBg').classList.remove('open');
  unlockBodyScroll();
}
window.closeCheckout = closeCheckout;

// ===== PAYMENT METHOD TOGGLE =====
function setupPaymentToggle() {
  const forms = {
    card: 'cardFormWrap',
    paypal: 'paypalFormWrap',
    cashapp: 'cashappFormWrap',
    zelle: 'zelleFormWrap',
    apple: 'appleFormWrap',
    wire: 'wireFormWrap',
    crypto: 'cryptoFormWrap'
  };
  document.querySelectorAll('input[name="pm"]').forEach(r => {
    r.addEventListener('change', () => {
      Object.values(forms).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      const show = forms[r.value];
      if (show && document.getElementById(show)) document.getElementById(show).style.display = 'block';
    });
  });
}

function fmtCard(el) {
  let v = el.value.replace(/\D/g, '').slice(0, 16);
  el.value = v.replace(/(.{4})/g, '$1 ').trim();
}
window.fmtCard = fmtCard;

function fmtExp(el) {
  let v = el.value.replace(/\D/g, '').slice(0, 4);
  if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
  el.value = v;
}
window.fmtExp = fmtExp;

// ===== PROCESS PAYMENT =====
async function processPayment() {
  const name = document.getElementById('buyerName').value.trim();
  const email = document.getElementById('buyerEmail').value.trim();
  const phone = document.getElementById('buyerPhone').value.trim();
  const address = document.getElementById('buyerAddress').value.trim();
  const pm = document.querySelector('input[name="pm"]:checked')?.value || 'card';

  if (!name || !email || !address) { showToast('Please fill in all required fields'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email address'); return; }

  const PM_LABELS = {
    card: 'Credit / Debit Card', paypal: 'PayPal', cashapp: 'Cash App',
    zelle: 'Zelle', apple: 'Apple Pay', wire: 'Bank Wire Transfer', crypto: 'Cryptocurrency'
  };

  const btn = document.getElementById('payBtn');
  btn.textContent = '⏳ Processing...';
  btn.disabled = true;

  setTimeout(async () => {
    const total = cart.reduce((s, i) => s + i.price, 0);
    const orderId = 'HN-' + Date.now().toString(36).toUpperCase();
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const order = {
      id: orderId,
      datetime: `${dateStr} ${timeStr}`,
      buyer: name,
      email: email,
      phone: phone || 'N/A',
      address: address,
      items: cart.map(i => ({ id: i.id, brand: i.brand, model: i.model, price: i.price, img: i.img })),
      total: total,
      method: PM_LABELS[pm],
      status: 'Pending'
    };

    try {
      await db.ref('orders').push(order);
      console.log("Order saved to Firebase:", order.id);
    } catch (err) {
      console.error("Firebase save error:", err);
      // Fallback: save to localStorage
      orders.unshift(order);
      localStorage.setItem('hn_orders_v3', JSON.stringify(orders));
    }

    window._lastOrder = order;

    cart = [];
    updateCartUI();
    closeCheckout();
    renderAdminTable();
    updateAdminStats();

    btn.textContent = `Complete Purchase · $${total.toLocaleString()}`;
    btn.disabled = false;

    // Clear form fields
    ['buyerName','buyerEmail','buyerPhone','buyerAddress','ccName','ccNum'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });

    showReceipt(order);
  }, 2000);
}
window.processPayment = processPayment;

// ===== RECEIPT =====
function showReceipt(order) {
  const itemsHtml = order.items.map(i =>
    `<div class="rrow"><span>${i.brand} ${i.model}</span><span>$${i.price.toLocaleString()}</span></div>`
  ).join('');

  document.getElementById('receiptBody').innerHTML = `
    <div class="rrow"><span>Order ID</span><span style="color:var(--gold);font-weight:700">${order.id}</span></div>
    <div class="rrow"><span>Date &amp; Time</span><span>${order.datetime}</span></div>
    <div class="rrow"><span>Buyer Name</span><span>${order.buyer}</span></div>
    <div class="rrow"><span>Email</span><span>${order.email}</span></div>
    <div class="rrow"><span>Phone</span><span>${order.phone}</span></div>
    <div class="rrow"><span>Ship To</span><span style="max-width:200px;text-align:right;white-space:normal">${order.address}</span></div>
    ${itemsHtml}
    <div class="rrow"><span>Payment Method</span><span>${order.method}</span></div>
    <div class="rrow"><span>TOTAL</span><span>$${order.total.toLocaleString()}</span></div>
    <div class="rrow"><span>Status</span><span style="color:var(--gold)">⏳ Awaiting Payment Confirmation</span></div>
  `;
  document.getElementById('receiptBg').classList.add('open');
  lockBodyScroll();
}

function closeReceipt() {
  document.getElementById('receiptBg').classList.remove('open');
  unlockBodyScroll();
}
window.closeReceipt = closeReceipt;

// ===== RECEIPT DOWNLOAD =====
function downloadReceipt() {
  const order = window._lastOrder;
  if (!order) { showToast('No recent order to download'); return; }

  const itemsRows = order.items.map(i =>
    `<tr><td style="padding:8px 0;border-bottom:1px solid #e5e0d8">${i.brand} ${i.model}</td><td style="text-align:right;border-bottom:1px solid #e5e0d8">$${i.price.toLocaleString()}</td></tr>`
  ).join('');

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Receipt ${order.id}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Georgia', serif; background: white; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 48px 40px; }
  .logo { font-size: 2rem; letter-spacing: 0.3em; color: #c9a84c; text-align: center; margin-bottom: 6px; }
  .tagline { font-size: 10px; letter-spacing: 0.3em; color: #888; text-transform: uppercase; text-align: center; margin-bottom: 32px; }
  .receipt-title { font-size: 14px; font-weight: bold; letter-spacing: 0.2em; text-align: center; margin-bottom: 8px; }
  .confirmed { font-size: 12px; color: #c9a84c; text-align: center; margin-bottom: 32px; }
  .divider { border: none; border-top: 2px solid #c9a84c; margin: 20px 0; }
  .section-label { font-size: 9px; letter-spacing: 0.4em; text-transform: uppercase; color: #c9a84c; margin-bottom: 14px; }
  .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 24px; }
  .info-item label { display: block; font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: #888; margin-bottom: 2px; }
  .info-item span { font-size: 12px; color: #1a1a1a; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
  th { text-align: left; font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: #888; padding-bottom: 10px; border-bottom: 2px solid #c9a84c; }
  .total-row { font-size: 15px; font-weight: bold; color: #c9a84c; padding: 12px 0; border-top: 2px solid #c9a84c; }
  .footer { text-align: center; font-size: 10px; color: #888; margin-top: 40px; line-height: 2; border-top: 1px solid #e5e0d8; padding-top: 20px; }
  .status-badge { display: inline-block; background: #fff8e8; color: #c9a84c; border: 1px solid #c9a84c; padding: 3px 12px; font-size: 10px; letter-spacing: 0.15em; border-radius: 2px; }
  @media print { body { padding: 20px; } }
</style>
</head>
<body>
  <div class="logo">HORLOGERIE NOIR</div>
  <div class="tagline">Official Purchase Receipt · Est. 2024</div>
  <hr class="divider">
  <div class="receipt-title">ORDER CONFIRMATION</div>
  <div class="confirmed">Order Received <span class="status-badge">AWAITING CONFIRMATION</span></div>
  <div class="section-label">Order Information</div>
  <div class="info-grid">
    <div class="info-item"><label>Order ID</label><span style="color:#c9a84c;font-weight:bold">${order.id}</span></div>
    <div class="info-item"><label>Date &amp; Time</label><span>${order.datetime}</span></div>
    <div class="info-item"><label>Buyer Name</label><span>${order.buyer}</span></div>
    <div class="info-item"><label>Email</label><span>${order.email}</span></div>
    <div class="info-item"><label>Phone</label><span>${order.phone}</span></div>
    <div class="info-item"><label>Payment Method</label><span>${order.method}</span></div>
  </div>
  <div class="section-label">Shipping Address</div>
  <p style="font-size:12px;margin-bottom:24px;color:#333">${order.address}</p>
  <hr class="divider">
  <div class="section-label">Items Ordered</div>
  <table>
    <thead><tr><th>Timepiece</th><th style="text-align:right">Price</th></tr></thead>
    <tbody>${itemsRows}</tbody>
    <tfoot>
      <tr><td class="total-row">TOTAL</td><td class="total-row" style="text-align:right">$${order.total.toLocaleString()}</td></tr>
    </tfoot>
  </table>
  <div class="footer">
    <p><strong>HORLOGERIE NOIR</strong></p>
    <p>Ottecortez70@gmail.com · +1 (302) 635-9088</p>
    <p>We will contact you within 24 hours to confirm your order and arrange delivery.</p>
    <p style="margin-top:12px;font-size:9px">This is an official order receipt. Please retain for your records. Order ID: ${order.id}</p>
  </div>
</body>
</html>`;

  try {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Receipt-' + order.id + '.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function() { URL.revokeObjectURL(url); }, 10000);
    showToast('Receipt downloaded — open the file to print or save as PDF');
  } catch (err) {
    showToast('Could not download receipt. Please take a screenshot.');
    console.error('Receipt download error:', err);
  }
}
window.downloadReceipt = downloadReceipt;

// ===== CONTACT FORM =====
function sendContactForm() {
  const name = document.getElementById('cfName')?.value.trim();
  const email = document.getElementById('cfEmail')?.value.trim();
  const msg = document.getElementById('cfMessage')?.value.trim();

  if (!name || !email || !msg) { showToast('Please fill in all required fields'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email'); return; }

  // For hosting: this opens the default mail client. Replace with a backend POST or
  // a service like Formspree/EmailJS for real email sending.
  const subject = document.getElementById('cfSubject')?.value.trim() || 'Enquiry from Horlogerie Noir website';
  const body = `Name: ${name}\nEmail: ${email}\n\n${msg}`;
  const mailto = `mailto:Ottecortez70@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;

  showToast('Opening your email app...');
  document.getElementById('cfName').value = '';
  document.getElementById('cfEmail').value = '';
  if (document.getElementById('cfSubject')) document.getElementById('cfSubject').value = '';
  document.getElementById('cfMessage').value = '';
}
window.sendContactForm = sendContactForm;

// ===== ADMIN — HIDDEN VIA URL HASH =====
function showAdminLogin() {
  if (adminLoggedIn) { openAdmin(); return; }
  document.getElementById('adminLoginBg').classList.add('open');
  lockBodyScroll();
}
window.showAdminLogin = showAdminLogin;

function closeAdminLogin() {
  document.getElementById('adminLoginBg').classList.remove('open');
  document.getElementById('adminUser').value = '';
  document.getElementById('adminPass').value = '';
  document.getElementById('adminErr').style.display = 'none';
  history.replaceState(null, '', window.location.pathname);
  unlockBodyScroll();
}
window.closeAdminLogin = closeAdminLogin;

function adminLogin() {
  const u = document.getElementById('adminUser').value;
  const p = document.getElementById('adminPass').value;
  if (u === ADMIN_CREDS.user && p === ADMIN_CREDS.pass) {
    adminLoggedIn = true;
    closeAdminLogin();
    openAdmin();
  } else {
    document.getElementById('adminErr').style.display = 'block';
  }
}
window.adminLogin = adminLogin;

function openAdmin() {
  renderAdminTable();
  updateAdminStats();
  document.getElementById('adminBg').classList.add('open');
  lockBodyScroll();
}

function closeAdmin() {
  document.getElementById('adminBg').classList.remove('open');
  history.replaceState(null, '', window.location.pathname);
  unlockBodyScroll();
}
window.closeAdmin = closeAdmin;

function updateAdminStats() {
  const total = orders.reduce((s, o) => s + o.total, 0);
  const count = orders.length;
  const items = orders.reduce((s, o) => s + o.items.length, 0);
  const avg = count ? total / count : 0;
  const statsEl = document.getElementById('adminStats');
  if (!statsEl) return;
  statsEl.innerHTML = `
    <div class="adstat"><span class="adstat-v">$${total.toLocaleString()}</span><span class="adstat-l">Total Revenue</span></div>
    <div class="adstat"><span class="adstat-v">${count}</span><span class="adstat-l">Orders Received</span></div>
    <div class="adstat"><span class="adstat-v">${items}</span><span class="adstat-l">Watches Ordered</span></div>
    <div class="adstat"><span class="adstat-v">$${Math.round(avg).toLocaleString()}</span><span class="adstat-l">Avg Order Value</span></div>
  `;
}

async function renderAdminTable() {
  const tbody = document.getElementById('adminBody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--muted);padding:32px">Loading orders...</td></tr>';

  try {
    db.ref('orders').orderByChild('datetime').on('value', (snapshot) => {
      orders = [];
      snapshot.forEach(child => {
        orders.unshift({ ...child.val(), _firebaseId: child.key });
      });

      if (!orders.length) {
        tbody.innerHTML = '<tr class="no-data"><td colspan="9">No orders yet. New orders appear here in real time.</td></tr>';
        updateAdminStats();
        return;
      }
      tbody.innerHTML = orders.map(o => `
        <tr>
          <td style="color:var(--gold);font-weight:700;font-size:10px">${o.id}</td>
          <td>${o.datetime}</td>
          <td>${o.buyer}</td>
          <td style="color:var(--muted)">${o.email}</td>
          <td>${o.items.map(i => i.brand + ' ' + i.model).join(', ')}</td>
          <td>${o.items.map(i => i.brand).filter((v,i,a) => a.indexOf(v)===i).join(', ')}</td>
          <td style="color:var(--gold);font-weight:700">$${o.total.toLocaleString()}</td>
          <td>${o.method}</td>
          <td><span class="tag ${o.status.toLowerCase()}">${o.status}</span></td>
        </tr>
      `).join('');
      updateAdminStats();
    });
  } catch (err) {
    console.error("Firebase load error:", err);
    tbody.innerHTML = '<tr class="no-data"><td colspan="9">Error loading orders. Check Firebase connection.</td></tr>';
  }
}

// ===== EXPORT CSV =====
function exportCSV() {
  if (!orders.length) { showToast('No orders to export'); return; }
  const headers = ['Order ID','Date & Time','Buyer Name','Email','Phone','Address','Items','Brands','Total Amount','Payment Method','Status'];
  const rows = orders.map(o => [
    o.id, o.datetime, o.buyer, o.email, o.phone, `"${o.address}"`,
    `"${o.items.map(i => `${i.brand} ${i.model}`).join('; ')}"`,
    `"${o.items.map(i => i.brand).filter((v,i,a) => a.indexOf(v)===i).join(', ')}"`,
    `$${o.total}`, o.method, o.status
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `HorlogerieNoir-Orders-${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSV exported');
}
window.exportCSV = exportCSV;

// ===== TOAST =====
function showToast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}
