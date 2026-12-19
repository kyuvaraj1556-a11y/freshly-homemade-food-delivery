const cart = [];
const grid = document.getElementById('food-grid');
const searchInput = document.getElementById('search-input');
const categories = [...document.querySelectorAll('.category')];
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-title-count').textContent = `(${count})`;
  document.getElementById('cart-total').textContent = `₹${cart.reduce((sum, item) => sum + item.price * item.qty, 0)}`;
  const holder = document.getElementById('cart-items');
  if (!cart.length) {
    holder.innerHTML = '<p class="cart-empty">Your bag is waiting for something delicious. ♡</p>';
    return;
  }
  holder.innerHTML = cart.map((item, index) => `<div class="cart-row"><div><b>${item.name}</b><small>₹${item.price} · Qty ${item.qty}</small></div><button data-remove="${index}" aria-label="Remove ${item.name}">Remove</button></div>`).join('');
  holder.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => {
    cart.splice(Number(button.dataset.remove), 1);
    renderCart();
  }));
}
document.querySelectorAll('.add-button').forEach(button => button.addEventListener('click', () => {
  const name = button.dataset.name;
  const price = Number(button.dataset.price);
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, qty: 1 });
  renderCart();
  showToast(`${name} added to your bag`);
}));
document.querySelectorAll('.save-button').forEach(button => button.addEventListener('click', () => {
  button.classList.toggle('saved');
  button.textContent = button.classList.contains('saved') ? '♥' : '♡';
  showToast(button.classList.contains('saved') ? 'Saved to your favourites' : 'Removed from favourites');
}));
let selectedCategory = 'All';
function filterMeals() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll('.food-card').forEach(card => {
    const categoryMatch = selectedCategory === 'All' || card.dataset.category === selectedCategory;
    const searchMatch = card.dataset.name.toLowerCase().includes(query) || card.textContent.toLowerCase().includes(query);
    const show = categoryMatch && searchMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  document.getElementById('result-count').textContent = `${visible} meal${visible === 1 ? '' : 's'}`;
  document.getElementById('empty-state').hidden = visible !== 0;
}
categories.forEach(button => button.addEventListener('click', () => {
  categories.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  selectedCategory = button.dataset.category;
  filterMeals();
}));
searchInput.addEventListener('input', filterMeals);
const overlay = document.getElementById('cart-overlay');
document.getElementById('open-cart').addEventListener('click', () => overlay.hidden = false);
document.getElementById('close-cart').addEventListener('click', () => overlay.hidden = true);
overlay.addEventListener('click', event => { if (event.target === overlay) overlay.hidden = true; });
document.addEventListener('keydown', event => { if (event.key === 'Escape') overlay.hidden = true; });
document.getElementById('checkout-button').addEventListener('click', () => {
  showToast(cart.length ? 'Checkout is a demo — no payment will be taken.' : 'Add a meal to your bag first.');
});
renderCart();