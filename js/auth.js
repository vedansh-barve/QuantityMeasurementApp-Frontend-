const API_BASE = "http://localhost:8080";

// ── Tab Switching ──
function switchTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const loginTab = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');

  document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
  document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));

  document.querySelectorAll('.password-wrapper input').forEach(input => input.type = 'password');

  if (tab === 'login') {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
  } else {
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
  }
}

// ── Password Toggle ──
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';

  btn.innerHTML = isHidden
    ? '<svg class="eye-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/></svg>'
    : '<svg class="eye-icon" viewBox="0 0 24 24"><line x1="1" y1="1" x2="23" y2="23"/></svg>';
}

// ── Helpers ──
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^\d{10}$/.test(phone);
}

function showError(id, msg) {
  const el = document.getElementById(id + 'Error');
  const input = document.getElementById(id);
  if (el) el.textContent = msg;
  if (input) input.classList.add('input-error');
}

function clearErrors(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id + 'Error');
    const input = document.getElementById(id);
    if (el) el.textContent = '';
    if (input) input.classList.remove('input-error');
  });
}

// ── Signup (Validation + API) ──
async function handleSignup(e) {
  e.preventDefault();

  const fields = ['fullName', 'signupEmail', 'signupPassword', 'confirmPassword', 'mobile'];
  clearErrors(fields);

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const mobile = document.getElementById('mobile').value.trim();

  let valid = true;

  if (!fullName) {
    showError('fullName', 'Full name is required');
    valid = false;
  }

  if (!email || !validateEmail(email)) {
    showError('signupEmail', 'Enter valid email');
    valid = false;
  }

  if (!password || password.length < 6) {
    showError('signupPassword', 'Min 6 characters required');
    valid = false;
  }

  if (password !== confirmPassword) {
    showError('confirmPassword', 'Passwords do not match');
    valid = false;
  }

  if (!validatePhone(mobile)) {
    showError('mobile', 'Enter valid 10-digit number');
    valid = false;
  }

  if (!valid) return;

  // API CALL
  try {
    const response = await fetch(`${API_BASE}/auth/user/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: fullName,
        email: email,
        password: password,
        role: "USER"
      })
    });

    const result = await response.json();

    if (!response.ok) throw new Error(result.message);

    alert("Signup successful!");
    switchTab('login');

  } catch (error) {
    alert("Signup failed: " + error.message);
  }
}

// ── Login (Validation + API + Redirect) ──
async function handleLogin(e) {
  e.preventDefault();

  const fields = ['loginEmail', 'loginPassword'];
  clearErrors(fields);

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  let valid = true;

  if (!validateEmail(email)) {
    showError('loginEmail', 'Enter valid email');
    valid = false;
  }

  if (!password) {
    showError('loginPassword', 'Password required');
    valid = false;
  }

  if (!valid) return;

  try {
    const response = await fetch(`${API_BASE}/auth/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();

    if (!response.ok) throw new Error(result.message);

    if (result.token) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("userEmail", email);

      window.location.href = "html/dashboard.html";
    } else {
      throw new Error("Token not received");
    }

  } catch (error) {
    alert("Login failed: " + error.message);
  }
}