const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const nav = document.querySelector('.nav-wrap');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.style.transform = y > lastY && y > 120 ? 'translateY(-100%)' : 'translateY(0)';
  nav.style.transition = 'transform .35s ease';
  lastY = y;
}, { passive: true });
