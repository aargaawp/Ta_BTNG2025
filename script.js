// Ambil elemen tombol menu dan menu navigasi mobile
const btn = document.getElementById("menu-btn");
const menu = document.getElementById("mobile-menu");

// Toggle tampil/sembunyi menu saat tombol diklik
btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// Tutup menu otomatis saat salah satu tautan diklik (biar rapi di HP)
document.querySelectorAll('#mobile-menu a').forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.add("hidden");
  });
});

// Smooth scroll ke setiap section saat klik menu (desktop & mobile)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});
