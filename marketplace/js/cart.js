// Gestion du panier (ajout, modification, suppression)
function addToCart(product, quantity = 1) {
  const existing = state.cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ ...product, quantity });
  }
  saveCart();
}

function updateCartQuantity(productId, quantity) {
  const item = state.cart.find((i) => i.id === productId);
  if (item) {
    item.quantity = quantity;
    saveCart();
  }
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveCart();
}
