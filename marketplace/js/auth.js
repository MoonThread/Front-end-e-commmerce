// Authentification : connexion, inscription, déconnexion
async function login(email, password) {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem(CONFIG.TOKEN_KEY, data.token);
  saveUser(data.user);
  return data.user;
}

async function register(payload) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

function logout() {
  clearUser();
  window.location.href = "/pages/home.html";
}
