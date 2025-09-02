// cart.js
const CART_KEY = 'cart';

function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }
function clearCart(){ localStorage.removeItem(CART_KEY); updateCartCount(); }

function addToCart(id, qty = 1) {
  const prod = getProducts().find(p => p.id === id);
  if (!prod) return alert('المنتج غير موجود');
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, qty });
  saveCart(cart);
  alert('تمت الإضافة إلى السلة');
}

function addToCartFromDetail(id){
  const qty = Number(document.getElementById('buy-qty').value || 1);
  addToCart(id, qty);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartPage();
}

function changeItemQty(index, newQty) {
  const cart = getCart();
  if (newQty < 1) return;
  cart[index].qty = newQty;
  saveCart(cart);
  renderCartPage();
}

function updateCartCount(){
  const count = getCart().reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

// render cart page
function renderCartPage(){
  const container = document.getElementById('cart-list');
  const cart = getCart();
  if (!container) return;
  container.innerHTML = '';
  if (!cart.length) {
    container.innerHTML = '<p>السلة فارغة. <a href="home.html">تسوق الآن</a></p>';
    document.getElementById('summary-count').textContent = 0;
    document.getElementById('summary-subtotal').textContent = formatCurrency(0);
    document.getElementById('summary-total').textContent = formatCurrency(0);
    updateCartCount();
    return;
  }
  let subtotal = 0;
  cart.forEach((item, idx) => {
    subtotal += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div style="flex:1">
        <h3>${item.name}</h3>
        <p class="muted">السعر: ${formatCurrency(item.price)}</p>
        <div style="display:flex;gap:8px;align-items:center;margin-top:8px">
          <button onclick="changeItemQty(${idx}, ${item.qty - 1})">-</button>
          <input type="number" value="${item.qty}" min="1" onchange="changeItemQty(${idx}, Number(this.value))" style="width:60px">
          <button onclick="changeItemQty(${idx}, ${item.qty + 1})">+</button>
          <button class="btn ghost" style="margin-left:12px" onclick="removeFromCart(${idx})">حذف</button>
        </div>
      </div>
      <div style="min-width:100px;text-align:left">
        <p>المجموع: <strong>${formatCurrency(item.price * item.qty)}</strong></p>
      </div>
    `;
    container.appendChild(div);
  });
  const shipping = Number(document.getElementById('summary-shipping') ? document.getElementById('summary-shipping').textContent.replace('$','') : 10);
  const total = subtotal + shipping;
  document.getElementById('summary-count').textContent = getCart().reduce((s,i)=>s+i.qty,0);
  document.getElementById('summary-subtotal').textContent = formatCurrency(subtotal);
  document.getElementById('summary-total').textContent = formatCurrency(total);
  updateCartCount();
}

// complete order and save to orders list
function completeOrder(shipping = 10) {
  const cart = getCart();
  if (!cart.length) { alert('السلة فارغة'); return; }

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  const subtotal = cart.reduce((s,i)=>s + i.price * i.qty, 0);
  const total = subtotal + Number(shipping);
  const ORDERS_KEY = 'orders';
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');

  const newId = orders.length ? Math.max(...orders.map(o=>o.id)) + 1 : 1;
  const order = {
    id: newId,
    items: cart.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, image: i.image })),
    subtotal,
    shipping,
    total,
    date: new Date().toLocaleString(),
    status: 'جديد',
    user: currentUser ? currentUser.username : 'guest',
    address: document.getElementById('address') ? document.getElementById('address').value : ''
  };

  orders.push(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  clearCart();
  alert('تم إنشاء الطلب بنجاح. رقم الطلب: #' + newId);
  window.location.href = 'order.html';
}
