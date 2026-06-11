document.addEventListener('DOMContentLoaded', function () {
  var cards = document.querySelectorAll('[data-quiz-src]');
  var frame = document.getElementById('quiz-frame');
  var title = document.getElementById('quiz-frame-title');
  var openLink = document.getElementById('quiz-frame-open');

  if (!cards.length || !frame || !title || !openLink) return;

  function setActiveCard(activeCard) {
    cards.forEach(function (card) {
      card.classList.toggle('active', card === activeCard);
    });
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      var src = card.getAttribute('data-quiz-src');
      var quizTitle = card.getAttribute('data-quiz-title') || 'Quiz';
      frame.src = src;
      title.textContent = quizTitle;
      openLink.href = src;
      setActiveCard(card);
    });
  });
});