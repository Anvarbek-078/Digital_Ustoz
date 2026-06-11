(function () {
  var USERS_KEY = 'du_users';
  var CURRENT_USER_KEY = 'du_current_user';

  function readJSON(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function normalizeName(name) {
    return String(name || '').trim().replace(/\s+/g, ' ');
  }

  function getUsers() {
    return readJSON(USERS_KEY, []);
  }

  function saveUsers(users) {
    writeJSON(USERS_KEY, users);
  }

  function getSessionUser() {
    try {
      var value = localStorage.getItem(CURRENT_USER_KEY);
      if (value) {
        return JSON.parse(value);
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  function setSessionUser(user) {
    var serialized = JSON.stringify(user);
    localStorage.setItem(CURRENT_USER_KEY, serialized);
  }

  function clearSessionUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  function sha256(text) {
    var encoder = new TextEncoder();
    return crypto.subtle.digest('SHA-256', encoder.encode(text)).then(function (buffer) {
      var bytes = Array.from(new Uint8Array(buffer));
      return bytes.map(function (byte) {
        return byte.toString(16).padStart(2, '0');
      }).join('');
    });
  }

  function setStatus(node, message, type) {
    if (!node) return;
    node.textContent = message;
    node.className = 'auth-status ' + (type || '');
  }

  function switchTab(tabName) {
    document.querySelectorAll('[data-auth-tab]').forEach(function (button) {
      button.classList.toggle('active', button.getAttribute('data-auth-tab') === tabName);
    });
    document.querySelectorAll('.auth-form').forEach(function (form) {
      form.classList.toggle('active', form.id === tabName + '-form');
    });
  }

  function renderCurrentUser() {
    var card = document.getElementById('auth-current-card');
    if (!card) return;

    var currentUser = getSessionUser();
    if (!currentUser) {
      card.hidden = true;
      card.innerHTML = '';
      return;
    }

    card.hidden = false;
    card.innerHTML =
      '<strong>Hozir tizimga kirgan foydalanuvchi</strong>' +
      '<div>' + currentUser.name + '</div>' +
      '<div>' + currentUser.email + '</div>' +
      '<button type="button" class="btn btn-primary" id="logout-btn" style="margin-top:14px;">Chiqish</button>';

    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        clearSessionUser();
        renderCurrentUser();
        window.location.href = 'index.html';
      });
    }
  }

  async function handleRegister(event) {
    event.preventDefault();

    var nameInput = document.getElementById('register-name');
    var emailInput = document.getElementById('register-email');
    var passwordInput = document.getElementById('register-password');
    var confirmInput = document.getElementById('register-confirm');
    var termsInput = document.getElementById('register-terms');
    var statusNode = document.getElementById('register-status');

    var name = normalizeName(nameInput.value);
    var email = normalizeEmail(emailInput.value);
    var password = String(passwordInput.value || '');
    var confirm = String(confirmInput.value || '');

    if (name.length < 3) {
      setStatus(statusNode, 'Ism familiya kamida 3 ta belgidan iborat bo‘lsin.', 'bad');
      return;
    }
    if (!email || !email.includes('@')) {
      setStatus(statusNode, 'To‘g‘ri email kiriting.', 'bad');
      return;
    }
    if (password.length < 6) {
      setStatus(statusNode, 'Parol kamida 6 ta belgidan iborat bo‘lishi kerak.', 'bad');
      return;
    }
    if (password !== confirm) {
      setStatus(statusNode, 'Parollar bir-biriga mos emas.', 'bad');
      return;
    }
    if (!termsInput.checked) {
      setStatus(statusNode, 'Shartlarga rozilik belgilang.', 'bad');
      return;
    }

    var users = getUsers();
    var existingUser = users.find(function (user) {
      return user.email === email;
    });

    if (existingUser) {
      setStatus(statusNode, 'Bu email avval ro‘yxatdan o‘tgan. Kirish oynasidan foydalaning.', 'bad');
      switchTab('login');
      return;
    }

    var passwordHash = await sha256(password);
    var user = {
      name: name,
      email: email,
      passwordHash: passwordHash,
      createdAt: new Date().toISOString()
    };

    users.push(user);
    saveUsers(users);
    setSessionUser({ name: user.name, email: user.email });
    setStatus(statusNode, 'Ro‘yxatdan o‘tish muvaffaqiyatli. Siz tizimga kirdingiz.', 'ok');
    renderCurrentUser();
    event.target.reset();
    switchTab('login');
    window.setTimeout(function () {
      window.location.href = 'index.html?auth=registered';
    }, 700);
  }

  async function handleLogin(event) {
    event.preventDefault();

    var emailInput = document.getElementById('login-email');
    var passwordInput = document.getElementById('login-password');
    var statusNode = document.getElementById('login-status');

    var email = normalizeEmail(emailInput.value);
    var password = String(passwordInput.value || '');

    if (!email || !password) {
      setStatus(statusNode, 'Email va parolni kiriting.', 'bad');
      return;
    }

    var users = getUsers();
    var user = users.find(function (item) {
      return item.email === email;
    });

    if (!user) {
      setStatus(statusNode, 'Bunday foydalanuvchi topilmadi. Avval ro‘yxatdan o‘ting.', 'bad');
      switchTab('register');
      return;
    }

    var passwordHash = await sha256(password);
    if (user.passwordHash !== passwordHash) {
      setStatus(statusNode, 'Parol noto‘g‘ri.', 'bad');
      return;
    }

    setSessionUser({ name: user.name, email: user.email });
    setStatus(statusNode, 'Xush kelibsiz, ' + user.name + '!', 'ok');
    renderCurrentUser();
    event.target.reset();
    window.setTimeout(function () {
      window.location.href = 'index.html?auth=login';
    }, 650);
  }

  function init() {
    var tabs = document.querySelectorAll('[data-auth-tab]');
    tabs.forEach(function (button) {
      button.addEventListener('click', function () {
        switchTab(button.getAttribute('data-auth-tab'));
      });
    });

    var loginForm = document.getElementById('login-form');
    var registerForm = document.getElementById('register-form');

    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);

    renderCurrentUser();

    var currentUser = getSessionUser();
    if (currentUser) {
      var loginStatus = document.getElementById('login-status');
      if (loginStatus) {
        setStatus(loginStatus, 'Siz allaqachon tizimga kirgansiz.', 'ok');
      }
    }
  }

  window.duAuth = {
    getCurrentUser: getSessionUser,
    logout: function () {
      clearSessionUser();
    }
  };

  document.addEventListener('DOMContentLoaded', init);
})();