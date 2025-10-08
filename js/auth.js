// Authentication Management System
class AuthManager {
  constructor() {
    this.USERS_KEY = "portfolio_users";
    this.CURRENT_USER_KEY = "portfolio_current_user";
  }

  // Get all users from localStorage
  getUsers() {
    const users = localStorage.getItem(this.USERS_KEY);
    return users ? JSON.parse(users) : [];
  }

  // Save users to localStorage
  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  // Get current logged-in user
  getCurrentUser() {
    const user = localStorage.getItem(this.CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  // Set current user
  setCurrentUser(user) {
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
  }

  // Clear current user (logout)
  clearCurrentUser() {
    localStorage.removeItem(this.CURRENT_USER_KEY);
  }

  // Check if user is logged in
  isLoggedIn() {
    return this.getCurrentUser() !== null;
  }

  // Register new user
  register(name, email, password) {
    const users = this.getUsers();

    // Check if email already exists
    if (users.find((u) => u.email === email)) {
      return { success: false, message: "Email sudah terdaftar!" };
    }

    // Validate input
    if (!name || !email || !password) {
      return { success: false, message: "Semua field harus diisi!" };
    }

    if (password.length < 6) {
      return { success: false, message: "Password minimal 6 karakter!" };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, message: "Format email tidak valid!" };
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password, // Note: In production, password should be hashed
      registeredAt: new Date().toISOString(),
      loginMethod: "manual", // Track login method
    };

    users.push(newUser);
    this.saveUsers(users);

    return { success: true, message: "Registrasi berhasil!" };
  }

  // Register/Login with Google
  registerOrLoginWithGoogle(googleUser) {
    const users = this.getUsers();
    const { email, name, picture, sub: googleId } = googleUser;

    // Check if user already exists
    let user = users.find((u) => u.email === email);

    if (user) {
      // User exists, just login
      const { password: _, ...userWithoutPassword } = user;
      this.setCurrentUser(userWithoutPassword);
      return {
        success: true,
        message: "Login dengan Google berhasil!",
        user: userWithoutPassword,
        isNewUser: false,
      };
    } else {
      // New user, register with Google
      const newUser = {
        id: Date.now(),
        name,
        email,
        googleId,
        picture,
        registeredAt: new Date().toISOString(),
        loginMethod: "google",
      };

      users.push(newUser);
      this.saveUsers(users);
      this.setCurrentUser(newUser);

      return {
        success: true,
        message: "Registrasi dengan Google berhasil!",
        user: newUser,
        isNewUser: true,
      };
    }
  }

  // Login user
  login(email, password) {
    const users = this.getUsers();

    // Validate input
    if (!email || !password) {
      return { success: false, message: "Email dan password harus diisi!" };
    }

    // Find user
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return { success: false, message: "Email atau password salah!" };
    }

    // Set current user (don't save password)
    const { password: _, ...userWithoutPassword } = user;
    this.setCurrentUser(userWithoutPassword);

    return {
      success: true,
      message: "Login berhasil!",
      user: userWithoutPassword,
    };
  }

  // Logout user
  logout() {
    this.clearCurrentUser();
    window.location.href = "../index.html";
  }
}

// Initialize Auth Manager
const auth = new AuthManager();

// Theme Management - Dark Mode as Default
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark"; // Default dark mode
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");

  if (savedTheme === "light") {
    body.classList.add("light-mode");
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
  } else {
    // Dark mode (default)
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("light-mode");
      const isLight = body.classList.contains("light-mode");
      localStorage.setItem("theme", isLight ? "light" : "dark");
      themeToggle.innerHTML = isLight
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';
    });
  }
}

// Show error message
function showError(message) {
  const errorDiv = document.getElementById("error-message");
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.classList.add("show");
    setTimeout(() => {
      errorDiv.classList.remove("show");
    }, 5000);
  }
}

// Show success message
function showSuccess(message) {
  const successDiv = document.getElementById("success-message");
  if (successDiv) {
    successDiv.textContent = message;
    successDiv.classList.add("show");
    setTimeout(() => {
      successDiv.classList.remove("show");
    }, 3000);
  }
}

// ============================================
// GOOGLE OAUTH FUNCTIONS (Updated - Working Version)
// ============================================

// Decode JWT token from Google
function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Error parsing JWT:", e);
    return null;
  }
}

// Handle Google Login Response (for login.html)
function handleGoogleLoginResponse(response) {
  const userData = parseJwt(response.credential);

  if (!userData) {
    showError("Gagal memproses data Google. Silakan coba lagi.");
    return;
  }

  const googleUser = {
    email: userData.email,
    name: userData.name,
    picture: userData.picture,
    sub: userData.sub,
  };

  const result = auth.registerOrLoginWithGoogle(googleUser);

  if (result.success) {
    showSuccess(result.message);
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 1000);
  } else {
    showError(result.message);
  }
}

// Handle Google Register Response (for register.html)
function handleGoogleRegisterResponse(response) {
  const userData = parseJwt(response.credential);

  if (!userData) {
    showError("Gagal memproses data Google. Silakan coba lagi.");
    return;
  }

  const googleUser = {
    email: userData.email,
    name: userData.name,
    picture: userData.picture,
    sub: userData.sub,
  };

  const result = auth.registerOrLoginWithGoogle(googleUser);

  if (result.success) {
    showSuccess(result.message);
    setTimeout(() => {
      window.location.href = "welcome.html";
    }, 1000);
  } else {
    showError(result.message);
  }
}

// Legacy function - keep for backward compatibility
function handleGoogleCredentialResponse(response) {
  handleGoogleLoginResponse(response);
}

// Initialize Google Sign-In (Legacy - not needed with rendered button)
function initGoogleSignIn() {
  // Check if config is loaded and CLIENT_ID is set
  if (typeof GOOGLE_CONFIG === "undefined") {
    console.error("Google config not loaded");
    return;
  }

  if (!GOOGLE_CONFIG.isConfigured()) {
    console.warn(
      "Google OAuth Client ID not configured. Google Sign-In disabled."
    );
    // Disable Google buttons
    const googleBtns = document.querySelectorAll(
      "#google-login-btn, #google-register-btn"
    );
    googleBtns.forEach((btn) => {
      if (btn) {
        btn.disabled = true;
        btn.style.opacity = "0.5";
        btn.title = "Google Sign-In belum dikonfigurasi";
      }
    });
    return;
  }

  // Initialize Google Identity Services
  if (typeof google !== "undefined" && google.accounts && google.accounts.id) {
    google.accounts.id.initialize({
      client_id: GOOGLE_CONFIG.CLIENT_ID,
      callback: handleGoogleCredentialResponse,
      auto_select: false,
      cancel_on_tap_outside: true,
    });

    // Handle login button click
    const loginBtn = document.getElementById("google-login-btn");
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        google.accounts.id.prompt();
      });
    }

    // Handle register button click
    const registerBtn = document.getElementById("google-register-btn");
    if (registerBtn) {
      registerBtn.addEventListener("click", () => {
        google.accounts.id.prompt();
      });
    }
  } else {
    console.error("Google Identity Services not loaded");
  }
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  initTheme();

  // Initialize Google Sign-In with delay to ensure Google library is loaded
  setTimeout(() => {
    initGoogleSignIn();
  }, 500);

  // Login Form Handler
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;

      const result = auth.login(email, password);

      if (result.success) {
        showSuccess(result.message);
        setTimeout(() => {
          window.location.href = "welcome.html";
        }, 1000);
      } else {
        showError(result.message);
      }
    });
  }

  // Register Form Handler
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (password !== confirmPassword) {
        showError("Password dan konfirmasi password tidak cocok!");
        return;
      }

      const result = auth.register(name, email, password);

      if (result.success) {
        showSuccess(result.message);
        setTimeout(() => {
          window.location.href = "login.html";
        }, 1500);
      } else {
        showError(result.message);
      }
    });
  }

  // Welcome Page - Load User Data
  const userNameDisplay = document.getElementById("user-name");
  const userEmailDisplay = document.getElementById("user-email");
  const userRegisteredDisplay = document.getElementById("user-registered");

  if (userNameDisplay) {
    const currentUser = auth.getCurrentUser();

    if (!currentUser) {
      // Redirect to login if not logged in (double check)
      window.location.href = "login.html";
      return; // Stop execution
    } else {
      userNameDisplay.textContent = currentUser.name;
      if (userEmailDisplay) userEmailDisplay.textContent = currentUser.email;
      if (userRegisteredDisplay) {
        const date = new Date(currentUser.registeredAt);
        userRegisteredDisplay.textContent = date.toLocaleDateString("id-ID", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      }
    }
  }

  // Logout Button Handler
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Apakah Anda yakin ingin keluar?")) {
        auth.logout();
      }
    });
  }
});
