// Fonctions utilitaires génériques
function formatPrice(amount, currency = "MAD") {
  return `${Number(amount).toFixed(2)} ${currency}`;
}

function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

function qsa(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}

function showLoader(container) {
  container.innerHTML = `<div class="loader"><span class="spinner"></span> Chargement...</div>`;
}

function showError(container, message) {
  container.innerHTML = `<div class="error-message">${message}</div>`;
}
