const header = document.querySelector('.site-header');
const visual = document.querySelector('.hero-visual');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const compactScreen = window.matchMedia('(max-width: 635px)');
let frame = 0;

function updateHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
}

updateHeaderHeight();
if ('ResizeObserver' in window) new ResizeObserver(updateHeaderHeight).observe(header);

function updateScroll() {
  frame = 0;
  header.classList.toggle('is-scrolled', window.scrollY > 16);

  const progress = Math.min(1, Math.max(0, window.scrollY / 520));
  const intensity = reducedMotion.matches ? 0 : compactScreen.matches ? .4 : 1;
  visual.style.setProperty('--photo-shift', `${progress * intensity * 10}px`);
}

function scheduleScrollUpdate() {
  if (!frame) frame = window.requestAnimationFrame(updateScroll);
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('pageshow', scheduleScrollUpdate);
reducedMotion.addEventListener('change', scheduleScrollUpdate);
compactScreen.addEventListener('change', scheduleScrollUpdate);
updateScroll();

if ('IntersectionObserver' in window) {
  const entrance = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        if (!reducedMotion.matches) entry.target.classList.add('has-entered');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .14 });

  document.querySelectorAll('[data-reveal]').forEach(element => entrance.observe(element));
}
