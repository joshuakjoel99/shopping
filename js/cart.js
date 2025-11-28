function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(productId) {
  if (!getCurrentUser()) {
    showSnackbar("Please login first!", "error");
    setTimeout(() => location.href = "index.html", 1500);
    return;
  }

  const products = JSON.parse(localStorage.getItem("products") || "[]");
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
  showSnackbar(`${product.name} added to cart!`, "success");
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  displayCart();
  updateCartCount();
  showSnackbar("Item removed from cart");
}

function updateQuantity(productId, change) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    saveCart(cart);
    displayCart();
    updateCartCount();
  }
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const elements = document.querySelectorAll("#cartCount");
  elements.forEach(el => el.textContent = count);
}

function displayCart() {
  const cart = getCart();
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    container.innerHTML = `<div class="text-center py-5"><h4>Your cart is empty</h4><a href="shop.html" class="btn btn-primary mt-3">Shop Now</a></div>`;
    totalEl.textContent = "0.00";
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="card mb-3 shadow-sm">
      <div class="row g-0">
        <div class="col-md-2">
          <img src="assets/images/${item.image || 'placeholder.jpg'}" class="img-fluid rounded-start" style="height:150px; object-fit:cover;">
        </div>
        <div class="col-md-10">
          <div class="card-body d-flex justify-content-between align-items-center">
            <div>
              <h5>${item.name}</h5>
              <p class="text-muted">${item.description}</p>
              <strong>$${item.price}</strong>
            </div>
            <div class="d-flex align-items-center gap-3">
              <div class="btn-group">
                <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, -1)">–</button>
                <button class="btn btn-outline-secondary disabled">${item.quantity}</button>
                <button class="btn btn-outline-secondary" onclick="updateQuantity(${item.id}, 1)">+</button>
              </div>
              <button class="btn btn-danger" onclick="removeFromCart(${item.id})">
                <i class="material-icons">delete</i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  totalEl.textContent = total;
}

// Initialize cart count on all pages
document.addEventListener("DOMContentLoaded", updateCartCount);