/*
 * Menu navigasi bersama untuk semua halaman.
 * Cukup ubah daftar MENU di bawah ini, semua halaman ikut berubah.
 * Setiap halaman memuatnya dengan: <script src="menu.js"></script> (tepat setelah <body>).
 */
(function () {
  "use strict";

  // nama = tulisan di menu, href = nama file halaman, alias = nama lain yang berarti halaman ini
  var MENU = [
    { nama: "Input Data", href: "form-dealing.html", alias: ["", "index.html"] },
    { nama: "Pengajuan", href: "pengajuan.html" },
    { nama: "Proses Transaksi", href: "proses.html" },
    { nama: "Rekonsiliasi", href: "rekonsiliasi.html" }
  ];
  var MEREK = "DNK GROUP";

  var css =
    ".menu-utama{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;background:#1c1c1c;" +
    "padding:8px 14px;font-family:Arial,Helvetica,sans-serif;position:sticky;top:0;z-index:40}" +
    ".menu-utama .merek{color:#ffd700;font-weight:700;letter-spacing:.06em;font-size:13px;margin-right:12px}" +
    ".menu-utama a{color:#fff;text-decoration:none;font-size:13.5px;font-weight:600;padding:7px 12px;border-radius:3px}" +
    ".menu-utama a:hover{background:#3a3a3a}" +
    ".menu-utama a[aria-current=\"page\"]{background:#ffff00;color:#111}" +
    ".menu-utama a:focus-visible{outline:3px solid #fff;outline-offset:1px}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var file = "";
  try { file = decodeURIComponent(location.pathname.split("/").pop() || "").toLowerCase(); } catch (e) { file = ""; }

  var nav = document.createElement("nav");
  nav.className = "menu-utama";
  nav.setAttribute("aria-label", "Menu utama");

  var merek = document.createElement("span");
  merek.className = "merek";
  merek.textContent = MEREK;
  nav.appendChild(merek);

  MENU.forEach(function (m) {
    var a = document.createElement("a");
    a.href = m.href;
    a.textContent = m.nama;
    var cocok = m.href.toLowerCase() === file || (m.alias || []).indexOf(file) > -1;
    if (cocok) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });

  document.body.insertBefore(nav, document.body.firstChild);

  // Simpan tinggi menu agar layar kode akses (gerbang) di halaman lain tidak menutupi menu
  function ukurMenu() {
    document.documentElement.style.setProperty("--tinggi-menu", nav.offsetHeight + "px");
  }
  ukurMenu();
  window.addEventListener("resize", ukurMenu);
})();
