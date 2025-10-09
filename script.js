// Simulasi login sederhana
const SUPABASE_URL = "https://dmptlfjryxiziedafrdh.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcHRsZmpyeXhpemllZGFmcmRoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5NTI3NTMsImV4cCI6MjA3NTUyODc1M30.x59SgSCznPzZO6szIrTsmuh8NX0jeHjm9PyDKDOUdes";
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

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

