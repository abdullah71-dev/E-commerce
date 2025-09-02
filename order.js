// order.js
(function orderInit(){
  const ORDERS_KEY = 'orders';
  function getOrders(){ return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); }
  function saveOrders(o){ localStorage.setItem(ORDERS_KEY, JSON.stringify(o)); }

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
  let orders = getOrders();
  if (currentUser && currentUser.role !== 'admin') {
    orders = orders.filter(o => o.user === currentUser.username);
  }
  const ordersList = document.getElementById('orders-list');
  if (!orders.length) {
    ordersList.innerHTML = '<p class="muted">لا توجد طلبات حالياً.</p>';
    return;
  }

  orders.slice().reverse().forEach(order => {
    const card = document.createElement('div');
    card.className = 'order-card';
    card.innerHTML = `
      <div class="order-header">
        <div>رقم الطلب: <strong>#${order.id}</strong></div>
        <div>التاريخ: ${order.date}</div>
        <div>الحالة: <strong>${order.status}</strong></div>
      </div>
      <p>الإجمالي: <strong>${formatCurrency(order.total)}</strong></p>
      <div class="order-items"></div>
      <div style="margin-top:12px;display:flex;gap:8px">
        ${order.status === 'جديد' ? `<button class="btn" onclick="cancelOrder(${order.id})">إلغاء الطلب</button>` : ''}
        <button class="btn ghost" onclick="downloadInvoice(${order.id})">تحميل الفاتورة</button>
      </div>
    `;
    const itemsContainer = card.querySelector('.order-items');
    order.items.forEach(it => {
      const itDiv = document.createElement('div');
      itDiv.className = 'order-item';
      itDiv.innerHTML = `<img src="${it.image}" alt="${it.name}"><span>${it.name} — الكمية: ${it.qty} — ${formatCurrency(it.price)}</span>`;
      itemsContainer.appendChild(itDiv);
    });
    ordersList.appendChild(card);
  });

  window.cancelOrder = function(orderId) {
    if (!confirm('هل تريد إلغاء هذا الطلب؟')) return;
    const all = getOrders();
    const idx = all.findIndex(o => o.id === orderId);
    if (idx === -1) return alert('الطلب غير موجود');
    all[idx].status = 'ملغى';
    saveOrders(all);
    location.reload();
  };

  window.downloadInvoice = function(orderId){
    const all = getOrders();
    const ord = all.find(o => o.id === orderId);
    if (!ord) return alert('الطلب غير موجود');
    let txt = `فاتورة - طلب رقم #${ord.id}\nالتاريخ: ${ord.date}\nالمشتري: ${ord.user || 'ضيف'}\n\nالمنتجات:\n`;
    ord.items.forEach(it => { txt += `${it.name} - الكمية: ${it.qty} - السعر: ${it.price}$\n`; });
    txt += `\nالإجمالي: ${ord.total}$\nالحالة: ${ord.status}\n`;
    const blob = new Blob([txt], {type:'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `invoice_order_${ord.id}.txt`; document.body.appendChild(a); a.click();
    a.remove(); URL.revokeObjectURL(url);
  };

})();
