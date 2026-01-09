// ===== AKUN DEFAULT (AUTO RESET AMAN) =====
// ===== AKUN DEFAULT (PAKSA RESET - AGAR LOGIN BISA) =====
const users = [
  { email: "user@email.com", password: "user123", role: "user" },
  { email: "admin@email.com", password: "admin345", role: "admin" }
];

try {
  const storedUsers = JSON.parse(localStorage.getItem("users"));

  // kalau tidak ada / bukan array / kosong → reset
  if (!Array.isArray(storedUsers) || storedUsers.length === 0) {
    localStorage.setItem("users", JSON.stringify(defaultUsers));
  }
} catch (e) {
  // paksa simpan ulang setiap reload
    localStorage.setItem("users", JSON.stringify(users));
}

// ===== LOADING HANDLER =====
window.addEventListener("load", () => {
  const loading = document.getElementById("loading");
  const loginPage = document.getElementById("login");

  // pastikan login benar-benar tersembunyi
  loginPage.classList.add("hidden");

  setTimeout(() => {
    loading.style.display = "none";
    loginPage.classList.remove("hidden");
  }, 2500);
});

// ===== LOGIN =====
function login() {
  const role = document.getElementById("role").value;
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Email dan password wajib diisi!");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u =>
    u.email === email &&
    u.password === password &&
    u.role === role
  );

  if (!user) {
    alert("Email, password, atau role salah!");
    return;
  }

  localStorage.setItem("loginUser", JSON.stringify(user));

  window.location.href = role === "admin"
    ? "admin.html"
    : "user.html";
}

// ===== TOGGLE PASSWORD =====
function togglePassword() {
  const password = document.getElementById("password");
  const icon = document.getElementById("eyeIcon");

  if (password.type === "password") {
    password.type = "text";
    icon.innerHTML = `
      <path d="M2 2l20 20" stroke="#2563eb" stroke-width="2"/>
      <path d="M6.5 6.5C3.5 9 2 12 2 12s3 7 10 7c2 0 3.7-.5 5.1-1.4"
        stroke="#2563eb" stroke-width="2" fill="none"/>
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"
        stroke="#2563eb" stroke-width="2" fill="none"/>
    `;
  } else {
    password.type = "password";
    icon.innerHTML = `
      <path d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7z"/>
      <circle cx="12" cy="12" r="2.5"/>
    `;
  }
}
