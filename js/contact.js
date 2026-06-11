document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var name = document.getElementById('name').value.trim();
  var message = document.getElementById('message').value.trim();
  var status = document.getElementById('contact-status');

  if (!name || !message) {
    status.className = 'quiz-result bad';
    status.textContent = 'Iltimos, barcha maydonlarni to\'ldiring.';
    return;
  }

  var text = encodeURIComponent('Salom! Mening ismim ' + name + '.\n\n' + message);
  status.className = 'quiz-result ok';
  status.textContent = 'Rahmat, ' + name + '! Telegram ochilmoqda...';
  setTimeout(function () {
    window.open('https://t.me/IC3_masterUz?text=' + text, '_blank');
  }, 600);
});
