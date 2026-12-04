const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const topicBand = document.querySelector('.topic-band');
const topicTrack = document.querySelector('.topic-track');
const topicList = document.querySelector('.topic-list');
const topicToggle = document.querySelector('.topic-toggle');
const topicIcon = topicToggle.querySelector('span');
const topicCopy = topicList.cloneNode(true);
topicCopy.setAttribute('aria-hidden', 'true');
topicCopy.removeAttribute('aria-label');
topicCopy.hidden = true;
topicTrack.append(topicCopy);

function updateTopicMotion() {
  const enabled = !reducedMotion.matches;
  topicBand.classList.toggle('is-animated', enabled);
  topicCopy.hidden = !enabled;
  topicToggle.hidden = !enabled;
}

topicToggle.addEventListener('click', () => {
  const paused = topicBand.classList.toggle('is-paused');
  topicToggle.setAttribute('aria-label', paused ? 'Reanudar el movimiento de los temas' : 'Pausar el movimiento de los temas');
  topicIcon.textContent = paused ? '▶' : 'Ⅱ';
});

reducedMotion.addEventListener('change', updateTopicMotion);
updateTopicMotion();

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
