document.addEventListener('DOMContentLoaded', function () {
  var cards = document.querySelectorAll('[data-quiz-src]');
  var frame = document.getElementById('quiz-frame');
  var title = document.getElementById('quiz-frame-title');
  var openLink = document.getElementById('quiz-frame-open');

  if (!cards.length || !frame || !title || !openLink) return;

  function setActiveCard(activeCard) {
    cards.forEach(function (card) {
      card.classList.toggle('active', card === activeCard);
      card.setAttribute('aria-pressed', card === activeCard ? 'true' : 'false');
      card.setAttribute('aria-current', card === activeCard ? 'true' : 'false');

      var badge = card.querySelector('.quiz-hub-state');
      if (badge) {
        badge.textContent = card === activeCard ? 'Hozir ochilgan' : 'Ochish';
      }
    });
  }

  function updateFrameHeight(src) {
    var isMobile = window.matchMedia('(max-width: 760px)').matches;
    if (isMobile) {
      frame.style.height = src.indexOf('IC3_GS6_Quiz_50.html') !== -1 ? '88vh' : '82vh';
    } else {
      frame.style.height = src.indexOf('IC3_GS6_Quiz_50.html') !== -1 ? '1200px' : '900px';
    }
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      var src = card.getAttribute('data-quiz-src');
      var quizTitle = card.getAttribute('data-quiz-title') || 'Quiz';
      frame.src = src;
      title.textContent = quizTitle;
      openLink.href = src;
      updateFrameHeight(src);
      setActiveCard(card);
      window.setTimeout(function () {
        frame.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    });
  });

  window.addEventListener('resize', function () {
    var activeCard = document.querySelector('.quiz-hub-card.active');
    if (!activeCard) return;
    var src = activeCard.getAttribute('data-quiz-src') || 'domain4_quiz.html';
    updateFrameHeight(src);
  });

  updateFrameHeight(frame.getAttribute('src') || 'domain4_quiz.html');
  var initialCard = document.querySelector('.quiz-hub-card.active');
  if (initialCard) {
    setActiveCard(initialCard);
  }
});