// Gestion des produits : liste, détails, recherche
async function getProducts(params = "") {
  return apiRequest(`/products${params}`);
}

async function getProductById(id) {
  return apiRequest(`/products/${id}`);
}

async function searchProducts(query) {
  return apiRequest(`/products/search?q=${encodeURIComponent(query)}`);
}
