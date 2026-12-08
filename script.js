// ==== НАСТРОЙКИ (тут меняется дата) ====
const START_DATE = new Date(2026, 0, 30); // 30 января 2026 (месяц 0 = январь)
// ========================================

let currentSlide = 1;

// Переход между секциями
function nextSlide(num) {
  const current = document.querySelector('.slide.active');
  if (current) current.classList.remove('active');
  document.getElementById('slide' + num).classList.add('active');
  currentSlide = num;

  // Запускаем анимации при показе нужного слайда
  if (num === 3) {
    animateCounter();
  }
}

// ==== ПРОВЕРКА ПИН-КОДА ====
function checkPin() {
  const day = parseInt(document.getElementById('day').value);
  const month = parseInt(document.getElementById('month').value);
  const year = parseInt(document.getElementById('year').value);
  const errorMsg = document.getElementById('errorMsg');

  // Ожидаем: 30.01.2026
  if (day === 30 && month === 1 && year === 2026) {
    errorMsg.textContent = '';
    buildCalendar();
    nextSlide(2);
  } else {
    errorMsg.textContent = 'Попробуй ещё раз 💔';
    // Тряска для драматизма
    document.querySelector('.pin-container').animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-10px)' },
        { transform: 'translateX(10px)' },
        { transform: 'translateX(-10px)' },
        { transform: 'translateX(0)' }
      ],
      { duration: 400 }
    );
  }
}

// ==== КАЛЕНДАРЬ ЯНВАРЯ 2026 ====
function buildCalendar() {
  const cal = document.getElementById('calendar');
  cal.innerHTML = '';

  const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  dayNames.forEach(name => {
    const el = document.createElement('div');
    el.className = 'day-name';
    el.textContent = name;
    cal.appendChild(el);
  });

  // Январь 2026: 1 января — четверг. В сетке Пн-первый -> 3 пустые ячейки
  const emptyCells = 3;
  for (let i = 0; i < emptyCells; i++) {
    const el = document.createElement('div');
    el.className = 'day';
    cal.appendChild(el);
  }

  // 31 день в январе
  for (let d = 1; d <= 31; d++) {
    const el = document.createElement('div');
    el.className = 'day';
    if (d === 30) el.classList.add('heart-day');
    el.textContent = d;
    cal.appendChild(el);
  }
}

// ==== СЧЁТЧИК ДНЕЙ ====
function getDaysTogether() {
  const now = new Date();
  const diffMs = now - START_DATE;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return diffDays >= 0 ? diffDays : 0;
}

function animateCounter() {
  const target = getDaysTogether();
  const counterEl = document.getElementById('counter');
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 60)); // ~60 шагов

  counterEl.textContent = '0';

  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    counterEl.textContent = current;
  }, 25);
}

// ==== ИГРА-ЗАМОК ====
function checkLock() {
  const val = parseInt(document.getElementById('lockInput').value);
  const err = document.getElementById('lockError');
  const realDays = getDaysTogether();

  if (val === realDays) {
    err.textContent = 'Правильно! Открываем... 🔓';
    err.style.color = '#2a9d8f';
    const btn = document.getElementById('lockNextBtn');
    btn.classList.remove('hidden');
    btn.classList.add('show');
  } else {
    err.textContent = 'Не то число, попробуй ещё раз 😊';
    err.style.color = '#e63946';
    document.getElementById('lockInput').animate(
      [
        { transform: 'translateX(0)' },
        { transform: 'translateX(-10px)' },
        { transform: 'translateX(10px)' },
        { transform: 'translateX(-10px)' },
        { transform: 'translateX(0)' }
      ],
      { duration: 400 }
    );
  }
}

// Enter для удобства
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    if (currentSlide === 1) checkPin();
    else if (currentSlide === 4) checkLock();
  }
});

const originalNextSlide = nextSlide;
nextSlide = function(num) {
  originalNextSlide(num);
  const timecodeBtn = document.querySelector('.timecode-btn');
  if (timecodeBtn) {
    if (num === 5) timecodeBtn.classList.add('visible');
    else timecodeBtn.classList.remove('visible');
  }
};