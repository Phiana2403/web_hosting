document.addEventListener("DOMContentLoaded", () => {

  // ===== PROTEKSI =====
  const loginUser = JSON.parse(localStorage.getItem("loginUser"));
  if (!loginUser) {
    window.location.href = "index.html";
    return;
  }

  let presensi = JSON.parse(localStorage.getItem("presensi")) || [];

  if (loginUser.role === "admin") {
    loadUsers();
    loadUserDropdown();
  }

  // ===== NAVIGATION =====
  window.showPage = function (id) {
    document.querySelectorAll(".container section")
      .forEach(sec => sec.classList.add("hidden"));

    const target = document.getElementById(id);
    if (target) target.classList.remove("hidden");

    // khusus rekap
    if (id === "rekap") {
      loadRekap();
    }
  };

  // ===== LOGOUT =====
  window.logout = function () {
    localStorage.removeItem("loginUser");
    window.location.href = "index.html";
  };

  // ===== PRESENSI PER USER =====
  function loadUserDropdown() {
    const select = document.getElementById("selectUser");
    if (!select) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    select.innerHTML = `<option value="">-- Pilih User --</option>`;

    users
      .filter(u => u.role === "user")
      .forEach(u => {
        select.innerHTML += `<option value="${u.email}">${u.email}</option>`;
      });
  }

  window.loadPresensiUser = function () {
    const email = document.getElementById("selectUser").value;
    const tbody = document.getElementById("presensiUserTable");
    if (!tbody) return;

    tbody.innerHTML = "";
    if (!email) return;

    const data = presensi.filter(p => p.email === email);

    if (data.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="3" style="text-align:center">Belum ada presensi</td>
        </tr>`;
      return;
    }

    data.forEach(p => {
      tbody.innerHTML += `
        <tr>
          <td>${p.tanggal}</td>
          <td>${p.masuk}</td>
          <td>${p.pulang}</td>
        </tr>
      `;
    });
  };

  // ===== KELOLA USER =====
  window.openForm = function () {
    document.getElementById("userForm").classList.remove("hidden");
  };

  window.closeForm = function () {
    document.getElementById("userForm").classList.add("hidden");
    document.getElementById("newEmail").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("newRole").value = "user";
  };

  function loadUsers() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const tbody = document.getElementById("userTable");
    if (!tbody) return;

    tbody.innerHTML = "";
    users.forEach((u, i) => {
      tbody.innerHTML += `
        <tr>
          <td>${u.email}</td>
          <td>${u.role}</td>
          <td>
            <button onclick="hapusUser(${i})">Hapus</button>
          </td>
        </tr>
      `;
    });
  }

  window.tambahUser = function () {
    const email = document.getElementById("newEmail").value;
    const password = document.getElementById("newPassword").value;
    const role = document.getElementById("newRole").value;

    if (!email || !password) {
      alert("Lengkapi data!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
      alert("User sudah ada!");
      return;
    }

    users.push({ email, password, role });
    localStorage.setItem("users", JSON.stringify(users));

    closeForm();
    loadUsers();
  };

  window.hapusUser = function (index) {
    if (!confirm("Yakin hapus user?")) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    loadUsers();
  };

  window.toggleNewPassword = function () {
    const input = document.getElementById("newPassword");
    const icon = document.getElementById("eyeIconNew");

    if (input.type === "password") {
      input.type = "text";
      icon.innerHTML = `<path d="M2 2l20 20" stroke="#2563eb" stroke-width="2"/>`;
    } else {
      input.type = "password";
      icon.innerHTML = `
        <path d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7z"/>
        <circle cx="12" cy="12" r="2.5"/>
      `;
    }
  };

});

// ===== REKAP ABSENSI =====
function loadRekap() {
  const tbody = document.getElementById("rekapTable");
  if (!tbody) return;

  const presensi = JSON.parse(localStorage.getItem("presensi")) || [];
  const users = JSON.parse(localStorage.getItem("users")) || [];

  tbody.innerHTML = "";

  users
    .filter(u => u.role === "user")
    .forEach(user => {
      const dataUser = presensi.filter(p => p.email === user.email);

      const total = dataUser.length;
      const sudahPulang = dataUser.filter(p => p.pulang !== "-").length;
      const belumPulang = dataUser.filter(p => p.pulang === "-").length;

      tbody.innerHTML += `
        <tr>
          <td>${user.email}</td>
          <td>${total}</td>
          <td>${sudahPulang}</td>
          <td>${belumPulang}</td>
        </tr>
      `;
    });
}
