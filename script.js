// ================================================
// FRAME & STORY PRODUCTION - script.js
// FILE INI BERISI 3 FUNGSI JAVASCRIPT:
// 1. Navbar berubah warna saat scroll
// 2. Back to Top button (muncul/hilang)
// 3. Validasi Form Kontak
// ================================================

window.addEventListener("scroll", function () {
  const navbar = document.getElementById("mainNavbar");
  const backToTopBtn = document.getElementById("backToTop");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});
// FUNGSI #2: BACK TO TOP

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// FUNGSI #3: SMOOTH SCROLL

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// FUNGSI VALIDASI FORM
// Penjelasan:
// - Dipanggil saat tombol "Kirim Pesan" diklik
// - Cek apakah nama, email, pesan sudah diisi
// - Cek format email pakai regex
// - Kalau ada yang kosong → tampilkan pesan error
// - Kalau semua benar → alert sukses

function validasiForm() {
  const nama = document.getElementById("inputNama").value.trim();
  const email = document.getElementById("inputEmail").value.trim();
  const pesan = document.getElementById("inputPesan").value.trim();

  const errNama = document.getElementById("errNama");
  const errEmail = document.getElementById("errEmail");
  const errPesan = document.getElementById("errPesan");

  // Reset error dulu
  errNama.style.display = "none";
  errEmail.style.display = "none";
  errPesan.style.display = "none";

  let valid = true;

  // Cek nama
  if (nama === "") {
    errNama.textContent = "⚠ Nama tidak boleh kosong!";
    errNama.style.display = "block";
    valid = false;
  }

  // Cek email kosong
  if (email === "") {
    errEmail.textContent = "⚠ Email tidak boleh kosong!";
    errEmail.style.display = "block";
    valid = false;
  } else {
    // Cek format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errEmail.textContent = "⚠ Format email tidak valid!";
      errEmail.style.display = "block";
      valid = false;
    }
  }

  // Cek pesan
  if (pesan === "") {
    errPesan.textContent = "⚠ Pesan tidak boleh kosong!";
    errPesan.style.display = "block";
    valid = false;
  }

  // Kalau semua valid
  if (valid) {
    alert("✅ Terima kasih " + nama + "! Pesan kamu sudah terkirim!");
    document.getElementById("inputNama").value = "";
    document.getElementById("inputEmail").value = "";
    document.getElementById("inputPesan").value = "";
  }
}
