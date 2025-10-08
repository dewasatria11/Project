// ============================================
// KONFIGURASI GOOGLE OAUTH
// ============================================
//
// PENTING! Ganti nilai di bawah ini dengan credentials Anda sendiri
//
// Cara mendapatkan Google OAuth Client ID:
// 1. Buka https://console.cloud.google.com/
// 2. Buat project baru atau pilih existing project
// 3. Aktifkan "Google+ API" atau "Google Identity Services"
// 4. Buat OAuth 2.0 Client ID di "Credentials"
// 5. Copy Client ID dan paste di bawah
//
// ============================================

const GOOGLE_CONFIG = {
  // ========== GANTI INI DENGAN CLIENT ID ANDA ==========
  // Format: "1234567890-abcdefghijklmnop.apps.googleusercontent.com"
  CLIENT_ID:
    "200058049483-pn7v50aotndlhrl5c8fitb0d5vhtvkk8.apps.googleusercontent.com",

  // ========== AUTHORIZED JAVASCRIPT ORIGINS ==========
  // Tambahkan di Google Cloud Console:
  //
  // Development:
  // - http://localhost:8000
  // - http://localhost
  // - http://127.0.0.1:8000
  //
  // Production (Arenahost):
  // - https://namadomain.com
  // - https://www.namadomain.com
  //
  // Ganti "namadomain.com" dengan domain Arenahost Anda

  // ========== AUTHORIZED REDIRECT URIs ==========
  // Tambahkan di Google Cloud Console:
  //
  // Development:
  // - http://localhost:8000/pages/login.html
  // - http://localhost:8000/pages/register.html
  //
  // Production (Arenahost):
  // - https://namadomain.com/pages/login.html
  // - https://namadomain.com/pages/register.html
  // - https://www.namadomain.com/pages/login.html
  // - https://www.namadomain.com/pages/register.html

  // Auto-detect environment
  get redirectUri() {
    const isLocalhost =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    if (isLocalhost) {
      return window.location.origin + window.location.pathname;
    }

    // Production URL
    return window.location.origin + window.location.pathname;
  },

  // Check if CLIENT_ID is configured
  isConfigured() {
    return (
      this.CLIENT_ID !== "YOUR_GOOGLE_CLIENT_ID_HERE" &&
      this.CLIENT_ID.length > 0
    );
  },
};

// Export untuk digunakan di file lain
window.GOOGLE_CONFIG = GOOGLE_CONFIG;
