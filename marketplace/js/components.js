/**
 * components.js
 * Charge dynamiquement les composants HTML réutilisables (navbar, footer)
 * dans les pages qui possèdent les balises <div id="navbar"></div> et <div id="footer"></div>.
 *
 * Pourquoi faire ça en JS et pas copier/coller le HTML dans chaque page ?
 * -> Si on doit changer un lien dans la navbar, on le change une seule fois
 *    dans components/navbar.html, au lieu de le changer dans 15 fichiers HTML.
 */

async function loadComponent(elementId, filePath) {
  const container = document.getElementById(elementId);
  if (!container) return; // la page n'a pas cet élément, on ignore

  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`Impossible de charger ${filePath}`);
    const html = await response.text();
    container.innerHTML = html;
  } catch (error) {
    console.error("Erreur de chargement du composant :", error);
  }
}

function initLayoutComponents() {
  // Le chemin est relatif à la page HTML qui charge ce script.
  // On détecte si on est à la racine ou dans /pages/ pour ajuster le chemin.
  const isNested = window.location.pathname.includes('/pages/');
  const prefix = isNested
    ? (window.location.pathname.includes('/pages/seller/') || window.location.pathname.includes('/pages/admin/') ? '../../' : '../')
    : '';

  loadComponent('navbar', `${prefix}components/navbar.html`).then(() => {
    setupBurgerMenu();
  });
  loadComponent('footer', `${prefix}components/footer.html`);
}

function setupBurgerMenu() {
  const burger = document.getElementById('navbar-burger');
  const links = document.querySelector('.navbar__links');
  if (!burger || !links) return;

  burger.addEventListener('click', () => {
    links.classList.toggle('navbar__links--open');
    burger.classList.toggle('navbar__burger--open');
  });
}

document.addEventListener('DOMContentLoaded', initLayoutComponents);
