function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(sectionId).classList.add("active");
}

function logoutAdmin() {
    localStorage.removeItem("isAdmin");
    window.location.href = "index.html";
}

document.getElementById("admin-form").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("p-name").value.trim();
    let price = document.getElementById("p-price").value;
    let category = document.getElementById("p-category").value.trim();
    let image = document.getElementById("p-image").value.trim();
    let desc = document.getElementById("p-desc").value.trim();

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.push({
        id: Date.now(),
        name,
        price,
        category,
        image,
        desc
    });

    localStorage.setItem("products", JSON.stringify(products));
    renderAdminProducts();

    this.reset();
});

// عرض المنتجات في لوحة الأدمن
function renderAdminProducts() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("admin-list");
    container.innerHTML = "";

    products.forEach(prod => {
        let div = document.createElement("div");
        div.className = "admin-product";
        div.innerHTML = `
            <img src="${prod.image}" alt="${prod.name}">
            <div>
                <h3>${prod.name}</h3>
                <p>السعر: ${prod.price} ج.م</p>
                <p>الفئة: ${prod.category}</p>
                <button onclick="deleteProduct(${prod.id})" class="btn danger">حذف</button>
            </div>
        `;
        container.appendChild(div);
    });
}

// حذف منتج
function deleteProduct(id) {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    products = products.filter(p => p.id !== id);
    localStorage.setItem("products", JSON.stringify(products));
    renderAdminProducts();
}

// عرض الطلبات
function renderAdminOrders() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let container = document.getElementById("orders-admin-list");
    container.innerHTML = "";

    if (orders.length === 0) {
        container.innerHTML = "<p>لا توجد طلبات حالياً.</p>";
        return;
    }

    orders.forEach(order => {
        let div = document.createElement("div");
        div.className = "order-item";
        div.innerHTML = `
            <h3>طلب #${order.id}</h3>
            <p>الاسم: ${order.customerName}</p>
            <p>المجموع: ${order.total} ج.م</p>
        `;
        container.appendChild(div);
    });
}

// تحميل البيانات عند فتح الصفحة
window.onload = function () {
    renderAdminProducts();
    renderAdminOrders();
};
