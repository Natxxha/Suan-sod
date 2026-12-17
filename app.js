const PRODUCTS = [
  {
    id: 1, name: "ผักกาดหอม", price: 25, unit: "ถุง",
    category: "ผักใบ", image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=600",
    description: "ผักกาดหอมสดใหม่ เหมาะสำหรับทำสลัดและรับประทานคู่กับอาหาร"
  },
  {
    id: 2, name: "บรอกโคลี", price: 45, unit: "หัว",
    category: "ผักใบ", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600",
    description: "บรอกโคลีสด สะอาด เหมาะสำหรับผัดและต้ม"
  },
  {
    id: 3, name: "แครอท", price: 30, unit: "ถุง",
    category: "ผักหัว", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600",
    description: "แครอทสีสวย หวานกรอบ ใช้ประกอบอาหารได้หลากหลาย"
  },
  {
    id: 4, name: "มะเขือเทศ", price: 35, unit: "ถุง",
    category: "ผักผล", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",
    description: "มะเขือเทศสด เหมาะสำหรับทำสลัดและประกอบอาหาร"
  },
  {
    id: 5, name: "แตงกวา", price: 20, unit: "ถุง",
    category: "ผักผล", image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600",
    description: "แตงกวาสด กรอบ รับประทานง่าย"
  },
  {
    id: 6, name: "กะหล่ำปลี", price: 30, unit: "หัว",
    category: "ผักใบ", image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=600",
    description: "กะหล่ำปลีสด เหมาะสำหรับผัดและต้ม"
  },
  {
    id: 7, name: "พริกสด", price: 25, unit: "ถุง",
    category: "ผักปรุงรส", image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600",
    description: "พริกสดสำหรับเพิ่มรสชาติให้อาหาร"
  },
  {
    id: 8, name: "ข้าวโพดหวาน", price: 35, unit: "ฝัก",
    category: "ผักผล", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600",
    description: "ข้าวโพดหวาน เหมาะสำหรับต้มและประกอบอาหาร"
  },
  {
    id: 9, name: "กะหล่ำปลีม่วง", price: 35, unit: "หัว",
    category: "ผักใบ", image: "https://images.openai.com/static-rsc-4/mVX7BsCu2cdsROJRjMvwOwHy3wY2o6MYvgTOqsZ4HzxNJjG8d4JNpWZqAPPMTuTzvWc5TTxbCZjuzckLmQO0HuSC-IK6Ebw8bBZsUWLqvsZs8MBrNDw0dcuIgsRGPm1iKsJqe4NbPR7kIS7JXLDx96UjrK2Q512QBFzs3p729oEWepK-YDOMA1WZz6_jGPrL?purpose=fullsize",
    description: "กะหล่ำปลีม่วงสีสวย เหมาะสำหรับสลัด"
  },
  {
    id: 10, name: "กะหล่ำดอก", price: 40, unit: "หัว",
    category: "ผักใบ", image: "https://images.openai.com/static-rsc-4/bbcxm9LzpwV0KnuMbZU8LmTDM2penbAgREaUpKbuP2cSY5YqEpQPy_elIrAiGGd8HJ9tBYh8kMJhAIohmrRTI07ackc01nAQPoRxVf1YDV7Uaksd3DxCMC231pSyjuIzAyiYL0x1B6u81_6GgObSmLRKKrOr7DeYFjgq1sp9YQDyaW7Yxyrovn6zBWR6b8js?purpose=fullsize",
    description: "กะหล่ำดอกสด สะอาด เหมาะสำหรับผัดและต้ม"
  },
  {
    id: 11, name: "ข้าวโพดอ่อน", price: 30, unit: "แพ็ก",
    category: "ผักผล", image: "https://images.openai.com/static-rsc-4/v-xFMwfVgU7YpCRiuRWLU2Ouayj2DmrHsbHa2ZbFL7vMaMTydL2IJ9aAwlCwUhKrxro_c6HCUI2l-waFAFRaEZiygb_I7-D5Le6WGptkAMngXpH12WdGVxACqQs3-PyNcqDdGh8L53uOLouvq3SCeCMUxWMcidkI5MNENj7TcphwkBX_3zSfFS_c2eeb-ExR?purpose=fullsize",
    description: "ข้าวโพดอ่อนสำหรับผัดและทำอาหาร"
  },
  {
    id: 12, name: "ผักกวางตุ้ง", price: 25, unit: "กำ",
    category: "ผักใบ", image: "https://tse4.mm.bing.net/th/id/OIP.W45ucXeu5CtQYPrHgHTUTAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "ผักกวางตุ้งสด เหมาะสำหรับต้มจืดและผัด"
  },
  {
    id: 13, name: "ผักบุ้งจีน", price: 20, unit: "กำ",
    category: "ผักใบ", image: "https://images.openai.com/static-rsc-4/96gYrMhdHFvZuVGrIrl-5hmk22ZUHO5Socqhc4QjSuCJ3c6qVDshiok-ZhEJYpHnyGz6VV1VVVtdSob3Fp5TkB3yASVEB-PMFbUaKN-A8vXSQy8XdOa4fKc5UWlh300ld9DMN_lHTyNhZ-Wp5S0vddYbLMQrUItbUsKAIZdLqJAF7CVKrdGDlbMymMuj3z7Y?purpose=fullsize",
    description: "ผักบุ้งจีนสด เหมาะสำหรับผัดผักบุ้ง"
  },
  {
    id: 14, name: "ผักชี", price: 15, unit: "กำ",
    category: "ผักปรุงรส", image: "https://images.openai.com/static-rsc-4/vozqUYMJ9GEgotzmwhKXJOAOF0-lYhF5LK4j_PVI8n4ge3zcZBLQ2v_iFpR-IXxBEZ2pog67618c4tw0UcO5TCufl91iorF7PBZ4iUYwZCyN6Y9UyTLRRld7WlQ82gY4-gZnPKLybPsm6a1goEsfHf5R7KT9T29OwWCeitZ4r2Fm3XLDk282bMtINPJeSs04?purpose=fullsize",
    description: "ผักชีสดสำหรับโรยหน้าและปรุงอาหาร"
  }
];

const getData = (key, fallback = []) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getCart = () => getData("suanSodCart");
const getFavorites = () => getData("suanSodFavorites");
const getOrders = () => getData("suanSodOrders");

function money(number) {
  return Number(number).toLocaleString("th-TH") + " บาท";
}

function addToCart(id, quantity = 1) {
  const cart = getCart();
  const item = cart.find(p => p.id === Number(id));

  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ id: Number(id), quantity });
  }

  saveData("suanSodCart", cart);
  updateBadges();
  alert("เพิ่มสินค้าลงตะกร้าเรียบร้อยแล้ว");
}

function toggleFavorite(id) {
  let favorites = getFavorites();
  id = Number(id);

  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  saveData("suanSodFavorites", favorites);
  updateBadges();
  renderCurrentPage();
}

function updateBadges() {
  const cartCount = getCart().reduce((sum, item) => sum + item.quantity, 0);
  const favoriteCount = getFavorites().length;

  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = cartCount;
  });

  document.querySelectorAll("[data-favorite-count]").forEach(el => {
    el.textContent = favoriteCount;
  });
}

function productCard(product) {
  const favorite = getFavorites().includes(product.id);

  return `
    <article class="product-card">
      <button class="heart-btn ${favorite ? "active" : ""}"
        onclick="toggleFavorite(${product.id})"
        aria-label="เพิ่มหรือนำออกจากรายการโปรด">
        ${favorite ? "♥" : "♡"}
      </button>

      <a href="product-detail.html?id=${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </a>

      <div class="product-info">
        <p>${product.category}</p>
        <h3>${product.name}</h3>
        <div class="price">${money(product.price)} / ${product.unit}</div>
        <div class="card-actions">
          <button class="btn" onclick="addToCart(${product.id})">
            เพิ่มลงตะกร้า
          </button>
          <a class="btn btn-light" href="product-detail.html?id=${product.id}">
            ดูสินค้า
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const container = document.getElementById("product-list");
  if (!container) return;

  const search = document.getElementById("search-product");
  const category = document.getElementById("filter-category");

  function display() {
    const keyword = search?.value.toLowerCase() || "";
    const selected = category?.value || "";

    const filtered = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(keyword) &&
      (!selected || p.category === selected)
    );

    container.innerHTML = filtered.length
      ? filtered.map(productCard).join("")
      : `<div class="empty">ไม่พบสินค้าที่ค้นหา</div>`;
  }

  if (search) search.oninput = display;
  if (category) category.onchange = display;

  display();
}

function renderHome() {
  const container = document.getElementById("featured-products");
  if (container) {
    container.innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
  }
}

function renderDetail() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const id = Number(new URLSearchParams(location.search).get("id"));
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    container.innerHTML = `<div class="empty">ไม่พบสินค้านี้</div>`;
    return;
  }

  container.innerHTML = `
    <div>
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div>
      <p class="eyebrow">${product.category}</p>
      <h1>${product.name}</h1>
      <div class="price">${money(product.price)} / ${product.unit}</div>
      <p>${product.description}</p>

      <div class="quantity">
        <button onclick="changeDetailQuantity(-1)">−</button>
        <input id="detail-quantity" type="number" min="1" value="1">
        <button onclick="changeDetailQuantity(1)">+</button>
      </div>

      <button class="btn" onclick="addDetailToCart(${product.id})">
        เพิ่มลงตะกร้า
      </button>
      <button class="btn btn-light" onclick="toggleFavorite(${product.id})">
        ${getFavorites().includes(product.id) ? "♥ อยู่ในรายการโปรด" : "♡ เพิ่มรายการโปรด"}
      </button>
    </div>
  `;
}

function changeDetailQuantity(amount) {
  const input = document.getElementById("detail-quantity");
  if (!input) return;
  input.value = Math.max(1, Number(input.value || 1) + amount);
}

function addDetailToCart(id) {
  const quantity = Math.max(
    1,
    Number(document.getElementById("detail-quantity")?.value || 1)
  );
  addToCart(id, quantity);
}

function renderFavorites() {
  const container = document.getElementById("favorite-list");
  if (!container) return;

  const favorites = getFavorites();
  const products = PRODUCTS.filter(p => favorites.includes(p.id));

  container.innerHTML = products.length
    ? products.map(productCard).join("")
    : `<div class="empty">
        <div class="emoji">♡</div>
        <h3>ยังไม่มีรายการโปรด</h3>
        <p>กดรูปหัวใจบนสินค้าที่ชอบเพื่อบันทึกไว้</p>
        <br><a class="btn" href="products.html">เลือกชมสินค้า</a>
      </div>`;
}

function renderCart() {
  const container = document.getElementById("cart-content");
  if (!container) return;

  const cart = getCart();

  if (!cart.length) {
    container.innerHTML = `
      <div class="empty">
        <div class="emoji">🛒</div>
        <h3>ตะกร้าสินค้ายังว่างอยู่</h3>
        <br><a class="btn" href="products.html">เลือกซื้อสินค้า</a>
      </div>`;
    return;
  }

  let total = 0;

  const rows = cart.map(item => {
    const p = PRODUCTS.find(product => product.id === item.id);
    if (!p) return "";

    const subtotal = p.price * item.quantity;
    total += subtotal;

    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <h3>${p.name}</h3>
          <p>${money(p.price)} / ${p.unit}</p>
        </div>
        <div class="quantity">
          <button onclick="changeCartQuantity(${p.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeCartQuantity(${p.id}, 1)">+</button>
        </div>
        <div>
          <strong>${money(subtotal)}</strong><br>
          <button class="btn btn-danger" onclick="removeCartItem(${p.id})">
            ลบ
          </button>
        </div>
      </div>`;
  }).join("");

  container.innerHTML = `
    <div class="panel">${rows}</div>
    <div class="panel summary">
      <div class="summary-line"><span>รวมสินค้า</span><strong>${money(total)}</strong></div>
      <div class="summary-line total"><span>ยอดรวม</span><span>${money(total)}</span></div>
      <br><a class="btn" href="checkout.html">ดำเนินการสั่งซื้อ</a>
    </div>`;
}

function changeCartQuantity(id, amount) {
  const cart = getCart();
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    saveData("suanSodCart", cart.filter(p => p.id !== id));
  } else {
    saveData("suanSodCart", cart);
  }

  updateBadges();
  renderCart();
}

function removeCartItem(id) {
  saveData("suanSodCart", getCart().filter(p => p.id !== id));
  updateBadges();
  renderCart();
}

function renderCheckout() {
  const container = document.getElementById("checkout-summary");
  if (!container) return;

  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = `<p>ไม่มีสินค้าในตะกร้า <a href="products.html">เลือกซื้อสินค้า</a></p>`;
    document.getElementById("checkout-form")?.querySelector("button")?.setAttribute("disabled", "disabled");
    return;
  }

  let total = 0;
  const rows = cart.map(item => {
    const p = PRODUCTS.find(product => product.id === item.id);
    if (!p) return "";

    const subtotal = p.price * item.quantity;
    total += subtotal;

    return `<div class="summary-line">
      <span>${p.name} × ${item.quantity}</span>
      <strong>${money(subtotal)}</strong>
    </div>`;
  }).join("");

  container.innerHTML = `
    ${rows}
    <div class="summary-line total">
      <span>ยอดชำระทั้งหมด</span><span>${money(total)}</span>
    </div>`;
}

function submitOrder(event) {
  event.preventDefault();

  const cart = getCart();
  if (!cart.length) {
    alert("กรุณาเลือกสินค้าก่อนสั่งซื้อ");
    return;
  }

  const form = event.target;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const order = {
    orderId: "SS" + Date.now().toString().slice(-8),
    customer: formData.get("customer"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    payment: formData.get("payment"),
    items: cart,
    total: cart.reduce((sum, item) => {
      const p = PRODUCTS.find(product => product.id === item.id);
      return sum + (p ? p.price * item.quantity : 0);
    }, 0),
    date: new Date().toLocaleString("th-TH")
  };

  const orders = getOrders();
  orders.push(order);
  saveData("suanSodOrders", orders);
  saveData("suanSodLastOrder", order);
  saveData("suanSodCart", []);

  location.href = "order-success.html";
}

function renderSuccess() {
  const container = document.getElementById("success-content");
  if (!container) return;

  const order = getData("suanSodLastOrder", null);

  if (!order) {
    container.innerHTML = `
      <div class="empty">
        <h3>ยังไม่มีข้อมูลคำสั่งซื้อ</h3>
        <a class="btn" href="products.html">กลับไปเลือกสินค้า</a>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="panel" style="text-align:center">
      <div class="emoji">✅</div>
      <h1 style="color:var(--green)">สั่งซื้อสำเร็จ!</h1>
      <p>ขอบคุณที่เลือกซื้อสินค้ากับสวนสด</p>
      <br>
      <h3>เลขคำสั่งซื้อ: ${order.orderId}</h3>
      <p>ชื่อผู้สั่งซื้อ: ${order.customer}</p>
      <p>เบอร์โทรศัพท์: ${order.phone}</p>
      <p>วิธีชำระเงิน: ${order.payment}</p>
      <div class="total">ยอดรวม ${money(order.total)}</div>
      <br>
      <a class="btn" href="index.html">กลับหน้าแรก</a>
    </div>`;
}

function renderCurrentPage() {
  renderHome();
  renderProducts();
  renderDetail();
  renderFavorites();
  renderCart();
  renderCheckout();
  renderSuccess();
}

document.addEventListener("DOMContentLoaded", () => {
  updateBadges();
  renderCurrentPage();

  document.getElementById("checkout-form")
    ?.addEventListener("submit", submitOrder);
});