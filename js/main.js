// Mobil menyu (barcha sahifalarda inline onclick bilan ham ishlaydi)

// FAQ accordion
document.querySelectorAll('.faq-item .faq-q').forEach(function (q) {
  q.addEventListener('click', function () {
    var item = q.parentElement;
    item.classList.toggle('open');
  });
});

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

// Scroll-reveal animatsiyasi
if ('IntersectionObserver' in window) {
  var revObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); }
    });
  }, {threshold: 0.15});
  document.querySelectorAll('.reveal').forEach(function (el) { revObs.observe(el); });
}
