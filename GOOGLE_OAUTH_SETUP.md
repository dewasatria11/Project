# 🔐 PANDUAN SETUP GOOGLE OAUTH

Panduan lengkap untuk mengintegrasikan Google Sign-In ke portfolio Anda.

---

## 📋 DAFTAR ISI

1. [Persiapan](#persiapan)
2. [Setup Google Cloud Console](#setup-google-cloud-console)
3. [Konfigurasi Client ID](#konfigurasi-client-id)
4. [Testing di Localhost](#testing-di-localhost)
5. [Deploy ke Arenahost](#deploy-ke-arenahost)
6. [Troubleshooting](#troubleshooting)

---

## 1. PERSIAPAN

### Yang Anda Butuhkan:

- ✅ Akun Google (Gmail)
- ✅ Domain untuk production (dari Arenahost)
- ✅ Browser (Chrome/Firefox/Safari)

---

## 2. SETUP GOOGLE CLOUD CONSOLE

### Step 1: Buat Project Baru

1. **Buka Google Cloud Console**

   ```
   https://console.cloud.google.com/
   ```

2. **Login dengan akun Google Anda**

3. **Klik dropdown project** (di pojok kiri atas, sebelah "Google Cloud")

4. **Klik "NEW PROJECT"**

   - Project name: `Portfolio Dewa Satria` (atau nama lain)
   - Location: Biarkan default atau pilih organization
   - Klik **"CREATE"**

5. **Tunggu project dibuat** (beberapa detik)

6. **Pilih project yang baru dibuat** dari dropdown

---

### Step 2: Enable Google Identity API

1. **Di dashboard, klik menu hamburger** (☰) pojok kiri atas

2. **Pilih "APIs & Services" → "Library"**

3. **Cari "Google Identity"** di search bar

4. **Klik "Google+ API"** atau **"Google Identity Services"**

5. **Klik tombol "ENABLE"**

6. **Tunggu hingga enabled** (warna biru berubah jadi hijau)

---

### Step 3: Configure OAuth Consent Screen

1. **Klik menu hamburger** (☰) → **"APIs & Services"** → **"OAuth consent screen"**

2. **Pilih User Type:**

   - ✅ **External** (untuk public access)
   - Klik **"CREATE"**

3. **App Information:**

   ```
   App name              : Portfolio Dewa Satria
   User support email    : [email Anda]
   App logo             : (optional, bisa diupload nanti)
   ```

4. **App domain (Optional):**

   ```
   Application home page     : https://namadomain.com
   Application privacy policy: https://namadomain.com
   Application terms of service: https://namadomain.com
   ```

   _Ganti `namadomain.com` dengan domain Arenahost Anda_

5. **Developer contact information:**

   ```
   Email addresses: [email Anda]
   ```

6. **Klik "SAVE AND CONTINUE"**

7. **Scopes:** Klik **"SAVE AND CONTINUE"** (biarkan default)

8. **Test users (Optional):**

   - Tambahkan email Anda untuk testing
   - Klik **"SAVE AND CONTINUE"**

9. **Summary:** Review dan klik **"BACK TO DASHBOARD"**

---

### Step 4: Create OAuth 2.0 Client ID

1. **Klik menu hamburger** (☰) → **"APIs & Services"** → **"Credentials"**

2. **Klik "+ CREATE CREDENTIALS"** (di atas)

3. **Pilih "OAuth client ID"**

4. **Application type:** Pilih **"Web application"**

5. **Name:** `Portfolio Web Client` (atau nama lain)

6. **Authorized JavaScript origins:**

   Klik **"+ ADD URI"** dan tambahkan:

   **Untuk Development (Testing):**

   ```
   http://localhost:8000
   http://localhost
   http://127.0.0.1:8000
   ```

   **Untuk Production (Arenahost):**

   ```
   https://namadomain.com
   https://www.namadomain.com
   ```

   _Ganti dengan domain Arenahost Anda_

7. **Authorized redirect URIs:**

   Klik **"+ ADD URI"** dan tambahkan:

   **Untuk Development:**

   ```
   http://localhost:8000/pages/login.html
   http://localhost:8000/pages/register.html
   ```

   **Untuk Production:**

   ```
   https://namadomain.com/pages/login.html
   https://namadomain.com/pages/register.html
   https://www.namadomain.com/pages/login.html
   https://www.namadomain.com/pages/register.html
   ```

8. **Klik "CREATE"**

9. **COPY Client ID** yang muncul di popup

   ```
   Format: 1234567890-abcdefghijk.apps.googleusercontent.com
   ```

10. **Simpan Client ID** di tempat aman (Notepad, dll)

---

## 3. KONFIGURASI CLIENT ID

### Step 1: Buka File Config

1. Buka file: `js/config.js`

2. Cari baris:

   ```javascript
   CLIENT_ID: "YOUR_GOOGLE_CLIENT_ID_HERE",
   ```

3. Ganti dengan Client ID Anda:

   ```javascript
   CLIENT_ID: "1234567890-abcdefghijk.apps.googleusercontent.com",
   ```

4. **Save file** (Ctrl+S atau Cmd+S)

---

## 4. TESTING DI LOCALHOST

### Step 1: Jalankan Local Server

**Opsi A: Python**

```bash
cd /path/to/portfolio-dewa
python -m http.server 8000
```

**Opsi B: VS Code Live Server**

1. Install extension "Live Server"
2. Right-click `index.html`
3. Pilih "Open with Live Server"

**Opsi C: Node.js**

```bash
npx serve -p 8000
```

### Step 2: Test Google Sign-In

1. Buka browser: `http://localhost:8000`

2. Klik **"Daftar di sini"**

3. Klik tombol **"Daftar dengan Google"**

4. Pilih akun Google Anda

5. **Berhasil?**

   - ✅ Redirect ke welcome page
   - ✅ Nama dan email muncul
   - ✅ Bisa akses portfolio

6. **Error?** Lihat [Troubleshooting](#troubleshooting)

---

## 5. DEPLOY KE ARENAHOST

### Step 1: Siapkan Files

1. **Pastikan `config.js` sudah diupdate** dengan Client ID

2. **Compress folder portfolio-dewa** menjadi ZIP
   ```
   portfolio-dewa.zip
   ```

### Step 2: Upload ke Arenahost

1. **Login ke cPanel Arenahost**

   ```
   https://cpanel.arenahost.com
   ```

2. **Buka File Manager**

3. **Masuk ke folder `public_html`**

4. **Upload portfolio-dewa.zip**

5. **Extract ZIP file**

6. **Struktur folder harus:**
   ```
   public_html/
   ├── index.html
   ├── css/
   ├── js/
   ├── pages/
   ├── images/
   └── videos/
   ```

### Step 3: Update Authorized URIs

1. **Buka Google Cloud Console** lagi

2. **APIs & Services → Credentials**

3. **Klik OAuth Client ID** yang sudah dibuat

4. **Tambahkan production URIs:**

   **Authorized JavaScript origins:**

   ```
   https://namadomain.com
   https://www.namadomain.com
   ```

   **Authorized redirect URIs:**

   ```
   https://namadomain.com/pages/login.html
   https://namadomain.com/pages/register.html
   https://www.namadomain.com/pages/login.html
   https://www.namadomain.com/pages/register.html
   ```

   _Ganti dengan domain Arenahost Anda yang sebenarnya_

5. **Klik "SAVE"**

### Step 4: Test Production

1. Buka website: `https://namadomain.com`

2. Test Google Sign-In

3. Pastikan semua berfungsi

---

## 6. TROUBLESHOOTING

### ❌ Error: "redirect_uri_mismatch"

**Penyebab:** URI tidak match dengan yang didaftarkan

**Solusi:**

1. Cek Google Cloud Console
2. Pastikan redirect URI **EXACT MATCH** (termasuk https/http)
3. Tambahkan semua variasi (dengan/tanpa www)

---

### ❌ Error: "popup_closed_by_user"

**Penyebab:** User tutup popup Google

**Solusi:**

- Normal behavior, user bisa coba lagi
- Pastikan popup tidak diblock browser

---

### ❌ Error: "idpiframe_initialization_failed"

**Penyebab:**

- Cookies diblock
- Third-party cookies disabled
- Browser incognito mode

**Solusi:**

1. Enable cookies di browser
2. Enable third-party cookies
3. Jangan gunakan incognito mode

---

### ❌ Google Button Disabled/Grey

**Penyebab:** Client ID belum dikonfigurasi

**Solusi:**

1. Buka `js/config.js`
2. Pastikan CLIENT_ID sudah diisi (bukan placeholder)
3. Refresh halaman

---

### ❌ Error: "Origin not allowed"

**Penyebab:** Domain belum didaftarkan di Authorized JavaScript origins

**Solusi:**

1. Buka Google Cloud Console
2. Credentials → Edit OAuth Client
3. Tambahkan domain di **Authorized JavaScript origins**
4. Save dan tunggu 5 menit

---

### ❌ Tombol Google Tidak Muncul

**Penyebab:**

- Google library belum loaded
- JavaScript error

**Solusi:**

1. Buka browser console (F12)
2. Cek error messages
3. Pastikan internet connection stabil
4. Refresh halaman (Ctrl+F5)

---

## 📝 CHECKLIST DEPLOYMENT

Sebelum go live, pastikan:

- [ ] Client ID sudah dikonfigurasi di `config.js`
- [ ] OAuth Consent Screen sudah setup
- [ ] Authorized JavaScript origins sudah include domain production
- [ ] Authorized redirect URIs sudah include semua URL
- [ ] Test Google Sign-In di localhost berhasil
- [ ] Files sudah diupload ke Arenahost
- [ ] Test Google Sign-In di production berhasil
- [ ] Login manual masih berfungsi (backup)
- [ ] Dark/Light mode berfungsi
- [ ] Responsive di mobile

---

## 🔗 USEFUL LINKS

- **Google Cloud Console:** https://console.cloud.google.com/
- **OAuth 2.0 Playground:** https://developers.google.com/oauthplayground/
- **Google Identity Docs:** https://developers.google.com/identity/gsi/web/guides/overview
- **Arenahost Support:** https://arenahost.com/support

---

## 📞 SUPPORT

Jika masih ada masalah:

1. **Cek browser console** untuk error messages
2. **Cek Google Cloud Console** untuk quota/limits
3. **Tunggu 5-10 menit** setelah update settings (propagation time)
4. **Clear browser cache** dan cookies
5. **Try different browser** (Chrome recommended)

---

**Selamat! Google OAuth sudah terintegrasi!** 🎉

Sekarang user bisa:

- ✅ Daftar dengan Google
- ✅ Login dengan Google
- ✅ Login manual (email/password)
- ✅ Akses portfolio dengan mudah

**Good luck!** 🚀
