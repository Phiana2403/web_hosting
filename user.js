document.addEventListener("DOMContentLoaded", () => {

  // ===== PROTEKSI =====
  const loginUser = JSON.parse(localStorage.getItem("loginUser"));
  if (!loginUser || loginUser.role !== "user") {
    window.location.href = "index.html";
    return;
  }

  document.getElementById("userEmail").innerText = loginUser.email;
  document.getElementById("welcome").innerText =
    `Selamat datang, ${loginUser.email}`;

  let presensi = JSON.parse(localStorage.getItem("presensi")) || [];

  renderRiwayat();
  cekStatusHariIni();

  // ===== PRESENSI MASUK =====
  window.presensiMasuk = function () {
    const today = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString();

    const sudahMasuk = presensi.find(
      p => p.email === loginUser.email && p.tanggal === today
    );

    if (sudahMasuk) {
      alert("Kamu sudah presensi masuk hari ini!");
      return;
    }

    presensi.push({
      email: loginUser.email,
      tanggal: today,
      masuk: time,
      pulang: "-"
    });

    localStorage.setItem("presensi", JSON.stringify(presensi));
    renderRiwayat();
    cekStatusHariIni();
  };

  // ===== PRESENSI PULANG =====
  window.presensiPulang = function () {
    const today = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString();

    const data = presensi.find(
      p => p.email === loginUser.email &&
           p.tanggal === today &&
           p.pulang === "-"
    );

    if (!data) {
      alert("Belum presensi masuk atau sudah pulang!");
      return;
    }

    data.pulang = time;
    localStorage.setItem("presensi", JSON.stringify(presensi));
    renderRiwayat();
    cekStatusHariIni();
  };

  // ===== RENDER RIWAYAT =====
  function renderRiwayat() {
    const tbody = document.getElementById("riwayat");
    tbody.innerHTML = "";

    presensi
      .filter(p => p.email === loginUser.email)
      .forEach(p => {
        tbody.innerHTML += `
          <tr>
            <td>${p.tanggal}</td>
            <td>${p.masuk}</td>
            <td>${p.pulang}</td>
          </tr>
        `;
      });
  }

  // ===== STATUS HARI INI =====
  function cekStatusHariIni() {
    const today = new Date().toLocaleDateString();
    const data = presensi.find(
      p => p.email === loginUser.email && p.tanggal === today
    );

    const status = document.getElementById("statusHariIni");

    if (!data) {
      status.innerText = "Status hari ini: Belum presensi";
    } else if (data.pulang === "-") {
      status.innerText = "Status hari ini: Sudah masuk, belum pulang";
    } else {
      status.innerText = "Status hari ini: Presensi lengkap";
    }
  }

  // ===== LOGOUT =====
  window.logout = function () {
    localStorage.removeItem("loginUser");
    window.location.href = "index.html";
  };

});
