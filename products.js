// products.js
const PRODUCTS_KEY = 'products';

function getProducts() {
  const raw = localStorage.getItem(PRODUCTS_KEY);
  if (!raw) {
    const initial = [
      { id: 1, name: "سماعات لاسلكية BL-200", price: 45, category: "إلكترونيات", rating: 4.5,
        image: "https://via.placeholder.com/420x300?text=Headphones",
        images: ["https://via.placeholder.com/420x300?text=Headphones","https://via.placeholder.com/420x300/eee?text=Side"],
        description: "سماعات بلوتوث بجودة صوت ممتازة وعمر بطارية طويل." },
      { id: 2, name: "هاتف ذكي XPhone 12", price: 299, category: "إلكترونيات", rating: 4.7,
        image: "images/OIP (2).webp",
        images: ["images/OIP (2).webp","images/OIP (2).webp"],
        description: "هاتف ذكي بمعالج قوي وشاشة عالية الوضوح." },
      { id: 3, name: "قميص رجالي كاجوال", price: 25, category: "أزياء", rating: 4.1,
        image: "https://via.placeholder.com/420x300?text=Shirt",
        images: ["https://via.placeholder.com/420x300?text=Shirt"],
        description: "قميص قطني مريح بتصميم عصري." }
    ];
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(initial));
    return initial;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error('خطأ في قراءة المنتجات من localStorage', e);
    return [];
  }
}

function saveProducts(list) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
}

function addProduct(product) {
  const list = getProducts();
  const id = list.length ? Math.max(...list.map(p => p.id)) + 1 : 1;
  product.id = id;
  list.push(product);
  saveProducts(list);
  return product;
}

function updateProduct(id, newData) {
  const list = getProducts();
  const idx = list.findIndex(p => p.id === id);
  if (idx === -1) return false;
  list[idx] = { ...list[idx], ...newData, id };
  saveProducts(list);
  return true;
}

function deleteProduct(id) {
  let list = getProducts();
  list = list.filter(p => p.id !== id);
  saveProducts(list);
  return true;
}

