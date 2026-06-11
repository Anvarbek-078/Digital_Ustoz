var questions = [
  {
    q: 'Domain 1 — Hardware. Kompyuterning "miyasi" deb ataladigan qism qaysi?',
    options: ['RAM (Operativ xotira)', 'CPU (Protsessor)', 'Monitor', 'Klaviatura'],
    answer: 1
  },
  {
    q: 'Domain 2 — Software. Operatsion tizimga qaysi biri misol bo\'ladi?',
    options: ['Microsoft Word', 'Google Chrome', 'Windows 11', 'Adobe Photoshop'],
    answer: 2
  },
  {
    q: 'Domain 3 — Networking. Internetda saytlar manzili qaysi ko\'rinishda bo\'ladi?',
    options: ['URL (Uniform Resource Locator)', 'CPU', 'RAM', 'USB'],
    answer: 0
  },
  {
    q: 'Domain 4 — Digital Citizenship. Kuchli parol qaysi xususiyatga ega bo\'lishi kerak?',
    options: ['Faqat 4 ta raqam', 'Ism va tug\'ilgan yil', 'Harf, raqam va maxsus belgilar aralashmasi', '123456'],
    answer: 2
  },
  {
    q: 'Domain 5 — Applications. Jadval (spreadsheet) bilan ishlash uchun qaysi dastur ishlatiladi?',
    options: ['Microsoft Excel', 'Microsoft Word', 'Paint', 'Notepad'],
    answer: 0
  },
  {
    q: 'Domain 6 — Security. Fishing (phishing) hujumi nima?',
    options: ['Kompyuterni tezlashtirish usuli', 'Shaxsiy ma\'lumotlarni aldov yo\'li bilan o\'g\'irlash', 'Internet tezligini oshirish', 'Fayllarni siqish usuli'],
    answer: 1
  },
  {
    q: 'Domain 7 — Cloud Computing. "Bulut" (cloud) xizmati nima?',
    options: ['Ob-havo ma\'lumotlari', 'Internet orqali ma\'lumot saqlash va ishlov berish', 'Kompyuter ekrani', 'Printer turi'],
    answer: 1
  }
];

var form = document.getElementById('quiz-form');
if (form) {
  questions.forEach(function (item, i) {
    var block = document.createElement('div');
    block.className = 'q';
    var html = '<p>' + (i + 1) + '. ' + item.q + '</p>';
    item.options.forEach(function (opt, j) {
      html += '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + opt + '</label>';
    });
    block.innerHTML = html;
    form.appendChild(block);
  });
}

var submitBtn = document.getElementById('submit-quiz');
if (submitBtn) {
  submitBtn.addEventListener('click', function () {
    var score = 0;
    var answered = 0;
    questions.forEach(function (item, i) {
      var sel = document.querySelector('input[name="q' + i + '"]:checked');
      if (sel) {
        answered++;
        if (parseInt(sel.value) === item.answer) score++;
      }
    });
    var res = document.getElementById('result');
    if (answered < questions.length) {
      res.className = 'quiz-result bad';
      res.textContent = 'Iltimos, barcha ' + questions.length + ' ta savolga javob bering.';
      return;
    }
    var pct = Math.round(score / questions.length * 100);
    var ok = pct >= 60;
    res.className = 'quiz-result ' + (ok ? 'ok' : 'bad');
    res.textContent = 'Natijangiz: ' + score + ' / ' + questions.length + ' (' + pct + '%) — ' +
      (ok ? 'Ajoyib! Sertifikatga tayyorgarlik yaxshi yo\'lda.' : 'Yana mashq qiling. Kurslarimiz va kitoblarimiz yordam beradi!');
  });
}
