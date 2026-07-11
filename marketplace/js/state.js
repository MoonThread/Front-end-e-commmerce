// Gestion simple de l'état de l'application (panier, utilisateur)
const state = {
  user: JSON.parse(localStorage.getItem(CONFIG.USER_KEY)) || null,
  cart: JSON.parse(localStorage.getItem(CONFIG.CART_KEY)) || [],
};

function saveCart() {
  localStorage.setItem(CONFIG.CART_KEY, JSON.stringify(state.cart));
}

function saveUser(user) {
  state.user = user;
  localStorage.setItem(CONFIG.USER_KEY, JSON.stringify(user));
}

function clearUser() {
  state.user = null;
  localStorage.removeItem(CONFIG.USER_KEY);
  localStorage.removeItem(CONFIG.TOKEN_KEY);
}
