const track   = document.getElementById('track');
const prev    = document.getElementById('prev');
const next    = document.getElementById('next');
const dotsDiv = document.getElementById('dots');

const cards = document.querySelectorAll('.card');
const total = cards.length;
let current = 0;
let timer;

// Build dots
cards.forEach((_, i) => {
  const d = document.createElement('button');
  d.classList.add('dot');
  if (i === 0) d.classList.add('active');
  d.addEventListener('click', () => { goTo(i); resetTimer(); });
  dotsDiv.appendChild(d);
});

const dots = document.querySelectorAll('.dot');

function goTo(n) {
  if (n < 0) n = total - 1;
  if (n >= total) n = 0;
  current = n;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

prev.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
next.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

function startTimer() { timer = setInterval(() => goTo(current + 1), 4000); }
function resetTimer()  { clearInterval(timer); startTimer(); }

startTimer();

// Pause on hover
const wrapper = document.querySelector('.carousel-wrapper');
wrapper.addEventListener('mouseenter', () => clearInterval(timer));
wrapper.addEventListener('mouseleave', startTimer);

// Swipe support
let tx = 0;
wrapper.addEventListener('touchstart', e => { tx = e.changedTouches[0].screenX; }, { passive: true });
wrapper.addEventListener('touchend',   e => {
  const diff = tx - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 40) { goTo(current + (diff > 0 ? 1 : -1)); resetTimer(); }
}, { passive: true });