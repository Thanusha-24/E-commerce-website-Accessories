function toggleWishlist(button) {
    button.classList.toggle("active");
    const heart = button.querySelector(".heart-icon");
    if (button.classList.contains("active")) {
      heart.textContent = "❤️";
    } else {
      heart.textContent = "🤍";
    }
  
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);
    const image = button.dataset.image;
  
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  
    if (button.classList.contains("active")) {
      if (!wishlist.some(item => item.name === name)) {
        wishlist.push({ name, price, image });
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
      }
    } else {
      wishlist = wishlist.filter(item => item.name !== name);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }
  
    updateWishlistCount();
  }
  
  function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }
  
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }
  
  function removeFromCart(name) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
  }
  
  function removeFromWishlist(name) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    wishlist = wishlist.filter(item => item.name !== name);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    renderWishlist();
    updateWishlistCount();
  }
  
  function renderWishlist() {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const container = document.getElementById("wishlist-container");
    if (!container) return;
    container.innerHTML = "";
  
    wishlist.forEach(item => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="wishlist-img">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${item.name}', ${item.price}, '${item.image}')">Add to Cart</button>
        <button onclick="removeFromWishlist('${item.name}')">Remove</button>
      `;
      container.appendChild(div);
    });
  }
  
  function renderCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const container = document.getElementById("cart-container");
    const totalDiv = document.getElementById("cart-total");
  
    if (!container) return;
  
    container.innerHTML = "";
  
    let totalAmount = 0;
  
    cart.forEach(item => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-img">
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <button onclick="removeFromCart('${item.name}')">Remove</button>
      `;
      container.appendChild(div);
  
      totalAmount += item.price * item.quantity;
    });
  
    if (totalDiv) {
      totalDiv.textContent = `Total: ₹${totalAmount}`;
     
    }
  }
  
  function updateWishlistCount() {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const countElement = document.getElementById("wishlist-count");
    if (countElement) {
      countElement.textContent = wishlist.length;
    }
  }
  
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countElement = document.getElementById("cart-count");
    if (countElement) {
      countElement.textContent = cart.length;
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    const productContainer = document.getElementById("products");
    const sortSelect = document.getElementById("sort-select");
    const filterSelect = document.getElementById("filter-select");
  
    const products = Array.from(productContainer.getElementsByClassName("product-card"));
  
    let currentFilter = "all";
    let currentSort = "default";
  
    function extractPrice(text) {
      return parseInt(text.replace(/[^\d]/g, ""));
    }
  
    function extractRating(text) {
      const match = text.match(/(\d+(\.\d+)?)/);
      return match ? parseFloat(match[0]) : 0;
    }
  
    function sortProducts() {
      currentSort = sortSelect.value;
      updateDisplay();
    }
  
    function filterProducts() {
      currentFilter = filterSelect.value;
      updateDisplay();
    }
  
    function updateDisplay() {
      let filteredProducts = products.filter(product => {
        const priceText = product.querySelector(".price").innerText;
        const price = extractPrice(priceText);
  
        if (currentFilter === "under-1000" && price >= 1000) return false;
        if (currentFilter === "1000-5000" && (price < 1000 || price > 5000)) return false;
        if (currentFilter === "above-5000" && price <= 5000) return false;
  
        return true;
      });
  
      if (currentSort === "price-asc") {
        filteredProducts.sort((a, b) => extractPrice(a.querySelector(".price").innerText) - extractPrice(b.querySelector(".price").innerText));
      } else if (currentSort === "price-desc") {
        filteredProducts.sort((a, b) => extractPrice(b.querySelector(".price").innerText) - extractPrice(a.querySelector(".price").innerText));
      } else if (currentSort === "rating-desc") {
        filteredProducts.sort((a, b) => extractRating(b.querySelector(".rating").innerText) - extractRating(a.querySelector(".rating").innerText));
      }
  
      // Clear container and re-append sorted/filtered items
      productContainer.innerHTML = "";
      filteredProducts.forEach(product => productContainer.appendChild(product));
    }
  
    // Initial call
    updateDisplay();
  
    // Expose functions to global scope (used by HTML)
    window.sortProducts = sortProducts;
    window.filterProducts = filterProducts;
  });
  
  document.addEventListener("DOMContentLoaded", () => {
    renderWishlist();
    renderCart();
    updateWishlistCount();
    updateCartCount();
  });