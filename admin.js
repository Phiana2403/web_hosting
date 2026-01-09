const admin = JSON.parse(localStorage.getItem("loginUser"));
if (!admin || admin.role !== "admin") {
  window.location.href = "index.html";
}

const tbody = document.getElementById("data");
const data = JSON.parse(localStorage.getItem("presensi")) || [];

data.forEach(p => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${p.email}</td>
    <td>${p.tanggal}</td>
    <td>${p.status}</td>
  `;
  tbody.appendChild(tr);
});

function logout() {
  localStorage.removeItem("loginUser");
  window.location.href = "index.html";
}
