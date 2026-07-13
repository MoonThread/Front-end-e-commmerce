// Protection des pages selon l'authentification / le rôle
function requireAuth() {
  if (!state.user) {
    window.location.href = "/pages/login.html";
  }
}

function requireRole(role) {
  requireAuth();
  if (state.user && state.user.role !== role) {
    window.location.href = "/pages/home.html";
  }
}
