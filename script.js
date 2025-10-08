// Simulasi login sederhana
function login(username, password) {
  if (username === "admin" && password === "demo123") {
    localStorage.setItem("bmnauth", "1");
    window.location.href = "index.html";
  } else {
    alert("Username atau password salah!");
  }
}

function logout() {
  localStorage.removeItem("bmnauth");
  window.location.href = "login.html";
}

function checkAuth() {
  if (!localStorage.getItem("bmnauth")) {
    window.location.href = "login.html";
  }
}
