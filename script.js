/* ================================================
   WanderNusa Travel Agency – script.js
   Berisi:
   1. Navigasi (hamburger menu + smooth scroll + active link)
   2. Render daftar paket dari array of object (DOM)
   3. Tambah & hapus paket (tanpa reload)
   4. Validasi form booking
   ================================================ */

"use strict";

/* ============================================================
   1. DATA PAKET WISATA – Array of Object (minimal 4 item)
   ============================================================ */
let dataPaket = [
  {
    id: 1,
    nama: "Bali Ultimate Experience",
    lokasi: "Bali",
    harga: "3.500.000",
    durasi: "4D3N",
    ikon: "🏝️"
  },
  {
    id: 2,
    nama: "Bromo Tengger Semeru",
    lokasi: "Jawa Timur",
    harga: "2.800.000",
    durasi: "3D2N",
    ikon: "🌋"
  },
  {
    id: 3,
    nama: "Raja Ampat Diving",
    lokasi: "Papua Barat",
    harga: "5.200.000",
    durasi: "5D4N",
    ikon: "🤿"
  },
  {
    id: 4,
    nama: "Lombok & Gili Islands",
    lokasi: "Nusa Tenggara Barat",
    harga: "3.100.000",
    durasi: "4D3N",
    ikon: "🌊"
  },
  {
    id: 5,
    nama: "Labuan Bajo & Komodo",
    lokasi: "Nusa Tenggara Timur",
    harga: "4.500.000",
    durasi: "5D4N",
    ikon: "🦎"
  }
];

// Counter ID agar unik saat tambah baru
let nextId = dataPaket.length + 1;

/* ============================================================
   2. RENDER DAFTAR PAKET KE DOM
   ============================================================ */

/**
 * Merender ulang seluruh daftar paket ke elemen #paketList.
 * Dipanggil saat halaman load, tambah item, dan hapus item.
 */
function renderPaket() {
  const container = document.getElementById("paketList");
  if (!container) return;

  // Kosongkan kontainer terlebih dahulu
  container.innerHTML = "";

  if (dataPaket.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:3rem; color:var(--clr-ink-lt);">
        <div style="font-size:3rem; margin-bottom:1rem;">📭</div>
        <p>Belum ada paket. Tambahkan paket baru di atas!</p>
      </div>`;
    return;
  }

  // Buat elemen untuk setiap paket
  dataPaket.forEach((paket, index) => {
    const item = document.createElement("div");
    item.className = "paket-item";
    item.setAttribute("data-id", paket.id); // Simpan ID sebagai atribut

    item.innerHTML = `
      <div class="paket-num">${index + 1}</div>
      <div class="paket-info">
        <div class="paket-nama">${paket.ikon} ${paket.nama}</div>
        <div class="paket-meta">
          <span>📍 ${paket.lokasi}</span>
          <span>💰 Rp ${paket.harga}/pax</span>
          <span>🗓️ ${paket.durasi}</span>
        </div>
      </div>
      <button
        class="btn btn-danger"
        onclick="hapusPaket(${paket.id})"
        title="Hapus paket ini"
      >
        🗑️ Hapus
      </button>`;

    container.appendChild(item);
  });
}

/* ============================================================
   3. TAMBAH PAKET BARU
   ============================================================ */

/**
 * Mengambil nilai dari form tambah paket,
 * memvalidasi, lalu menambahkan ke array dataPaket dan render ulang.
 */
function tambahPaket() {
  const nama   = document.getElementById("newNama").value.trim();
  const lokasi = document.getElementById("newLokasi").value.trim();
  const harga  = document.getElementById("newHarga").value.trim();
  const durasi = document.getElementById("newDurasi").value.trim();
  const errEl  = document.getElementById("addError");

  // Validasi: semua field wajib diisi
  if (!nama || !lokasi || !harga || !durasi) {
    errEl.textContent = "⚠️ Semua kolom wajib diisi sebelum menambahkan paket.";
    return;
  }

  errEl.textContent = ""; // Hapus pesan error jika ada

  // Buat objek paket baru
  const paketBaru = {
    id: nextId++,
    nama,
    lokasi,
    harga,
    durasi,
    ikon: "✈️" // Ikon default untuk paket baru
  };

  // Tambahkan ke awal array agar tampil di atas
  dataPaket.unshift(paketBaru);

  // Render ulang daftar
  renderPaket();

  // Bersihkan input form
  document.getElementById("newNama").value   = "";
  document.getElementById("newLokasi").value = "";
  document.getElementById("newHarga").value  = "";
  document.getElementById("newDurasi").value = "";

  // Feedback kecil
  errEl.style.color = "var(--clr-success)";
  errEl.textContent = `✅ Paket "${nama}" berhasil ditambahkan!`;
  setTimeout(() => {
    errEl.textContent = "";
    errEl.style.color = "";
  }, 3000);
}

/* ============================================================
   4. HAPUS PAKET
   ============================================================ */

/**
 * Menghapus paket berdasarkan ID dari array dataPaket
 * lalu render ulang – TANPA reload halaman.
 * @param {number} id – ID paket yang akan dihapus
 */
function hapusPaket(id) {
  const idx = dataPaket.findIndex(p => p.id === id);
  if (idx === -1) return;

  const namaPaket = dataPaket[idx].nama;

  // Konfirmasi sebelum hapus
  if (!confirm(`Yakin ingin menghapus paket "${namaPaket}"?`)) return;

  // Hapus dari array
  dataPaket.splice(idx, 1);

  // Render ulang
  renderPaket();
}

/* ============================================================
   5. VALIDASI FORM BOOKING
   ============================================================ */

/**
 * Menampilkan pesan error di bawah field tertentu.
 * @param {string} fieldId  – ID elemen input
 * @param {string} errorId  – ID elemen error message
 * @param {string} pesan    – Teks pesan error (kosong = hapus error)
 * @returns {boolean} false jika ada error, true jika valid
 */
function setError(fieldId, errorId, pesan) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);

  if (pesan) {
    if (field)  field.classList.add("invalid");
    if (error)  error.textContent = pesan;
    return false;
  } else {
    if (field)  field.classList.remove("invalid");
    if (error)  error.textContent = "";
    return true;
  }
}

/**
 * Validasi format email menggunakan regex sederhana.
 * @param {string} email
 * @returns {boolean}
 */
function isEmailValid(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Fungsi validasi utama – dipanggil saat form disubmit.
 * Memeriksa semua field dan menampilkan pesan error per field.
 * @returns {boolean} true jika semua valid
 */
function validateForm() {
  let isValid = true;

  // Nama Lengkap – wajib diisi
  const nama = document.getElementById("nama").value.trim();
  if (!nama) {
    isValid = setError("nama", "namaError", "Nama lengkap wajib diisi.") && isValid;
  } else if (nama.length < 3) {
    isValid = setError("nama", "namaError", "Nama minimal 3 karakter.") && isValid;
  } else {
    setError("nama", "namaError", "");
  }

  // Email – wajib & format valid
  const email = document.getElementById("email").value.trim();
  if (!email) {
    isValid = setError("email", "emailError", "Email wajib diisi.") && isValid;
  } else if (!isEmailValid(email)) {
    isValid = setError("email", "emailError", "Format email tidak valid. Contoh: nama@domain.com") && isValid;
  } else {
    setError("email", "emailError", "");
  }

  // Telepon – wajib & harus angka positif
  const teleponVal = document.getElementById("telepon").value;
  const telepon = parseInt(teleponVal, 10);
  if (!teleponVal) {
    isValid = setError("telepon", "teleponError", "Nomor telepon wajib diisi.") && isValid;
  } else if (isNaN(telepon) || telepon <= 0) {
    isValid = setError("telepon", "teleponError", "Nomor telepon harus berupa angka positif.") && isValid;
  } else if (teleponVal.length < 9) {
    isValid = setError("telepon", "teleponError", "Nomor telepon terlalu pendek (minimal 9 digit).") && isValid;
  } else {
    setError("telepon", "teleponError", "");
  }

  // Jumlah Peserta – wajib & harus positif
  const pesertaVal = document.getElementById("peserta").value;
  const peserta = parseInt(pesertaVal, 10);
  if (!pesertaVal) {
    isValid = setError("peserta", "pesertaError", "Jumlah peserta wajib diisi.") && isValid;
  } else if (isNaN(peserta) || peserta <= 0) {
    isValid = setError("peserta", "pesertaError", "Jumlah peserta harus angka positif.") && isValid;
  } else if (peserta > 50) {
    isValid = setError("peserta", "pesertaError", "Maksimal 50 peserta per pemesanan.") && isValid;
  } else {
    setError("peserta", "pesertaError", "");
  }

  // Pilih Paket – wajib dipilih
  const paket = document.getElementById("paket").value;
  if (!paket) {
    isValid = setError("paket", "paketError", "Silakan pilih paket wisata.") && isValid;
  } else {
    setError("paket", "paketError", "");
  }

  // Tanggal – wajib diisi & tidak boleh di masa lalu
  const tanggal = document.getElementById("tanggal").value;
  if (!tanggal) {
    isValid = setError("tanggal", "tanggalError", "Tanggal keberangkatan wajib diisi.") && isValid;
  } else {
    const tgl = new Date(tanggal);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (tgl < today) {
      isValid = setError("tanggal", "tanggalError", "Tanggal tidak boleh di masa lalu.") && isValid;
    } else {
      setError("tanggal", "tanggalError", "");
    }
  }

  // Tipe Kamar – salah satu radio harus dipilih
  const kamarChecked = document.querySelector('input[name="kamar"]:checked');
  const kamarError = document.getElementById("kamarError");
  if (!kamarChecked) {
    if (kamarError) kamarError.textContent = "Pilih salah satu tipe kamar.";
    isValid = false;
  } else {
    if (kamarError) kamarError.textContent = "";
  }

  return isValid;
}

/* ============================================================
   6. EVENT LISTENER FORM BOOKING
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("bookingForm");
  const successMsg = document.getElementById("successMsg");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // Cegah reload

      if (validateForm()) {
        // Tampilkan pesan sukses
        successMsg.style.display = "block";

        // Scroll ke pesan sukses
        successMsg.scrollIntoView({ behavior: "smooth", block: "nearest" });

        // Reset form setelah 2 detik
        setTimeout(() => {
          form.reset();
          successMsg.style.display = "none";
        }, 4000);
      }
    });

    // Live validation: hapus error saat user mulai mengetik
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input", function () {
        this.classList.remove("invalid");
        const errorId = this.id + "Error";
        const errEl = document.getElementById(errorId);
        if (errEl) errEl.textContent = "";
      });
    });
  }

  /* ============================================================
     7. HAMBURGER MENU (Mobile Nav)
     ============================================================ */
  const hamburger = document.getElementById("hamburger");
  const mainNav   = document.getElementById("mainNav");

  if (hamburger && mainNav) {
    hamburger.addEventListener("click", function () {
      mainNav.classList.toggle("open");
      // Animasi hamburger → X
      this.classList.toggle("active");
    });

    // Tutup menu saat klik link nav
    mainNav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        hamburger.classList.remove("active");
      });
    });

    // Tutup menu saat klik di luar
    document.addEventListener("click", function (e) {
      if (!hamburger.contains(e.target) && !mainNav.contains(e.target)) {
        mainNav.classList.remove("open");
        hamburger.classList.remove("active");
      }
    });
  }

  /* ============================================================
     8. ACTIVE NAV LINK – Highlight berdasarkan section yang terlihat
     ============================================================ */
  const sections = document.querySelectorAll("section[id], footer[id]");
  const navLinks  = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + entry.target.id) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(function (s) { observer.observe(s); });

  /* ============================================================
     9. INISIALISASI: Render daftar paket saat halaman siap
     ============================================================ */
  renderPaket();

  // Set tanggal minimum form ke hari ini
  const tanggalInput = document.getElementById("tanggal");
  if (tanggalInput) {
    const today = new Date().toISOString().split("T")[0];
    tanggalInput.setAttribute("min", today);
  }

  /* ============================================================
     10. ANIMASI MASUK ELEMEN (Intersection Observer)
     ============================================================ */
  const fadeEls = document.querySelectorAll(".card, .paket-item, .booking-form");

  const fadeObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  fadeEls.forEach(function (el) {
    el.style.opacity    = "0";
    el.style.transform  = "translateY(20px)";
    el.style.transition = "opacity .5s ease, transform .5s ease";
    fadeObserver.observe(el);
  });

});
/* ── Akhir script.js ── */