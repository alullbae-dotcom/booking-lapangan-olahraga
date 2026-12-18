# Arena Sporta — Website Booking Lapangan Olahraga

Proyek Ujian Akhir Semester (UAS) Mata Kuliah **Pemrograman Web 1**  
Program Studi Sistem Informasi S-1 — Universitas Pamulang Kampus Serang  
Tahun Akademik 2026/2027

## Identitas Mahasiswa
* **Nama:** Syahrul Fahmi Wijaya
* **NIM:** 241091700031
* **Nomor Absensi:** 31
* **Tema Proyek:** Website Booking Lapangan Olahraga

---

## Deskripsi & Tujuan Pengembangan
**Arena Sporta** adalah website interaktif berbasis sisi klien (*client-side*) yang dirancang untuk memudahkan pengguna dalam melihat informasi lapangan olahraga (jenis lapangan, fasilitas, harga sewa, dan jadwal populer) serta melakukan simulasi pemesanan (*booking*) secara online.

Tujuan pengembangan website ini adalah menerapkan konsep dasar hingga menengah Pemrograman Web 1—meliputi HTML Semantik, CSS Responsif, JavaScript, manipulasi DOM, Event Handling, jQuery, dan AJAX—ke dalam sebuah studi kasus nyata tanpa memerlukan backend atau database server.

---

## Fitur Utama Website
1. **Katalog Lapangan Dinamis (AJAX & JSON):** Memuat data lapangan Futsal, Bulu Tangkis, Basket, dan Mini Soccer dari file `data/lapangan.json` tanpa memuat ulang halaman, lengkap dengan filter jenis olahraga dan status pemuatan.
2. **Detail Fasilitas & Jadwal Interaktif:** Menampilkan rincian fasilitas dan jadwal populer menggunakan efek animasi jQuery (`.slideToggle()`).
3. **Formulir Pemesanan & Validasi Lengkap:** Memvalidasi input kosong, format email, nomor telepon (10–14 digit angka), serta mengecek bentrok jadwal secara otomatis menggunakan `preventDefault()`.
4. **Kalkulator Estimasi Biaya Real-Time:** Menghitung total biaya sewa secara otomatis berdasarkan lapangan dan durasi, termasuk diskon otomatis 10% untuk sewa ≥ 3 jam.
5. **Pengelolaan Data Booking (`localStorage`):** Menampilkan daftar pesanan dalam tabel, dilengkapi fitur pencarian real-time, hapus per baris, dan hapus semua data.
6. **Desain Responsif:** Tampilan menyesuaikan layar komputer (desktop) maupun smartphone menggunakan CSS Grid, Flexbox, dan Media Queries.

---

## Teknologi yang Digunakan
* **HTML5** (Struktur Semantik: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
* **CSS3** (External CSS, Flexbox, CSS Grid, Media Queries)
* **JavaScript (ES6)** (Variabel, Operator, Percabangan, Fungsi, Array, Perulangan `for`/`for...of`, `break`/`continue`, DOM, Event Handling, `localStorage`)
* **jQuery 3.7.1** (Selector, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.slideToggle()`, `.fadeIn()`, `.fadeOut()`, `.click()`, `.keyup()`, `.focus()`, `.blur()`, `.on()`)
* **AJAX** (`$.ajax()` untuk mengambil data dari file JSON)

---
## Tautan
- Repository GitHub: `https://github.com/alullbae-dotcom/booking-lapangan-olahraga.git` *(https://github.com/alullbae-dotcom/booking-lapangan-olahraga.git)*
- Website (GitHub Pages): `https://alullbae-dotcom.github.io/booking-lapangan-olahraga/` *(https://alullbae-dotcom.github.io/booking-lapangan-olahraga/)*
- Video tutorial: `https://youtu.be/t3rcIv-LjX8` *(https://youtu.be/t3rcIv-LjX8)*

## Struktur Folder Proyek
```text
booking-lapangan-olahraga/
├── index.html          # Halaman utama website
├── README.md           # Dokumentasi proyek
├── css/
│   └── styles.css      # Styling dan desain responsif
├── js/
│   └── script.js       # Logika JavaScript, DOM, jQuery, dan AJAX
├── data/
│   └── lapangan.json   # Sumber data lapangan untuk AJAX
└── images/             # Folder penyimpanan screenshot dokumentasi
                            ### Tampilan Halaman Utama & Daftar Lapangan
                            ![Halaman Utama](images/screenshot-beranda.jpg)

                            ### Tampilan Halaman booking
                            ![Halaman Utama](images/screenshot-booking.jpg)

                            ### Tampilan Smartphone
                            ![Halaman Utama](images/screenshot-mobile.jpg)

                            
