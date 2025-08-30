const pages = Array.from(document.querySelectorAll('.pagina'));
const navPrev = document.querySelectorAll('.nav-btn.prev');
const navNext = document.querySelectorAll('.nav-btn.next');
let current = 0;

function showPage(idx) {
  pages.forEach((p, i) => p.classList.toggle('active', i === idx));
}

navNext.forEach(btn =>
  btn.addEventListener('click', () => {
    if (current < pages.length - 1) current++;
    showPage(current);
  })
);

navPrev.forEach(btn =>
  btn.addEventListener('click', () => {
    if (current > 0) current--;
    showPage(current);
  })
);

// Teclas izquierda/derecha
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' && current < pages.length - 1) {
    current++;
    showPage(current);
  }
  if (e.key === 'ArrowLeft' && current > 0) {
    current--;
    showPage(current);
  }
});

// Swipe móvil
let startX = null;
document.addEventListener('touchstart', e => {
  if (e.touches.length === 1) startX = e.touches[0].clientX;
});
document.addEventListener('touchend', e => {
  if (startX !== null && e.changedTouches.length === 1) {
    let dx = e.changedTouches[0].clientX - startX;
    if (dx > 80 && current > 0) {
      current--;
      showPage(current);
    } else if (dx < -80 && current < pages.length - 1) {
      current++;
      showPage(current);
    }
    startX = null;
  }
});

showPage(current);