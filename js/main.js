// Mobil menyu (barcha sahifalarda inline onclick bilan ham ishlaydi)

var THEME_KEY = 'du_theme';

function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null;
  }
}

function setStoredTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {}
}

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    var isDark = theme === 'dark';
    toggle.setAttribute('aria-label', isDark ? 'Kunduzgi rejimga o‘tish' : 'Tungi rejimga o‘tish');
    toggle.innerHTML = isDark ? '<span class="theme-icon">☀</span><span>Kun</span>' : '<span class="theme-icon">🌙</span><span>Tun</span>';
  }
}

function initThemeToggle() {
  var headerInner = document.querySelector('.header-inner');
  if (!headerInner || document.querySelector('.theme-toggle')) return;

  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  button.setAttribute('aria-label', 'Tungi rejimga o‘tish');
  button.innerHTML = '<span class="theme-icon">🌙</span><span>Tun</span>';
  button.addEventListener('click', function () {
    var currentTheme = document.body.getAttribute('data-theme') || 'light';
    var nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setStoredTheme(nextTheme);
    applyTheme(nextTheme);
  });

  var navToggle = document.querySelector('.nav-toggle');
  if (navToggle && navToggle.parentElement === headerInner) {
    headerInner.insertBefore(button, navToggle.nextSibling);
  } else {
    headerInner.appendChild(button);
  }
}

var preferredTheme = getStoredTheme();
if (!preferredTheme) {
  preferredTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
applyTheme(preferredTheme);
document.addEventListener('DOMContentLoaded', initThemeToggle);

// FAQ accordion
document.querySelectorAll('.faq-item .faq-q').forEach(function (q) {
  q.addEventListener('click', function () {
    var item = q.parentElement;
    item.classList.toggle('open');
  });
});

// Animatsion bloklar uchun avtomatik reveal va bosqichli kechikish
function setupStaggeredReveal(selector, staggerStep) {
  var items = document.querySelectorAll(selector);
  items.forEach(function (el, index) {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
    el.style.transitionDelay = ((index % staggerStep) * 80) + 'ms';
  });
}

setupStaggeredReveal('.feature-card, .price-card, .news-card, .review, .faq-item, .contact-info, .contact-form, .quiz, .info-box', 4);

// Statistika sonlarini animatsiya bilan ko'rsatish
function animateCount(el) {
  var target = parseInt(el.getAttribute('data-count'), 10);
  var suffix = el.getAttribute('data-suffix') || '';
  var dur = 1500, start = 0, t0 = null;
  function step(ts) {
    if (!t0) t0 = ts;
    var p = Math.min((ts - t0) / dur, 1);
    el.textContent = Math.floor(p * target).toLocaleString('ru-RU') + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

var statSection = document.querySelector('.stats');
if (statSection && 'IntersectionObserver' in window) {
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        statSection.querySelectorAll('.stat-num').forEach(animateCount);
        obs.disconnect();
      }
    });
  }, {threshold: 0.4});
  obs.observe(statSection);
}

// Tepaga qaytish tugmasi
var toTop = document.getElementById('to-top');
if (toTop) {
  window.addEventListener('scroll', function () {
    toTop.classList.toggle('show', window.scrollY > 400);
  });
  toTop.addEventListener('click', function () {
    window.scrollTo({top: 0, behavior: 'smooth'});
  });
}

// Login holatiga qarab auth linkni kirish yoki chiqishga aylantirish
function getCurrentAuthUser() {
  try {
    var raw = localStorage.getItem('du_current_user');
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function logoutUser() {
  localStorage.removeItem('du_current_user');
  window.location.href = 'index.html';
}

var authLink = document.querySelector('.main-nav .auth-link');
var currentAuthUser = getCurrentAuthUser();
if (authLink && currentAuthUser) {
  authLink.textContent = 'Chiqish';
  authLink.href = '#';
  authLink.addEventListener('click', function (event) {
    event.preventDefault();
    logoutUser();
  });
}

function initNavDropdowns() {
  var dropdowns = document.querySelectorAll('.nav-dropdown');
  dropdowns.forEach(function (dropdown) {
    var toggle = dropdown.querySelector('.nav-dropdown-toggle');
    var menu = dropdown.querySelector('.nav-dropdown-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var isOpen = dropdown.classList.contains('open');
      dropdowns.forEach(function (item) {
        item.classList.remove('open');
        var itemToggle = item.querySelector('.nav-dropdown-toggle');
        if (itemToggle) itemToggle.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        dropdown.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        dropdown.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  });

  document.addEventListener('click', function (event) {
    dropdowns.forEach(function (dropdown) {
      var toggle = dropdown.querySelector('.nav-dropdown-toggle');
      if (!dropdown.contains(event.target) && toggle) {
        dropdown.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

initNavDropdowns();

// Scroll-reveal animatsiyasi
if ('IntersectionObserver' in window) {
  var revObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); }
    });
  }, {threshold: 0.15});
  document.querySelectorAll('.reveal').forEach(function (el) { revObs.observe(el); });
}
