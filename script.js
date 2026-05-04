const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const checkoutBtn = document.getElementById("checkoutBtn");
const closeModalButtons = document.querySelectorAll(".close-modal");
const exploreBtn = document.getElementById("exploreBtn");
const themeToggle = document.getElementById("themeToggle");
const toast = document.getElementById("toast");
const productsGrid = document.getElementById("productsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const addToCartButtons = document.querySelectorAll(".btn-add-to-cart");

let cart = [];
let currentFilter = "all";
let isDarkTheme = false;

function initEventListeners() {
  cartBtn.addEventListener("click", () => {
    cartModal.style.display = "flex";
    updateCartModal();
  });

  closeModalButtons.forEach((button) => {
    button.addEventListener("click", () => {
      cartModal.style.display = "none";
    });
  });

  window.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.style.display = "none";
    }
  });

  exploreBtn.addEventListener("click", () => {
    document.querySelector(".products").scrollIntoView({
      behavior: "smooth",
    });
  });

  themeToggle.addEventListener("click", toggleTheme);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");
      setActiveFilter(button, filter);
    });
  });

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = e.target.getAttribute("data-id");
      addToCart(productId);
    });
  });

  checkoutBtn.addEventListener("click", checkout);
}

function addToCart(productId) {
  const product = getProductById(productId);
  if (product) {
    cart.push(product);
    updateCartCount();
    showToast(`${product.name} добавлен в корзину!`);

    cartBtn.style.transform = "scale(1.2)";
    setTimeout(() => {
      cartBtn.style.transform = "scale(1)";
    }, 300);
  }
}

function getProductById(id) {
  const products = [
    { id: 1, name: "Французский Бри", price: 2450 },
    { id: 2, name: "Итальянский Пармезан", price: 3200 },
    { id: 3, name: "Голландская Гауда", price: 1850 },
    { id: 4, name: "Французский Рокфор", price: 2750 },
    { id: 5, name: "Итальянская Моцарелла", price: 1650 },
    { id: 6, name: "Швейцарский Эмменталь", price: 2950 },
  ];
  return products.find((p) => p.id == id);
}

function updateCartCount() {
  cartCount.textContent = cart.length;
}

function updateCartModal() {
  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; color: var(--text-secondary);">Корзина пуста</p>';
    return;
  }

  let total = 0;
  const itemsHtml = cart
    .map((item, index) => {
      total += item.price;
      return `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--border);">
                <div>
                    <div style="font-weight: 400;">${item.name}</div>
                    <div style="color: var(--accent); font-size: 14px;">${item.price} ₽/кг</div>
                </div>
                <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 12px;" data-index="${index}">Удалить</button>
            </div>
        `;
    })
    .join("");

  cartItems.innerHTML =
    itemsHtml +
    `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px 0; font-weight: 400; font-size: 18px;">
            <span>Итого:</span>
            <span>${total} ₽</span>
        </div>
    `;

  cartItems.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      cart.splice(index, 1);
      updateCartCount();
      updateCartModal();
      showToast("Товар удален из корзины", "warning");
    });
  });
}

function setActiveFilter(clickedButton, filter) {
  filterButtons.forEach((button) => button.classList.remove("active"));
  clickedButton.classList.add("active");

  currentFilter = filter;
  filterProducts(filter);
}

function filterProducts(filter) {
  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach((card) => {
    const category = card.getAttribute("data-category");

    let shouldShow = false;

    if (filter === "all") {
      shouldShow = true;
    } else {
      shouldShow = category === filter;
    }

    card.style.display = shouldShow ? "block" : "none";
  });
}

function toggleTheme() {
  isDarkTheme = !isDarkTheme;

  if (isDarkTheme) {
    document.documentElement.style.setProperty("--bg-primary", "#121212");
    document.documentElement.style.setProperty("--bg-secondary", "#1e1e1e");
    document.documentElement.style.setProperty("--text-primary", "#ffffff");
    document.documentElement.style.setProperty("--text-secondary", "#a0a0a0");
    document.documentElement.style.setProperty("--border", "#333333");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    document.documentElement.style.setProperty("--bg-primary", "#f8f9fa");
    document.documentElement.style.setProperty("--bg-secondary", "#ffffff");
    document.documentElement.style.setProperty("--text-primary", "#1a1a1a");
    document.documentElement.style.setProperty("--text-secondary", "#6c757d");
    document.documentElement.style.setProperty("--border", "#e9ecef");
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

function showToast(message, type = "success") {
  toast.textContent = message;

  if (type === "success") {
    toast.style.backgroundColor = "var(--success)";
  } else if (type === "warning") {
    toast.style.backgroundColor = "var(--warning)";
  }

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function checkout() {
  if (cart.length === 0) {
    showToast("Корзина пуста!", "warning");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  alert(
    `Заказ оформлен!\n\nТоваров: ${cart.length}\nОбщая сумма: ${total} ₽\n\nСпасибо за покупку!`,
  );
  cart = [];
  updateCartCount();
  updateCartModal();
  cartModal.style.display = "none";
}

initEventListeners();
updateCartCount();
