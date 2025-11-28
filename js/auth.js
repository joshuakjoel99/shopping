// Default admin & sample data (only runs once)
if (!localStorage.getItem("users")) {
  const defaultUsers = [
    { id: 1, name: "Admin", email: "admin@gmail.com", password: "admin123" }
  ];
  localStorage.setItem("users", JSON.stringify(defaultUsers));
}

if (!localStorage.getItem("products")) {
  const sampleProducts = [
    { id: 1, name: "iPhone 15", price: 999, description: "Latest Apple smartphone", image: "iphone.jpg" },
    { id: 2, name: "MacBook Pro", price: 1999, description: "M3 Pro Chip", image: "macbook.jpg" },
    { id: 3, name: "AirPods Pro", price: 249, description: "Noise Cancellation", image: "airpods.jpg" }
  ];
  localStorage.setItem("products", JSON.stringify(sampleProducts));
}

// ==================== USER FUNCTIONS ====================
function registerUser(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password.length < 6) return showSnackbar("Password must be ≥ 6 characters", "error");
  if (password !== confirmPassword) return showSnackbar("Passwords do not match", "error");

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.find(u => u.email === email)) {
    return showSnackbar("Email already registered", "error");
  }

  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  showSnackbar("Registration successful! Redirecting...", "success");
  setTimeout(() => location.href = "index.html", 1500);
}

function loginUser(e) {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return showSnackbar("Invalid email or password", "error");
  }

  localStorage.setItem("loggedInUser", JSON.stringify(user));
  showSnackbar("Login successful!", "success");
  setTimeout(() => location.href = "home.html", 1000);
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("loggedInUser") || "null");
}

function logout() {
  localStorage.removeItem("loggedInUser");
  location.href = "index.html";
}

function isAdmin() {
  const user = getCurrentUser();
  return user && user.email === "admin@gmail.com";
}

// ==================== PROTECTED PAGES (FIXED - NO FLICKER) ====================
// Only check login on pages that are NOT login or register
const path = location.pathname.toLowerCase();
const isLoginPage = path.includes("index.html") || path.endsWith("/") || path === "" || path.includes("login");
const isRegisterPage = path.includes("register.html");

if (!isLoginPage && !isRegisterPage) {
  // These are protected pages: home, shop, cart, add-product, edit-product
  if (!getCurrentUser()) {
    location.href = "index.html";
  }
}
