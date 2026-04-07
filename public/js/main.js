// 🔐 Protect pages
const protectedPages = ["contact.html", "cart.html"];
const currentPage = window.location.pathname.split("/").pop();
const user = JSON.parse(localStorage.getItem("currentUser"));

if (protectedPages.includes(currentPage) && !user) {
  alert("You must login first 🔐");
  window.location.href = "/pages/login.html";
}

// 📌 Load books
const container = document.getElementById("books-container");
let booksData = [];

if (container) {
  fetch("/api/books")
    .then(res => res.json())
    .then(data => {
      booksData = data;
      displayBooks(data);
    });
}

// 📌 Display books
function displayBooks(books) {
  container.innerHTML = "";

  books.forEach(book => {
    const card = document.createElement("div");
    card.className = "card";

    // ✨ animation
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
      card.style.transition = "0.5s";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 100);

    card.innerHTML = `
      <img src="${book.image}" />
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>${book.price} EGP</p>
      <button onclick="addToCart(${book.id})">Add to Cart 🛒</button>
    `;

    container.appendChild(card);
  });
}

// 🔍 search
const searchInput = document.getElementById("search");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();

    const filtered = booksData.filter(book =>
      book.title.toLowerCase().includes(value)
    );

    displayBooks(filtered);
  });
}

// 🛒 Add to cart
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const book = booksData.find(b => b.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...book, quantity: 1 }); // 🔥 fix مهم
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert("Added to cart 🛒");
}

// 📌 Dashboard form
const form = document.getElementById("book-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newBook = {
      title: document.getElementById("title").value,
      author: document.getElementById("author").value,
      price: document.getElementById("price").value,
      image: document.getElementById("image").value
    };

    fetch("/api/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newBook)
    })
    .then(res => res.json())
    .then(() => {
      alert("Book Added ✅");
      form.reset();
    });
  });
}

// 🗑️ remove
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

// 📦 cart page
const cartContainer = document.getElementById("cart-container");

if (cartContainer) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;

  cart.forEach((book, index) => {
    const itemTotal = book.price * book.quantity;
    total += itemTotal;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${book.image}" />
      <h3>${book.title}</h3>
      <p>Price: ${book.price} EGP</p>
      <p>Qty: ${book.quantity}</p>
      <p>Total: ${itemTotal} EGP</p>
      <button onclick="removeFromCart(${index})">Remove ❌</button>
    `;

    cartContainer.appendChild(card);
  });

  const totalDiv = document.createElement("h2");
  totalDiv.innerText = "Total: " + total + " EGP 💰";
  cartContainer.appendChild(totalDiv);
}

// 💳 checkout
function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Cart is empty ❌");
    return;
  }

  alert("Order placed successfully ✅");
  localStorage.removeItem("cart");
  updateCartCount();
  location.reload();
}

// 🚪 logout
function logout() {
  localStorage.removeItem("currentUser");
  alert("Logged out 👋");
  window.location.href = "/pages/login.html";
}

// 🔢 cart count
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.innerText = count;
}

updateCartCount();