# Portfolio Dewa Satria

Portfolio website dengan sistem autentikasi (Login & Register)

## 📁 Struktur Folder

```
portfolio-dewa/
├── index.html                 # Halaman utama (entry point)
├── css/
│   ├── style.css             # Style untuk halaman portfolio
│   └── auth.css              # Style untuk halaman login/register/welcome
├── js/
│   ├── portfolio.js          # Script untuk halaman portfolio
│   └── auth.js               # Script untuk autentikasi
├── pages/
│   ├── login.html            # Halaman login
│   ├── register.html         # Halaman registrasi
│   ├── welcome.html          # Halaman selamat datang
│   └── portfolio.html        # Halaman portfolio utama
├── images/                    # Semua gambar/foto
└── videos/                    # Semua video
```

## 🚀 Cara Menggunakan

### 1. Akses Pertama Kali

- Buka `index.html` di browser
- Anda akan diarahkan ke halaman **Login**

### 2. Registrasi Akun Baru

- Klik "**Daftar di sini**" pada halaman login
- Isi formulir:
  - Nama Lengkap
  - Email
  - Password (minimal 6 karakter)
  - Konfirmasi Password
- Klik tombol "**Daftar**"
- Setelah berhasil, Anda akan diarahkan ke halaman login

### 3. Login

- Masukkan **Email** dan **Password** yang sudah didaftarkan
- Klik tombol "**Login**"
- Jika berhasil, Anda akan diarahkan ke halaman **Welcome**

### 4. Halaman Welcome

- Menampilkan data user yang login:
  - Nama
  - Email
  - Tanggal registrasi
- Klik "**Lihat Portfolio**" untuk masuk ke halaman portfolio
- Klik "**Keluar**" untuk logout

### 5. Halaman Portfolio

- Berisi semua informasi portfolio
- Terdapat tombol "**Keluar**" di navbar untuk logout
- Halaman ini hanya bisa diakses jika sudah login

## 🔐 Sistem Autentikasi

- Menggunakan **localStorage** untuk menyimpan data user
- Password disimpan dalam bentuk plain text (untuk demo)
- Validasi form:
  - Email harus format valid
  - Password minimal 6 karakter
  - Email tidak boleh duplikat
- Auto-redirect jika belum login

## ✨ Fitur

1. **Authentication System**

   - Register (Daftar)
   - Login (Masuk)
   - Welcome Page (Halaman Selamat Datang)
   - Protected Portfolio (Portfolio Terproteksi)
   - Logout (Keluar)

2. **Dark/Light Mode**

   - Toggle di setiap halaman
   - Preference tersimpan di localStorage

3. **Responsive Design**
   - Mobile friendly
   - Tablet friendly
   - Desktop optimized

## 🎨 Teknologi

- HTML5
- CSS3 (Custom Styling)
- Vanilla JavaScript
- Font Awesome Icons
- Google Fonts (Poppins)

## 📝 Alur Aplikasi

```
index.html (Entry Point)
    ↓
Cek Auth Status
    ↓
┌─────────────────┬─────────────────┐
│   Belum Login   │   Sudah Login   │
│        ↓        │        ↓        │
│   login.html    │ portfolio.html  │
│        ↓        │                 │
│ register.html   │                 │
│        ↓        │                 │
│   login.html    │                 │
│        ↓        │                 │
│  welcome.html   │                 │
│        ↓        │                 │
│ portfolio.html  │                 │
└─────────────────┴─────────────────┘
```

## 🔧 Catatan Pengembangan

- Data user disimpan di localStorage dengan key: `portfolio_users`
- Current user disimpan dengan key: `portfolio_current_user`
- Theme preference disimpan dengan key: `theme`

## 👨‍💻 Developer

**Dewa Satria**

- Event Organizer & Multimedia Specialist
- S2 Informatika

---

© 2025 Dewa Satria. Dibuat dengan Penuh Semangat.
