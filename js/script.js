/* =========================================================
   ARENA SPORTA - BOOKING LAPANGAN OLAHRAGA
   Pengembang : Syahrul Fahmi Wijaya (NIM: 241091700031)
   Absensi    : 31 (Tema: Website Booking Lapangan Olahraga)
   ========================================================= */

// 1. VARIABEL GLOBAL & ARRAY DATA
const STORAGE_KEY = "arena_sporta_bookings";
let dataLapangan = []; // Menampung data hasil AJAX dari data/lapangan.json
let daftarBooking = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// 2. FUNGSI UTILITAS (OPERATOR & PERCABANGAN)
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function hitungTotalBiaya(hargaPerJam, durasi) {
  let subtotal = hargaPerJam * durasi;
  let diskon = 0;

  // Percabangan: Diskon 10% jika sewa 3 jam atau lebih
  if (durasi >= 3) {
    diskon = subtotal * 0.1;
  }

  return {
    subtotal: subtotal,
    diskon: diskon,
    total: subtotal - diskon
  };
}

function simpanKeLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarBooking));
}

// 3. PENGAMBILAN DATA MENGGUNAKAN AJAX (jQuery $.ajax)
function muatDataLapanganAJAX() {
  const $status = $("#ajax-status");
  $status
    .removeClass("status-success status-error")
    .addClass("status-loading")
    .text("Memuat data lapangan dari server (data/lapangan.json)...")
    .fadeIn(200);

  $.ajax({
    url: "data/lapangan.json",
    method: "GET",
    dataType: "json",
    success: function (response) {
      dataLapangan = response;
      renderKartuLapangan(dataLapangan);
      isiDropdownLapangan(dataLapangan);

      $status
        .removeClass("status-loading status-error")
        .addClass("status-success")
        .text("Berhasil memuat " + dataLapangan.length + " lapangan olahraga secara dinamis tanpa reload halaman.");
    },
    error: function (xhr, status, error) {
      $status
        .removeClass("status-loading status-success")
        .addClass("status-error")
        .html(
          "Gagal memuat <code>data/lapangan.json</code> (" +
            error +
            "). Pastikan website dibuka melalui Live Server atau GitHub Pages."
        );
    }
  });
}

// 4. RENDER KARTU LAPANGAN (jQuery .html() & .append() + HTML Semantik <article>)
function renderKartuLapangan(listLapangan) {
  const $grid = $("#grid-lapangan");
  $grid.html(""); // Kosongkan kontainer

  if (listLapangan.length === 0) {
    $grid.html("<p>Tidak ada lapangan yang sesuai dengan filter.</p>");
    return;
  }

  // Perulangan for...of untuk menampilkan setiap lapangan
  for (let lap of listLapangan) {
    let daftarFasilitasHTML = "";
    for (let i = 0; i < lap.fasilitas.length; i++) {
      daftarFasilitasHTML += "<li>" + lap.fasilitas[i] + "</li>";
    }

    let jadwalHTML = "";
    for (let jam of lap.jadwalTersedia) {
      jadwalHTML += '<span class="jadwal-tag">' + jam + "</span>";
    }

    const kartuHTML = `
      <article class="lapangan-card" data-id="${lap.id}">
        <img src="${lap.gambar}" alt="${lap.nama}">
        <div class="card-body">
          <span class="card-badge">${lap.jenis} • ${lap.status}</span>
          <h3>${lap.nama}</h3>
          <p class="card-price">${formatRupiah(lap.hargaPerJam)} / jam</p>
          <p class="card-desc">${lap.deskripsi}</p>

          <div class="fasilitas-detail">
            <strong>Fasilitas:</strong>
            <ul>${daftarFasilitasHTML}</ul>
            <strong>Jadwal Populer:</strong>
            <div class="jadwal-tags">${jadwalHTML}</div>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-secondary btn-sm btn-detail-fasilitas">Detail Fasilitas</button>
            <button type="button" class="btn btn-primary btn-sm btn-pilih-lapangan" data-id="${lap.id}">Pilih</button>
          </div>
        </div>
      </article>
    `;

    $grid.append(kartuHTML);
  }
}

// Mengisi <select id="pilihLapangan"> menggunakan Manipulasi DOM (createElement & appendChild)
function isiDropdownLapangan(listLapangan) {
  const selectEl = document.getElementById("pilihLapangan");
  selectEl.innerHTML = '<option value="">-- Pilih Lapangan --</option>';

  for (let i = 0; i < listLapangan.length; i++) {
    let option = document.createElement("option");
    option.value = listLapangan[i].id;
    option.textContent =
      listLapangan[i].nama + " (" + formatRupiah(listLapangan[i].hargaPerJam) + "/jam)";
    selectEl.appendChild(option);
  }
}

// 5. UPDATE ESTIMASI BIAYA REAL-TIME (MANIPULASI DOM)
function perbaruiEstimasiBiaya() {
  const idDipilih = document.getElementById("pilihLapangan").value;
  const durasi = parseInt(document.getElementById("durasiMain").value, 10) || 0;
  const elEstimasi = document.getElementById("estimasiBiaya");
  const elDiskon = document.getElementById("infoDiskon");

  const lapangan = dataLapangan.find((item) => item.id === idDipilih);

  if (!lapangan || durasi < 1) {
    elEstimasi.textContent = "Rp 0";
    elDiskon.textContent = "";
    return;
  }

  const hasil = hitungTotalBiaya(lapangan.hargaPerJam, durasi);
  elEstimasi.textContent = formatRupiah(hasil.total);

  if (hasil.diskon > 0) {
    elDiskon.textContent = "Hemat " + formatRupiah(hasil.diskon) + " (Diskon 10% sewa ≥ 3 jam)";
  } else {
    elDiskon.textContent = "Sewa minimal 3 jam untuk mendapatkan diskon 10%";
  }
}

// 6. VALIDASI FORMULIR & CEK BENTROK JADWAL (MENGGUNAKAN break)
function bersihkanErrorForm() {
  const pesanError = document.querySelectorAll(".error-msg");
  pesanError.forEach((el) => (el.textContent = ""));

  const inputError = document.querySelectorAll(".input-error");
  inputError.forEach((el) => el.classList.remove("input-error"));
}

function tampilkanErrorField(inputId, errId, pesan) {
  const inputEl = document.getElementById(inputId);
  const errEl = document.getElementById(errId);
  if (inputEl) inputEl.classList.add("input-error");
  if (errEl) errEl.textContent = pesan;
}

function cekJadwalBentrok(lapanganId, tanggal, jam) {
  let bentrok = false;
  for (let i = 0; i < daftarBooking.length; i++) {
    if (
      daftarBooking[i].lapanganId === lapanganId &&
      daftarBooking[i].tanggal === tanggal &&
      daftarBooking[i].jam === jam
    ) {
      bentrok = true;
      break; // Hentikan perulangan segera setelah ditemukan jadwal yang bentrok
    }
  }
  return bentrok;
}

function tampilkanNotifikasiForm(pesan, tipe) {
  const $notif = $("#form-notifikasi");
  $notif
    .removeClass("alert-success alert-error")
    .addClass(tipe === "success" ? "alert-success" : "alert-error")
    .text(pesan)
    .stop(true, true)
    .fadeIn(250);
}

// 7. RENDER TABEL BOOKING (PERULANGAN + continue UNTUK FILTER PENCARIAN)
function renderTabelBooking(kataKunci = "") {
  const tbody = document.getElementById("tabelBodyBooking");
  const infoTotal = document.getElementById("totalPesananInfo");
  tbody.innerHTML = "";

  const keyword = kataKunci.trim().toLowerCase();
  let jumlahTampil = 0;

  for (let i = 0; i < daftarBooking.length; i++) {
    const item = daftarBooking[i];

    // Gunakan continue untuk melewati data yang tidak cocok dengan kata kunci pencarian
    if (
      keyword !== "" &&
      !item.nama.toLowerCase().includes(keyword) &&
      !item.lapanganNama.toLowerCase().includes(keyword)
    ) {
      continue;
    }

    jumlahTampil++;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${jumlahTampil}</td>
      <td>
        <strong>${item.nama}</strong><br>
        <small>${item.catatan ? "Catatan: " + item.catatan : "-"}</small>
      </td>
      <td>
        ${item.email}<br>
        <small>${item.telepon}</small>
      </td>
      <td>${item.lapanganNama}</td>
      <td>
        ${item.tanggal}<br>
        <small>Pukul ${item.jam} WIB (${item.durasi} jam)</small>
      </td>
      <td><strong>${formatRupiah(item.totalBiaya)}</strong></td>
      <td>
        <button type="button" class="btn btn-danger btn-sm btn-hapus-booking" data-id="${item.id}">
          Hapus
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  }

  if (jumlahTampil === 0) {
    tbody.innerHTML =
      '<tr><td colspan="7" class="empty-row">Belum ada data booking atau data tidak ditemukan.</td></tr>';
  }

  infoTotal.textContent = "Menampilkan " + jumlahTampil + " dari total " + daftarBooking.length + " pesanan.";
}

// =========================================================
// 8. INISIALISASI EVENT HANDLING (DOM addEventListener & jQuery)
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  // Set tanggal minimum hari ini pada input date
  const hariIni = new Date().toISOString().split("T")[0];
  document.getElementById("tanggalMain").setAttribute("min", hariIni);

  // Muat data lapangan via AJAX dan tampilkan data booking dari localStorage
  muatDataLapanganAJAX();
  renderTabelBooking();

  // Event DOM: hitung biaya otomatis saat pilihan lapangan atau durasi berubah
  document.getElementById("pilihLapangan").addEventListener("change", perbaruiEstimasiBiaya);
  document.getElementById("durasiMain").addEventListener("input", perbaruiEstimasiBiaya);

  // Event DOM: tombol reset form
  document.getElementById("btn-reset").addEventListener("click", function () {
    bersihkanErrorForm();
    $("#form-notifikasi").fadeOut(200);
    setTimeout(perbaruiEstimasiBiaya, 10);
  });

  // Event DOM: hapus semua booking
  document.getElementById("btn-hapus-semua").addEventListener("click", function () {
    if (daftarBooking.length === 0) return;
    if (confirm("Apakah Anda yakin ingin menghapus semua data booking?")) {
      daftarBooking = [];
      simpanKeLocalStorage();
      renderTabelBooking();
    }
  });

  // Event DOM: submit formulir dengan preventDefault() & validasi lengkap
  document.getElementById("bookingForm").addEventListener("submit", function (event) {
    event.preventDefault();
    bersihkanErrorForm();

    const nama = document.getElementById("namaPemesan").value.trim();
    const email = document.getElementById("emailPemesan").value.trim();
    const telepon = document.getElementById("noTelepon").value.trim();
    const lapanganId = document.getElementById("pilihLapangan").value;
    const tanggal = document.getElementById("tanggalMain").value;
    const jam = document.getElementById("jamMulai").value;
    const durasi = parseInt(document.getElementById("durasiMain").value, 10);
    const catatan = document.getElementById("catatan").value.trim();

    let isValid = true;

    // Validasi Nama
    if (nama.length < 3) {
      tampilkanErrorField("namaPemesan", "err-nama", "Nama lengkap wajib diisi (minimal 3 karakter).");
      isValid = false;
    }

    // Validasi Format Email
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!polaEmail.test(email)) {
      tampilkanErrorField("emailPemesan", "err-email", "Format email tidak valid (contoh: nama@email.com).");
      isValid = false;
    }

    // Validasi Nomor Telepon (hanya angka, 10-14 digit)
    const polaTelepon = /^[0-9]{10,14}$/;
    if (!polaTelepon.test(telepon)) {
      tampilkanErrorField("noTelepon", "err-telepon", "Nomor telepon harus berupa 10–14 digit angka tanpa spasi.");
      isValid = false;
    }

    // Validasi Pilihan Lapangan
    if (lapanganId === "") {
      tampilkanErrorField("pilihLapangan", "err-lapangan", "Silakan pilih lapangan terlebih dahulu.");
      isValid = false;
    }

    // Validasi Tanggal
    if (tanggal === "") {
      tampilkanErrorField("tanggalMain", "err-tanggal", "Tanggal main wajib dipilih.");
      isValid = false;
    }

    // Validasi Jam
    if (jam === "") {
      tampilkanErrorField("jamMulai", "err-jam", "Jam mulai wajib dipilih.");
      isValid = false;
    }

    // Validasi Durasi
    if (isNaN(durasi) || durasi < 1 || durasi > 8) {
      tampilkanErrorField("durasiMain", "err-durasi", "Durasi sewa harus antara 1 sampai 8 jam.");
      isValid = false;
    }

    if (!isValid) {
      tampilkanNotifikasiForm("Mohon periksa kembali kolom yang masih kosong atau tidak sesuai.", "error");
      return;
    }

    // Cek bentrok jadwal
    if (cekJadwalBentrok(lapanganId, tanggal, jam)) {
      tampilkanNotifikasiForm(
        "Maaf, lapangan pada tanggal " + tanggal + " pukul " + jam + " WIB sudah dibooking. Silakan pilih jam lain.",
        "error"
      );
      return;
    }

    // Ambil detail lapangan & hitung total biaya
    const lapangan = dataLapangan.find((item) => item.id === lapanganId);
    const hitungan = hitungTotalBiaya(lapangan.hargaPerJam, durasi);

    const bookingBaru = {
      id: "BK-" + Date.now(),
      nama: nama,
      email: email,
      telepon: telepon,
      lapanganId: lapangan.id,
      lapanganNama: lapangan.nama,
      tanggal: tanggal,
      jam: jam,
      durasi: durasi,
      catatan: catatan,
      totalBiaya: hitungan.total
    };

    daftarBooking.push(bookingBaru);
    simpanKeLocalStorage();
    renderTabelBooking($("#cariBooking").val());

    tampilkanNotifikasiForm(
      "Booking berhasil! " + lapangan.nama + " dipesan atas nama " + nama + " (" + formatRupiah(hitungan.total) + ").",
      "success"
    );

    // Reset form setelah berhasil
    this.reset();
    perbaruiEstimasiBiaya();
  });
});

// =========================================================
// 9. INTERAKSI jQuery (SELECTOR, EFEK, EVENT, & .on())
// =========================================================
$(document).ready(function () {
  // Efek .slideToggle() + event .click() pada box promo
  $("#btn-toggle-promo").click(function () {
    $("#box-promo").slideToggle(300);
  });

  // Event .click() untuk muat ulang data AJAX
  $("#btn-muat-ulang").click(function () {
    $("#filter-jenis").val("Semua");
    muatDataLapanganAJAX();
  });

  // Filter jenis olahraga
  $("#filter-jenis").change(function () {
    const jenisDipilih = $(this).val();
    if (jenisDipilih === "Semua") {
      renderKartuLapangan(dataLapangan);
    } else {
      const hasilFilter = dataLapangan.filter((item) => item.jenis === jenisDipilih);
      renderKartuLapangan(hasilFilter);
    }
  });

  // Event .keyup() pada kolom pencarian tabel booking
  $("#cariBooking").keyup(function () {
    const kataKunci = $(this).val();
    renderTabelBooking(kataKunci);
  });

  // Event .focus() dan .blur() menggunakan selector tag HTML
  $("input, select")
    .focus(function () {
      $(this).addClass("input-focus");
    })
    .blur(function () {
      $(this).removeClass("input-focus");
    });

  // Event .on() untuk elemen dinamis: efek hover kartu lapangan
  $("#grid-lapangan")
    .on("mouseenter", ".lapangan-card", function () {
      $(this).addClass("card-hover");
    })
    .on("mouseleave", ".lapangan-card", function () {
      $(this).removeClass("card-hover");
    });

  // Event .on() untuk elemen dinamis: buka/tutup detail fasilitas dengan .slideToggle()
  $("#grid-lapangan").on("click", ".btn-detail-fasilitas", function () {
    const $detail = $(this).closest(".card-body").find(".fasilitas-detail");
    $detail.slideToggle(250);
  });

  // Event .on() untuk elemen dinamis: klik "Pilih" langsung isi dropdown & scroll ke form
  $("#grid-lapangan").on("click", ".btn-pilih-lapangan", function () {
    const idLap = $(this).data("id");
    $("#pilihLapangan").val(idLap);
    perbaruiEstimasiBiaya();
    $("html, body").animate({ scrollTop: $("#form-booking").offset().top - 80 }, 400);
  });

  // Event .on() untuk elemen dinamis: hapus baris booking dengan .fadeOut() dan .remove()
  $("#tabelBodyBooking").on("click", ".btn-hapus-booking", function () {
    const idHapus = $(this).data("id");
    const $baris = $(this).closest("tr");

    $baris.fadeOut(250, function () {
      $(this).remove();
      daftarBooking = daftarBooking.filter((item) => item.id !== idHapus);
      simpanKeLocalStorage();
      renderTabelBooking($("#cariBooking").val());
    });
  });
});