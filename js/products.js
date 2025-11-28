function displayProducts() {
  const products = JSON.parse(localStorage.getItem("products") || "[]");
  const container = document.getElementById("productList");
  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="col-md-4 mb-4">
      <div class="card h-100 shadow-sm">
        <img src="assets/images/${p.image || 'placeholder.jpg'}" class="card-img-top" style="height:200px; object-fit:cover;">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text text-muted flex-grow-1">${p.description}</p>
          <h4 class="text-primary">$${p.price}</h4>
          <div class="mt-3">
            <button class="btn btn-primary w-100 mb-2" onclick="addToCart(${p.id})">
              <i class="material-icons">add_shopping_cart</i> Add to Cart
            </button>
            ${isAdmin() ? `
            <div class="btn-group w-100">
              <a href="edit-product.html?id=${p.id}" class="btn btn-warning">
                <i class="material-icons">edit</i>
              </a>
              <button class="btn btn-danger" onclick="deleteProduct(${p.id}, event)">
                <i class="material-icons">delete</i>
              </button>
            </div>` : ''}
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function deleteProduct(id, e) {
  e.preventDefault();
  if (!confirm("Delete this product?")) return;
  let products = JSON.parse(localStorage.getItem("products"));
  products = products.filter(p => p.id !== id);
  localStorage.setItem("products", JSON.stringify(products));
  showSnackbar("Product deleted");
  displayProducts();
}