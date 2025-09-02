function formatCurrency(num){ return num + '$'; }

function scrollToProducts(){ document.getElementById('products-grid')?.scrollIntoView({behavior:'smooth'}); }

function renderProducts(list, containerId = 'products-grid'){
  const grid = document.getElementById(containerId);
  if(!grid) return;
  grid.innerHTML = '';
  list.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <div class="card-media"><img src="${p.image}" alt="${p.name}"></div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="muted small">${p.category}</p>
        <p class="price">${formatCurrency(p.price)}</p>
        <div class="card-actions">
          <button class="btn" onclick="viewProduct(${p.id})">عرض</button>
          <button class="btn ghost" onclick="addToCart(${p.id},1)">أضف للسلة</button>
        </div>
      </div>
    `;
    grid.appendChild(div);
  });
}

function viewProduct(id){ location.href = `product.html?id=${id}`; }

function liveSearch(){
  const input = document.getElementById('search-input');
  const q = input ? input.value.trim().toLowerCase() : '';
  const suggestions = document.getElementById('search-suggestions');
  if(!suggestions) return;
  suggestions.innerHTML = '';
  if(!q) return;
  const found = getProducts().filter(p => p.name.toLowerCase().includes(q)).slice(0,8);
  found.forEach(p => {
    const el = document.createElement('div');
    el.className = 'suggestion-item';
    el.innerHTML = `<strong>${p.name}</strong> <span class="muted small">${formatCurrency(p.price)}</span>`;
    el.onclick = ()=> location.href = `product.html?id=${p.id}`;
    suggestions.appendChild(el);
  });
}

function filterByCategory(category) {
    const allProducts = getProducts(); // جلب المنتجات من localStorage أو products.js
    let filteredProducts;

    if (category === 'كل') {
        filteredProducts = allProducts;
    } else {
        filteredProducts = allProducts.filter(p => p.category === category);
    }

    document.getElementById('section-title').textContent = category;
    renderProducts(filteredProducts); // نفس الدالة اللي بترسم المنتجات في الصفحة
}


function viewProduct(id) {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const product = products.find(p => p.id === id);

  if (!product) {
    alert("المنتج غير موجود!");
    return;
  }

  document.getElementById("m-name").textContent = product.name;
  document.getElementById("m-price").textContent = product.price;
  document.getElementById("m-category").textContent = product.category;
  document.getElementById("m-desc").textContent = product.desc;
  document.getElementById("m-image").src = product.image;

  document.getElementById("productModal").style.display = "block";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}
