// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Close the menu after choosing a link
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Hero video: pick one of the three clips at random on each page load.
const hero = document.querySelector('.hero-video');
if (hero) {
  const n = Math.floor(Math.random() * 3) + 1;
  hero.src = `images/hero/hero-${n}.mp4`;
  hero.play().catch(() => {});
}
