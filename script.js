// ==========================================
// MOBILE NAV — HAMBURGER TOGGLE
// ==========================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

// ==========================================
// RESERVATION MODAL
// ==========================================
const resModal = document.getElementById('reservationModal');
const reserveBtn = document.getElementById('reserveBtn');
const bookTableBtn = document.getElementById('bookTableBtn');
const closeResBtn = document.getElementById('closeModalBtn');
const resForm = document.getElementById('reservationForm');

function openResModal() {
  if (resModal) resModal.classList.add('active');
}

function closeResModal() {
  if (resModal) resModal.classList.remove('active');
}

if (reserveBtn)  reserveBtn.addEventListener('click', openResModal);
if (bookTableBtn) bookTableBtn.addEventListener('click', openResModal);
if (closeResBtn)  closeResBtn.addEventListener('click', closeResModal);

if (resForm) {
  resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date  = document.getElementById('resDate').value;
    const time  = document.getElementById('resTime').value;
    const party = document.getElementById('resParty').value;
    const msg   = `Hello Jiko Kuu! I'd like to reserve a table.%0A%0A*Date:* ${date}%0A*Time:* ${time}%0A*Party Size:* ${party}`;
    window.open(`https://wa.me/254796389201?text=${msg}`, '_blank');
    closeResModal();
    resForm.reset();
  });
}

// ==========================================
// CART & ORDER LOGIC
// ==========================================
const PRICES = {
  // Featured / Kenyan
  'Nyama Choma':                 850,
  'Ugali':                       350,
  'Chapati':                     120,
  'Samaki wa Nazi':              750,
  'Mango Mustard Grilled Fish':  820,
  'Butter Curry Chicken':        780,
  // Breakfasts
  'Southwestern Sunrise Omelette': 650,
  'French Toast':                  480,
  'Eggs and Toast':                380,
  'Pancakes':                      450,
  'Sunny Sombrero':                600,
  'The Nairobian':                 550,
  // Starters
  'Creamy Butternut Soup':  420,
  'Jiko Wings':             680,
  'Cheesy Garlic Bread':    320,
  'Chicken Soup':           450,
  'Home Fries':             300,
  'Southwestern Fries':     350,
  // Lunch & Dinner
  'Steak of the Day':           1200,
  'Mango Mustard Glaze':         820,
  'Umami Beef':                  950,
  'Silk Route Noodles (Vegan)':  580,
  'Slow-Cooked BBQ Beef':        980,
};

let cart = [];

const cartCountSpan  = document.getElementById('cartCount');
const viewCartBtn    = document.getElementById('viewCartBtn');
const cartModal      = document.getElementById('cartModal');
const closeCartBtn   = document.getElementById('closeCartBtn');
const cartItemsList  = document.getElementById('cartItemsList');
const whatsappOrderBtn = document.getElementById('whatsappOrderBtn');

function updateCartCount() {
  if (cartCountSpan) cartCountSpan.innerText = cart.length;
}

function formatKES(n) {
  return 'KSh ' + n.toLocaleString('en-KE');
}

function openCartModal() {
  if (!cartModal) return;
  cartItemsList.innerHTML = '';

  if (cart.length === 0) {
    cartItemsList.innerHTML = '<li style="color:var(--text-muted);text-align:center;padding:1.5rem 0;">Your cart is empty — add something delicious!</li>';
  } else {
    let total = 0;
    cart.forEach((item, i) => {
      const price = PRICES[item] || 0;
      total += price;
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
      li.innerHTML = `<span>${i + 1}. ${item}</span><span style="font-weight:600;color:var(--forest);white-space:nowrap;margin-left:12px;">${formatKES(price)}</span>`;
      cartItemsList.appendChild(li);
    });

    // Total row
    const totalLi = document.createElement('li');
    totalLi.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:15px;border-top:2px solid var(--gold)!important;margin-top:4px;padding-top:12px!important;';
    totalLi.innerHTML = `<span>Total</span><span style="color:var(--gold);">${formatKES(total)}</span>`;
    cartItemsList.appendChild(totalLi);
  }
  cartModal.classList.add('active');
}

function closeCartModal() {
  if (cartModal) cartModal.classList.remove('active');
}

// Add to cart buttons
document.querySelectorAll('.order-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const item = this.getAttribute('data-item');
    cart.push(item);
    updateCartCount();

    const orig = this.innerText;
    this.innerText = 'Added ✓';
    this.classList.add('added');
    setTimeout(() => {
      this.innerText = orig;
      this.classList.remove('added');
    }, 1500);
  });
});

if (viewCartBtn)  viewCartBtn.addEventListener('click', openCartModal);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartModal);

if (whatsappOrderBtn) {
  whatsappOrderBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('Please add some items to your order first!');
      return;
    }
    const total = cart.reduce((sum, item) => sum + (PRICES[item] || 0), 0);
    const items = cart.map((item, i) => `${i + 1}. ${item} - KSh ${(PRICES[item] || 0).toLocaleString('en-KE')}`).join('%0A');
    const msg   = `Hello Jiko Kuu! I'd like to place an order:%0A%0A${items}%0A%0A*Total: KSh ${total.toLocaleString('en-KE')}*`;
    window.open(`https://wa.me/254796389201?text=${msg}`, '_blank');
    cart = [];
    updateCartCount();
    closeCartModal();
  });
}

// ==========================================
// CLOSE MODALS ON BACKDROP CLICK
// ==========================================
window.addEventListener('click', (e) => {
  if (e.target === resModal)  closeResModal();
  if (e.target === cartModal) closeCartModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeResModal();
    closeCartModal();
  }
});