
const products = [
  {
    name: "Moncler Maya Down Jacket",
    category: "kurtka",
    group: "Erkaklar",
    price: 1995,
    image: "https://moncler-cdn.thron.com/api/v1/content-delivery/shares/dpx6uv/contents/L20911A5360068950999_1/image/moncler-maya-hooded-short-down-jacket-men-black-moncler-0.jpg?q_auto=highest&w=1300"
  },
  {
    name: "Ravenlock Hooded Jacket",
    category: "kurtka",
    group: "Erkaklar",
    price: 1895,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Classic Puffer Jacket",
    category: "kurtka",
    group: "Erkaklar",
    price: 1450,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Women's Short Puffer",
    category: "kurtka",
    group: "Ayollar",
    price: 1390,
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Long Winter Coat",
    category: "palto",
    group: "Ayollar",
    price: 1690,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Wool Blend Coat",
    category: "palto",
    group: "Erkaklar",
    price: 1250,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Premium Wool Sweater",
    category: "sviter",
    group: "Unisex",
    price: 590,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Classic Knit Sweater",
    category: "sviter",
    group: "Ayollar",
    price: 650,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Zip Knit Cardigan",
    category: "sviter",
    group: "Erkaklar",
    price: 720,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Cotton Logo T-Shirt",
    category: "futbolka",
    group: "Erkaklar",
    price: 320,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Premium Basic T-Shirt",
    category: "futbolka",
    group: "Ayollar",
    price: 280,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Logo Print T-Shirt",
    category: "futbolka",
    group: "Unisex",
    price: 350,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Classic Casual Trousers",
    category: "shim",
    group: "Erkaklar",
    price: 480,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Modern Wide Leg Pants",
    category: "shim",
    group: "Ayollar",
    price: 520,
    image: "https://images.unsplash.com/photo-1506629905607-d9a7d9f3c1e8?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Sport Style Pants",
    category: "shim",
    group: "Unisex",
    price: 390,
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Wool Logo Beanie",
    category: "bosh",
    group: "Aksessuar",
    price: 250,
    image: "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Classic Winter Beanie",
    category: "bosh",
    group: "Aksessuar",
    price: 290,
    image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Baseball Cap",
    category: "bosh",
    group: "Aksessuar",
    price: 220,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Warm Hooded Jacket",
    category: "kurtka",
    group: "Ayollar",
    price: 1580,
    image: "https://images.unsplash.com/photo-1548624149-f0b6e5a1b2a4?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Luxury Knit Pullover",
    category: "sviter",
    group: "Unisex",
    price: 780,
    image: "https://images.unsplash.com/photo-1618354691229-88d47f285158?auto=format&fit=crop&w=900&q=85"
  }
];

let cart = [];
let currentFilter = "all";
let slideIndex = 0;
let slideTimer;

const productGrid = document.getElementById("productGrid");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

// Mahsulotlarni chiqarish
function renderProducts(list = products) {
  productGrid.innerHTML = "";

  if (list.length === 0) {
    productGrid.innerHTML = "<p>Bu kategoriyada mahsulot topilmadi.</p>";
    return;
  }

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageBox = document.createElement("div");
    imageBox.className = "product-image";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    // Rasm yuklanmasa zaxira rasmni ko‘rsatish
    image.onerror = function () {
      this.onerror = null;
      this.src = "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85";
    };

    const tag = document.createElement("span");
    tag.className = "product-tag";
    tag.textContent = "COLLECTION";

    imageBox.append(image, tag);

    const info = document.createElement("div");
    info.className = "product-info";

    const group = document.createElement("p");
    group.className = "product-category";
    group.textContent = product.group.toUpperCase();

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("strong");
    price.className = "product-price";
    price.textContent = "$" + product.price.toLocaleString("en-US");

    const button = document.createElement("button");
    button.className = "add-btn";
    button.textContent = "Savatchaga qo‘shish";
    button.addEventListener("click", () => addToCart(product));

    info.append(group, title, price, button);
    card.append(imageBox, info);
    productGrid.appendChild(card);
  });
}

renderProducts();

// Filtrlar
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");
    currentFilter = button.dataset.filter;
    applyFilters();
  });
});

function applyFilters() {
  let filtered = currentFilter === "all"
    ? [...products]
    : products.filter(product => product.category === currentFilter);

  const sort = document.getElementById("sortSelect").value;

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderProducts(filtered);
}

document.getElementById("sortSelect").addEventListener("change", applyFilters);

// Navbar kategoriyalariga bosish
document.querySelectorAll("[data-nav-filter]").forEach(link => {
  link.addEventListener("click", () => {
    const filter = link.dataset.navFilter;
    const filterButton = document.querySelector(
      `.filter-btn[data-filter="${filter}"]`
    );

    if (filterButton) filterButton.click();
    document.getElementById("navMenu").classList.remove("open");
  });
});

// Savatcha
function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  showToast(product.name + " savatchaga qo‘shildi");
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");

  container.innerHTML = "";

  if (cart.length === 0) {
    container.textContent = "Savatchangiz hozircha bo‘sh.";
    totalElement.textContent = "$0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const row = document.createElement("div");
    row.className = "cart-row";

    const name = document.createElement("span");
    name.textContent = `${item.name} × ${item.quantity}`;

    const price = document.createElement("strong");
    price.textContent = "$" + (item.price * item.quantity).toLocaleString("en-US");

    const remove = document.createElement("button");
    remove.textContent = "O‘chirish";
    remove.addEventListener("click", () => {
      cart.splice(index, 1);
      updateCartCount();
      renderCart();
    });

    row.append(name, price, remove);
    container.appendChild(row);
  });

  totalElement.textContent = "$" + total.toLocaleString("en-US");
}

document.getElementById("cartBtn").addEventListener("click", () => {
  renderCart();
  openModal("cartModal");
});

// Modal oynalar
function openModal(id) {
  document.getElementById(id).classList.add("show");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}

document.getElementById("loginBtn").addEventListener("click", () => {
  openModal("registerModal");
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) modal.classList.remove("show");
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal.show").forEach(modal => {
      modal.classList.remove("show");
    });
  }
});

// Ro‘yxatdan o‘tish — demo
document.getElementById("registerForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("registerMessage").textContent =
    "Ma’lumot qabul qilindi. Bu demo ro‘yxatdan o‘tish oynasi.";
  event.target.reset();
});

// Buyurtma
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Avval savatchaga mahsulot qo‘shing");
    return;
  }

  closeModal("cartModal");
  openModal("orderModal");
});

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    showToast("Savatcha bo‘sh");
    closeModal("orderModal");
    return;
  }

  const order = {
    customer: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    address: document.getElementById("customerAddress").value.trim(),
    items: cart.map(item => ({ ...item })),
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    date: new Date().toISOString()
  };

  const previousOrders = JSON.parse(
    localStorage.getItem("monclerDemoOrders") || "[]"
  );

  previousOrders.push(order);
  localStorage.setItem("monclerDemoOrders", JSON.stringify(previousOrders));

  document.getElementById("orderMessage").textContent =
    "Buyurtma demo tarzida saqlandi. Do‘konga yoki Telegramga yuborilmadi.";

  cart = [];
  updateCartCount();
  event.target.reset();
  renderCart();
});

// Tun / kun rejimi
document.getElementById("themeBtn").addEventListener("click", event => {
  document.body.classList.toggle("dark");

  event.currentTarget.textContent =
    document.body.classList.contains("dark") ? "☀" : "☾";
});

// Mobil navbar
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navMenu").classList.remove("open");
  });
});

// Carousel
const slides = [...document.querySelectorAll(".hero-slide")];
const dotsContainer = document.getElementById("heroDots");
const slideCount = document.getElementById("slideCount");
const progressBar = document.getElementById("progressBar");

slides.forEach((slide, index) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Slayd ${index + 1}`);

  dot.addEventListener("click", () => {
    showSlide(index);
    startSlider();
  });

  dotsContainer.appendChild(dot);
});

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === slideIndex);
  });

  [...dotsContainer.children].forEach((dot, i) => {
    dot.classList.toggle("active", i === slideIndex);
  });

  slideCount.textContent = "0" + (slideIndex + 1);
  progressBar.style.width = ((slideIndex + 1) / slides.length * 100) + "%";
}

document.getElementById("nextSlide").addEventListener("click", () => {
  showSlide(slideIndex + 1);
  startSlider();
});

document.getElementById("prevSlide").addEventListener("click", () => {
  showSlide(slideIndex - 1);
  startSlider();
});

function startSlider() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(slideIndex + 1), 5500);
}

showSlide(0);
startSlider();

// Newsletter demo
document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("newsletterMessage").textContent =
    "Rahmat! Email manzilingiz demo tarzida qabul qilindi.";
  event.target.reset();
});
