/**
 * product.js
 * Gère l'affichage des produits : liste, carte produit, filtres, pagination.
 *
 * Pour l'instant, les produits viennent d'un tableau JS local (MOCK_PRODUCTS).
 * Plus tard, on remplacera juste getProducts() par un vrai appel à api.js (fetch),
 * SANS toucher au reste du code — c'est tout l'intérêt de bien séparer les responsabilités.
 */

/* ==========================================================================
   1. DONNÉES (simulent une réponse d'API pour l'instant)
   ========================================================================== */

const MOCK_PRODUCTS = [
  { id: 1,  title: "Sac en cuir artisanal",         seller: "Atelier Nora",   price: 249, category: "mode",        badge: "-20%",    color: "#1F6F5C" },
  { id: 2,  title: "Lampe céramique faite main",     seller: "Terre & Lumière", price: 180, category: "maison",      badge: null,      color: "#E2A73E" },
  { id: 3,  title: "Montre vintage reconditionnée",  seller: "Rétro Time",     price: 590, category: "electronique",badge: "Nouveau", color: "#4A5750" },
  { id: 4,  title: "Plaid tissé main",               seller: "Laine & Co",     price: 120, category: "maison",      badge: null,      color: "#16513F" },
  { id: 5,  title: "Baskets en cuir recyclé",        seller: "GreenStep",      price: 340, category: "mode",        badge: "-10%",    color: "#2E9678" },
  { id: 6,  title: "Casque audio reconditionné",     seller: "SoundHub",       price: 420, category: "electronique",badge: null,      color: "#7C8A82" },
  { id: 7,  title: "Savon artisanal à l'argan",      seller: "Douar Nature",   price: 45,  category: "beaute",      badge: "Nouveau", color: "#C68A28" },
  { id: 8,  title: "Ballon de basket officiel",      seller: "SportZone",      price: 210, category: "sport",       badge: null,      color: "#1F6F5C" },
  { id: 9,  title: "Vase en terre cuite peint",      seller: "Argile Studio",  price: 95,  category: "artisanat",   badge: null,      color: "#E2A73E" },
  { id: 10, title: "Veste en jean upcyclée",         seller: "ReWear",         price: 275, category: "mode",        badge: "-15%",    color: "#4A5750" },
  { id: 11, title: "Enceinte bluetooth portable",    seller: "SoundHub",       price: 150, category: "electronique",badge: null,      color: "#16513F" },
  { id: 12, title: "Tapis de yoga en liège",         seller: "SportZone",      price: 130, category: "sport",       badge: "Nouveau", color: "#2E9678" },
  { id: 13, title: "Crème hydratante bio",           seller: "Douar Nature",   price: 60,  category: "beaute",      badge: null,      color: "#7C8A82" },
  { id: 14, title: "Panier tressé fait main",        seller: "Argile Studio",  price: 85,  category: "artisanat",   badge: null,      color: "#C68A28" },
  { id: 15, title: "Étagère murale en bois",         seller: "Terre & Lumière",price: 190, category: "maison",      badge: "-20%",    color: "#1F6F5C" },
  { id: 16, title: "Robe brodée traditionnelle",     seller: "Atelier Nora",   price: 380, category: "mode",        badge: null,      color: "#E2A73E" },
];

const PRODUCTS_PER_PAGE = 8;

/* ==========================================================================
   2. ÉTAT (ce qui peut changer pendant que l'utilisateur navigue)
   ========================================================================== */

const productState = {
  allProducts: MOCK_PRODUCTS,   // liste complète, jamais modifiée
  filteredProducts: MOCK_PRODUCTS, // liste après filtre — c'est CELLE-CI qu'on affiche
  currentCategory: "all",
  searchTerm: "",
  currentPage: 1,
};

/* ==========================================================================
   3. CRÉATION D'UNE CARTE PRODUIT (le "gabarit" réutilisable)
   ========================================================================== */

function createProductCard(product) {
  // On construit le HTML de la carte à partir des données du produit.
  // Le badge (-20%, Nouveau...) est optionnel, donc on le construit seulement s'il existe.
  const badgeHtml = product.badge
    ? `<span class="product-card__badge">${product.badge}</span>`
    : "";

  return `
    <article class="product-card">
      <div class="product-card__image" style="background:linear-gradient(135deg, ${product.color}, ${product.color}aa);"></div>
      ${badgeHtml}
      <div class="product-card__body">
        <h3 class="product-card__title">${product.title}</h3>
        <p class="product-card__seller">${product.seller}</p>
        <div class="product-card__footer">
          <span class="product-card__price">${product.price} DH</span>
          <button class="btn btn--icon" aria-label="Ajouter au panier" data-product-id="${product.id}">+</button>
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   4. FILTRAGE
   ========================================================================== */

function applyFilters() {
  let result = productState.allProducts;

  // Filtre par catégorie (si "all", on ne filtre pas)
  if (productState.currentCategory !== "all") {
    result = result.filter(p => p.category === productState.currentCategory);
  }

  // Filtre par recherche texte (sur le titre, insensible à la casse)
  if (productState.searchTerm.trim() !== "") {
    const term = productState.searchTerm.trim().toLowerCase();
    result = result.filter(p => p.title.toLowerCase().includes(term));
  }

  productState.filteredProducts = result;
  productState.currentPage = 1; // on revient toujours à la page 1 après un nouveau filtre
}

/* ==========================================================================
   5. PAGINATION
   ========================================================================== */

function getTotalPages() {
  return Math.max(1, Math.ceil(productState.filteredProducts.length / PRODUCTS_PER_PAGE));
}

function getProductsForCurrentPage() {
  const start = (productState.currentPage - 1) * PRODUCTS_PER_PAGE;
  const end = start + PRODUCTS_PER_PAGE;
  return productState.filteredProducts.slice(start, end);
}

function renderPagination() {
  const container = document.getElementById("pagination");
  if (!container) return;

  const totalPages = getTotalPages();
  let html = "";

  html += `<button class="page-btn" data-page="prev" ${productState.currentPage === 1 ? "disabled" : ""}>&larr; Précédent</button>`;

  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn ${i === productState.currentPage ? "page-btn--active" : ""}" data-page="${i}">${i}</button>`;
  }

  html += `<button class="page-btn" data-page="next" ${productState.currentPage === totalPages ? "disabled" : ""}>Suivant &rarr;</button>`;

  container.innerHTML = html;
}

/* ==========================================================================
   6. RENDU GLOBAL (assemble tout et injecte dans le DOM)
   ========================================================================== */

function renderProducts() {
  const grid = document.getElementById("products-grid");
  const emptyState = document.getElementById("products-empty");
  const countLabel = document.getElementById("results-count");
  if (!grid) return;

  const pageProducts = getProductsForCurrentPage();

  // État vide : aucun produit ne correspond aux filtres
  if (pageProducts.length === 0) {
    grid.innerHTML = "";
    if (emptyState) emptyState.hidden = false;
  } else {
    if (emptyState) emptyState.hidden = true;
    grid.innerHTML = pageProducts.map(createProductCard).join("");
  }

  if (countLabel) {
    countLabel.textContent = `${productState.filteredProducts.length} produit(s) trouvé(s)`;
  }

  renderPagination();
}

/* ==========================================================================
   7. ÉVÉNEMENTS (écouter les clics de l'utilisateur)
   ========================================================================== */

function setupFilterButtons() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Retire la classe active de tous les boutons, l'ajoute seulement au bouton cliqué
      buttons.forEach(b => b.classList.remove("filter-btn--active"));
      btn.classList.add("filter-btn--active");

      productState.currentCategory = btn.dataset.category;
      applyFilters();
      renderProducts();
    });
  });
}

function setupSearchInput() {
  const input = document.getElementById("product-search");
  if (!input) return;

  input.addEventListener("input", (e) => {
    productState.searchTerm = e.target.value;
    applyFilters();
    renderProducts();
  });
}

function setupPaginationClicks() {
  const container = document.getElementById("pagination");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".page-btn");
    if (!btn || btn.disabled) return;

    const page = btn.dataset.page;
    const totalPages = getTotalPages();

    if (page === "prev") {
      productState.currentPage = Math.max(1, productState.currentPage - 1);
    } else if (page === "next") {
      productState.currentPage = Math.min(totalPages, productState.currentPage + 1);
    } else {
      productState.currentPage = parseInt(page, 10);
    }

    renderProducts();
    // Remonte en haut de la grille pour que l'utilisateur voie les nouveaux produits
    document.getElementById("products-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ==========================================================================
   8. INITIALISATION
   ========================================================================== */

function initProductsPage() {
  const grid = document.getElementById("products-grid");
  if (!grid) return; // on n'est pas sur products.html, on ne fait rien

  setupFilterButtons();
  setupSearchInput();
  setupPaginationClicks();
  renderProducts();
}

document.addEventListener("DOMContentLoaded", initProductsPage);
