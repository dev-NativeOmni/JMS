# JMS — Journal Management System (Jurnal Harian Guru & Presensi Terpadu)

> **Ringkasan Singkat:** **JMS (Journal Management System)** (berbasis aplikasi *MySch*) adalah aplikasi web *mobile-first* yang dirancang agar guru dapat mengisi **jurnal mengajar harian dan presensi siswa dalam waktu kurang dari 2 menit** langsung dari HP (*The 3-Tap Rule*). Aplikasi ini mendukung banyak sekolah sekaligus (*multi-tenant*) dalam satu platform menggunakan **Token Lembaga**.

---

## Daftar Isi

1. [Untuk Siapa Aplikasi Ini & Bagaimana Alur Kerjanya?](#1-untuk-siapa-aplikasi-ini--bagaimana-alur-kerjanya)
2. [Fitur-Fitur Utama](#2-fitur-fitur-utama)
3. [Teknologi yang Digunakan (Penjelasan Sederhana)](#3-teknologi-yang-digunakan-penjelasan-sederhana)
4. [Penjelasan Isi & Struktur Folder Repositori](#4-penjelasan-isi--struktur-folder-repositori)
5. [Persiapan Awal (Yang Harus Diinstal)](#5-persiapan-awal-yang-harus-diinstal)
6. [Cara Menjalankan di Komputer Lokal (Bisa Langsung Jalan Tanpa Setup Rumit!)](#6-cara-menjalankan-di-komputer-lokal-bisa-langsung-jalan-tanpa-setup-rumit)
7. [Cara Menghubungkan ke Firebase (Untuk Mode Cloud/Online)](#7-cara-menghubungkan-ke-firebase-untuk-mode-cloudonline)
8. [Build & Deploy ke Firebase Hosting](#8-build--deploy-ke-firebase-hosting)
9. [Troubleshooting (Masalah Umum Pemula)](#9-troubleshooting-masalah-umum-pemula)

---

## 1. Untuk Siapa Aplikasi Ini & Bagaimana Alur Kerjanya?

MySch dibuat untuk menggantikan buku jurnal kelas kertas dan rekap absensi manual di sekolah:

- **Guru (`TEACHER`):** Masuk dengan Token Sekolah + PIN 6 digit → sistem otomatis mendeteksi jadwal pelajaran yang sedang berlangsung → guru cukup mengetuk siswa yang tidak hadir (karena semua siswa otomatis berstatus **Hadir**), memilih materi/aktivitas preset, lalu simpan.
- **Admin Kurikulum (`ADMIN`):** Menyusun jadwal pelajaran mingguan (10 jam pelajaran) dengan sistem **anti-bentrok otomatis**, mengelola data guru/siswa/kelas/mapel, mengimpor daftar siswa dari Excel, serta memantau guru mana yang belum mengisi jurnal hari ini.
- **Kepala Sekolah (`HEADMASTER`):** Memantau kepatuhan dan rekapitulasi jurnal & kehadiran secara *real-time*.
- **Super Admin Yayasan (`SUPER_ADMIN`):** Mengelola banyak sekolah sekaligus dan berpindah antar lembaga langsung dari menu atas (*Institution Switcher*) tanpa perlu logout, dilengkapi keamanan **2FA (TOTP)**.

---

## 2. Fitur-Fitur Utama

1. **Multi-Lembaga (*Multi-Tenancy*) via Token Lembaga:**
   - Satu aplikasi bisa melayani banyak sekolah (misalnya `SMPHARAPAN`, `SMAMAARIF`, dll.) dengan data yang terisolasi rapi.
   - Mendukung login cepat menggunakan **QR Code** lembaga atau **Demo 1-Klik**.
2. **Isi Jurnal 3 Langkah (*3-Tap Rule*):**
   - **Langkah 1 (Presensi):** Semua siswa default *Hadir (H)*. Ketuk cepat siswa yang *Sakit (S)*, *Izin (I)*, *Alpa (A)*, atau *Dispensasi (D)*.
   - **Langkah 2 (Materi & Aktivitas):** Pilih preset aktivitas belajar mengajar atau ketik ringkasan materi.
   - **Langkah 3 (Catatan & Foto):** Tambahkan catatan kejadian khusus dan lampirkan foto dokumentasi kelas (otomatis dikompres di browser di bawah 300 KB agar hemat kuota).
3. **Panel Admin & Anti-Bentrok Jadwal:**
   - Matriks jadwal mingguan yang menolak jika ada guru mengajar di dua kelas pada jam yang sama.
   - **Monitoring Real-Time & "Colek via WhatsApp":** Admin bisa langsung mengirim pesan pengingat WhatsApp ke guru yang belum mengisi jurnal.
4. **Impor & Ekspor Excel (`.xlsx`):**
   - Impor data siswa massal dari file Excel (`StudentImportModal`) dan ekspor rekap kehadiran siswa maupun jurnal guru.
5. **Mode Offline / Lokal Otomatis:**
   - Jika belum dihubungkan ke Firebase, aplikasi otomatis berjalan menggunakan penyimpanan lokal browser (`localStorage`) + data contoh (`mockData.ts`) sehingga langsung bisa dicoba!

---

## 3. Teknologi yang Digunakan (Penjelasan Sederhana)

| Teknologi | Penjelasan untuk Orang Awam |
| :--- | :--- |
| **Next.js 16 (Static Export) & React 19** | Kerangka kerja untuk membangun aplikasi web modern yang ringan dan responsif di HP maupun laptop. |
| **TypeScript** | Versi JavaScript dengan pengecekan tipe data agar minim *bug*. |
| **Tailwind CSS v4** | Pengatur tata letak dan warna (palet Teal/Slate yang bersih). |
| **Firebase Cloud Firestore** | Database *cloud* dari Google untuk menyimpan data jurnal, jadwal, dan presensi secara *real-time*. |
| **XLSX (`SheetJS`)** | Library untuk membaca file Excel saat impor data siswa dan mengekspor laporan rekap. |
| **QRCode & Canvas Confetti** | Pembuat QR Code login lembaga dan efek perayaan saat guru selesai mengisi jurnal. |

---

## 4. Penjelasan Isi & Struktur Folder Repositori

```text
JMS/
├── public/                 # Ikon aplikasi, manifest.json (PWA), dan aset statis
├── src/
│   ├── app/
│   │   ├── globals.css     # Pengaturan gaya CSS utama
│   │   ├── layout.tsx      # Kerangka utama halaman HTML & metadata
│   │   └── page.tsx        # Pengatur tampilan utama (Login, Dashboard Guru, atau Dashboard Admin)
│   ├── components/         # Komponen tampilan antarmuka:
│   │   ├── AdminDashboard.tsx          # Panel manajemen jadwal, master data, & monitoring guru
│   │   ├── JournalHistoryModal.tsx     # Riwayat & arsip jurnal mengajar guru
│   │   ├── JournalWizardModal.tsx      # Form 3 langkah pengisian jurnal & presensi
│   │   ├── LoginView.tsx               # Halaman login Token Lembaga, PIN, TOTP 2FA, QR, & Demo
│   │   ├── Navbar.tsx                  # Menu atas & pemindah lembaga (untuk Super Admin)
│   │   ├── ProfileModal.tsx            # Ubah PIN & profil pengguna
│   │   ├── QuickPill.tsx               # Tombol pil cepat status kehadiran (H/S/I/A/D)
│   │   ├── StudentAttendanceRecap.tsx  # Rekapitulasi absensi siswa
│   │   ├── StudentImportModal.tsx      # Modal impor data siswa dari Excel
│   │   ├── TeacherDashboard.tsx        # Beranda guru & jadwal mengajar hari ini
│   │   └── TeacherJournalRecap.tsx     # Rekapitulasi jurnal per guru
│   └── lib/                # Logika inti & utilitas:
│       ├── authUtils.ts    # Enkripsi PIN (SHA-256) & validasi login
│       ├── dateUtils.ts    # Pengolahan tanggal & jam pelajaran Indonesia
│       ├── firebase.ts     # Koneksi Firebase (otomatis fallback ke mode lokal jika .env.local kosong)
│       ├── imageUtils.ts   # Kompresi foto kelas otomatis (< 300 KB) di browser
│       ├── mockData.ts     # Data contoh sekolah, guru, siswa, dan jadwal untuk mode demo/lokal
│       ├── storage.ts      # Jembatan baca/tulis data (ke Firestore atau localStorage)
│       ├── totpUtils.ts    # Verifikasi kode 2FA (Authenticator) untuk Super Admin
│       └── types.ts        # Definisi struktur data TypeScript
├── .github/workflows/      # Otomatisasi deploy ke Firebase Hosting saat push ke branch master
├── firebase.json           # Konfigurasi Firebase Hosting & Firestore Rules
├── firestore.rules         # Aturan keamanan ketat validasi skema database Firestore
├── next.config.ts          # Konfigurasi Next.js (Static Export ke folder out/)
├── package.json            # Daftar library & perintah (scripts) proyek
├── prd.md                  # Dokumen spesifikasi produk (PRD) lengkap dengan alur & RBAC
└── design.md               # Dokumen desain UI/UX & wireframe setiap layar
```

---

## 5. Persiapan Awal (Yang Harus Diinstal)

1. **Node.js (Disarankan versi 20 atau 22 LTS)** — Unduh di [nodejs.org](https://nodejs.org/).
2. **Git** — Unduh di [git-scm.com](https://git-scm.com/).

---

## 6. Cara Menjalankan di Komputer Lokal (Bisa Langsung Jalan Tanpa Setup Rumit!)

Karena aplikasi ini memiliki *fallback* otomatis ke mode lokal, Anda bisa langsung mencobanya dalam 3 langkah:

1. **Masuk ke folder `JMS`:**
   ```bash
   cd JMS
   ```
2. **Install semua library:**
   ```bash
   npm install
   ```
3. **Jalankan aplikasi:**
   ```bash
   npm run dev
   ```
4. **Buka di browser:** [http://localhost:3000](http://localhost:3000).

### Akun Demo Siap Pakai
Di halaman login, Anda bisa langsung klik tombol **Demo 1-Klik** atau masuk manual dengan:
- **Token Lembaga:** `SMPHARAPAN`
- **PIN Default Semua Akun:** `123456`
- **Pilihan Peran Demo:** Guru Pengampu, Admin Kurikulum, Kepala Sekolah, atau Super Admin Yayasan.

---

## 7. Cara Menghubungkan ke Firebase (Untuk Mode Cloud/Online)

Jika ingin data tersimpan di *cloud* dan bisa diakses bersama oleh banyak guru secara *real-time*:

1. Buat proyek di [Firebase Console](https://console.firebase.google.com/).
2. Aktifkan **Firestore Database** dan salin/deploy aturan dari file `firestore.rules`.
3. Daftarkan Web App di **Project Settings** untuk mendapatkan konfigurasi SDK Firebase.
4. Buat file baru bernama `.env.local` di root folder `JMS` dengan isi berikut:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=isi_api_key_anda
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=isi_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=isi_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=isi_project_id.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=isi_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=isi_app_id
   ```
5. Restart `npm run dev`. Aplikasi akan otomatis mendeteksi konfigurasi tersebut dan beralih menggunakan Cloud Firestore.

---

## 8. Build & Deploy ke Firebase Hosting

1. **Build aplikasi menjadi file statis (output di folder `out/`):**
   ```bash
   npm run build
   ```
2. **Login ke Firebase CLI (cukup sekali):**
   ```bash
   npx firebase-tools login
   ```
3. **Deploy:**
   - Hanya website (Hosting):
     ```bash
     npm run deploy
     ```
   - Website + Aturan Firestore (`firestore.rules`):
     ```bash
     npm run deploy:all
     ```
   *(Catatan: Pastikan `.firebaserc` sudah mengarah ke Project ID Firebase Anda).*

---

## 9. Troubleshooting (Masalah Umum Pemula)

- **Data yang baru saya ubah hilang setelah menghapus cache browser:**
  - Itu terjadi jika Anda masih berjalan di **Mode Lokal** (tanpa `.env.local`), karena data disimpan di `localStorage` browser. Hubungkan ke Firebase (Langkah 7) agar data tersimpan permanen di server Google.
- **Perubahan di `.env.local` tidak terbaca:**
  - Hentikan server (`Ctrl + C` di terminal), lalu jalankan ulang `npm run dev`.
- **Gagal build atau lint:**
  - Jalankan `npm run lint` untuk melihat baris kode mana yang perlu diperbaiki.
