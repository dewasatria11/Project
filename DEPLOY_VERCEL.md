# 🚀 Panduan Deploy Portfolio ke Vercel

## ✨ Kenapa Vercel?

- ✅ **100% GRATIS** (tidak ada biaya)
- ✅ **Auto HTTPS/SSL** (langsung aktif)
- ✅ **Deploy dalam hitungan detik**
- ✅ **CDN Global** (cepat di seluruh dunia)
- ✅ **Git integration** (auto deploy saat push)
- ✅ **Custom domain gratis**
- ✅ **Perfect untuk Google OAuth** (HTTPS sudah built-in)

---

## 📋 Persiapan Sebelum Deploy

### 1. Install Git (jika belum)

```bash
# Check apakah Git sudah terinstall
git --version

# Jika belum, install dari: https://git-scm.com
```

### 2. Buat Akun GitHub (jika belum punya)

1. Kunjungi: https://github.com
2. Sign up dengan email
3. Verifikasi email

### 3. Buat Akun Vercel

1. Kunjungi: https://vercel.com
2. Klik **"Sign Up"**
3. **Pilih: "Continue with GitHub"** (recommended)
4. Authorize Vercel untuk akses GitHub

---

## 🔧 Langkah Deploy (Metode 1: Via GitHub - Recommended)

### Step 1: Initialize Git Repository

```bash
# Buka terminal di folder portfolio
cd /Users/dewasatriaaa/Downloads/KULIAH/PROJECT\ CODE/portfolio-dewa

# Initialize Git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Portfolio Dewa Satria"
```

### Step 2: Create GitHub Repository

1. Buka: https://github.com/new
2. **Repository name:** `portfolio-dewa` (atau nama lain)
3. **Visibility:** Public atau Private (terserah)
4. **JANGAN centang** "Initialize with README"
5. Klik **"Create repository"**

### Step 3: Push ke GitHub

```bash
# Add remote repository (ganti YOUR_USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-dewa.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 4: Deploy ke Vercel

1. **Login Vercel:** https://vercel.com/dashboard
2. **Klik "Add New..."** → **"Project"**
3. **Import Git Repository:**
   - Pilih repository `portfolio-dewa` dari GitHub
   - Klik **"Import"**
4. **Configure Project:**
   - **Framework Preset:** Pilih **"Other"** (karena static HTML)
   - **Root Directory:** `.` (default, jangan diubah)
   - **Build Command:** Kosongkan (tidak perlu)
   - **Output Directory:** `.` (default)
5. **Klik "Deploy"**
6. **Tunggu 30-60 detik** → ✅ **LIVE!**

### Step 5: Dapatkan URL

Vercel akan memberikan URL otomatis:
```
https://portfolio-dewa.vercel.app
```

Atau bisa custom domain nanti.

---

## 🔧 Langkah Deploy (Metode 2: Vercel CLI - Lebih Cepat)

### Step 1: Install Vercel CLI

```bash
# Install globally
npm install -g vercel

# Atau menggunakan npx (tidak perlu install)
npx vercel
```

### Step 2: Login Vercel

```bash
vercel login
# Follow instruksi di browser
```

### Step 3: Deploy

```bash
# Masuk ke folder project
cd /Users/dewasatriaaa/Downloads/KULIAH/PROJECT\ CODE/portfolio-dewa

# Deploy (jawab pertanyaan dengan Enter/default)
vercel

# Atau langsung deploy ke production
vercel --prod
```

### Output:
```
✅ Deployed to production. Run `vercel --prod` to overwrite later.
🔗 https://portfolio-dewa.vercel.app
```

---

## 🔐 Update Google OAuth untuk Vercel

### Step 1: Dapatkan URL Vercel

Setelah deploy, Anda akan dapat URL seperti:
```
https://portfolio-dewa.vercel.app
```

### Step 2: Update Google Cloud Console

1. **Login:** https://console.cloud.google.com
2. **APIs & Services → Credentials**
3. **Edit OAuth 2.0 Client ID**

#### Authorized JavaScript origins:
```
https://portfolio-dewa.vercel.app
```

#### Authorized redirect URIs:
```
https://portfolio-dewa.vercel.app
https://portfolio-dewa.vercel.app/pages/login.html
https://portfolio-dewa.vercel.app/pages/register.html
```

4. **Save**

### Step 3: Publishing Status

1. **OAuth consent screen**
2. **Status:** Ubah ke **"In Production"** (jika belum)
3. **Publish app**

---

## 🎨 Custom Domain (Optional)

### Vercel Subdomain (FREE):
```
portfolio-dewa.vercel.app (auto)
```

### Custom Domain Sendiri:

1. **Vercel Dashboard → Project → Settings → Domains**
2. **Add Domain:** `www.yourname.com`
3. **Update DNS** di domain provider:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
4. **Tunggu propagasi** (5-60 menit)
5. **Auto SSL** akan aktif otomatis

---

## 📁 File yang Perlu Dibuat: `vercel.json` (Optional)

Buat file `vercel.json` di root project untuk konfigurasi:

```json
{
  "version": 2,
  "cleanUrls": true,
  "trailingSlash": false,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "SAMEORIGIN"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**Fungsi:**
- Clean URLs
- Security headers
- SPA routing (jika diperlukan)

---

## 🔄 Auto Deploy (Git Push = Auto Update)

Setelah deploy pertama kali via GitHub:

```bash
# Buat perubahan pada code
# Edit file apapun...

# Stage changes
git add .

# Commit
git commit -m "Update portfolio content"

# Push to GitHub
git push

# ✨ Vercel akan auto deploy dalam 1-2 menit!
```

Setiap kali Anda push ke GitHub, Vercel otomatis deploy ulang! 🎉

---

## 📊 Monitoring & Analytics

### Vercel Dashboard:
- **Deployment History:** Lihat semua deploy
- **Analytics:** Traffic, performance
- **Logs:** Debug jika ada error
- **Web Vitals:** Core Web Vitals score

### Speed Insights (Built-in):
```
https://vercel.com/dashboard/analytics
```

---

## ⚡ Optimasi untuk Vercel

### 1. Compress Images (Recommended)

```bash
# Install imagemin (optional)
npm install -g imagemin-cli

# Compress images
imagemin images/* --out-dir=images
```

### 2. Video Optimization

Untuk video besar, pertimbangkan:
- Upload ke YouTube/Vimeo → Embed
- Atau gunakan Cloudinary/Uploadcare

### 3. Edge Functions (Advanced)

Jika ingin backend nanti, Vercel support:
- Serverless Functions (Node.js, Python, Go)
- Edge Functions (super fast)

---

## 🆚 Perbandingan: Vercel vs Arenahost

### Kapan Pakai Vercel:
- ✅ Static website (HTML/CSS/JS)
- ✅ React, Next.js, Vue, Svelte
- ✅ Ingin gratis
- ✅ Ingin auto deployment
- ✅ Butuh performance terbaik
- ✅ Tidak butuh PHP/MySQL

### Kapan Pakai Arenahost:
- ✅ Butuh PHP backend
- ✅ Butuh MySQL database
- ✅ Butuh cPanel control
- ✅ Butuh email hosting
- ✅ Sudah punya domain

### Solusi Hybrid (Best of Both):
```
Frontend → Vercel (portfolio)
Backend → Arenahost atau Firebase/Supabase
```

---

## 🐛 Troubleshooting

### Error: "Failed to deploy"
- Check file structure (index.html harus di root)
- Check file permissions
- Check `.gitignore` (pastikan tidak mengignore file penting)

### Google OAuth Error setelah deploy:
1. Check HTTPS aktif (Vercel auto HTTPS)
2. Update Authorized Origins di Google Console
3. Clear browser cache
4. Check OAuth app status = "In Production"

### Images/Videos tidak muncul:
1. Check file path (case-sensitive!)
2. Check file sudah di-push ke GitHub
3. Check file size (Vercel limit: 100MB per file)

### Deploy lambat:
- Vercel gratis ada rate limit
- Video besar? Upload ke CDN eksternal
- Compress assets

---

## ✅ Checklist Deploy Vercel

- [ ] Git terinstall
- [ ] GitHub account sudah dibuat
- [ ] Vercel account sudah dibuat (login via GitHub)
- [ ] Repository GitHub sudah dibuat
- [ ] Code sudah di-push ke GitHub
- [ ] Project sudah di-import ke Vercel
- [ ] Deploy berhasil (dapat URL .vercel.app)
- [ ] Google OAuth authorized origins sudah diupdate
- [ ] OAuth app status = "In Production"
- [ ] Testing di Vercel URL:
  - [ ] Login manual works
  - [ ] Register manual works
  - [ ] Google Sign-In works
  - [ ] Welcome page animation works
  - [ ] Portfolio accessible
  - [ ] Mobile responsive
  - [ ] Logout works
- [ ] (Optional) Custom domain sudah ditambahkan

---

## 🎉 Selamat!

Portfolio Anda sudah LIVE di Vercel! 🚀

**Keuntungan:**
- ✅ Gratis selamanya
- ✅ HTTPS otomatis
- ✅ Global CDN
- ✅ Auto deployment
- ✅ Analytics built-in

**Share URL:**
```
https://portfolio-dewa.vercel.app
```

---

## 📚 Resources

- **Vercel Docs:** https://vercel.com/docs
- **Vercel CLI:** https://vercel.com/docs/cli
- **Vercel GitHub:** https://github.com/vercel/vercel
- **Community:** https://github.com/vercel/vercel/discussions

---

**Dibuat dengan ❤️ untuk Portfolio Dewa Satria**
*Deploy mudah, gratis, dan cepat dengan Vercel!*
