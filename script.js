
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const menu = document.querySelector(".menu");

  hamburger.addEventListener("click", function () {
    menu.classList.toggle("show");
  });
});
// script.js -- place at end of body (you already have <script src="script.js"></script>)
// Robust hamburger/menu toggle with overlay + keyboard + auto-close on link click.

(function () {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');

  if (!hamburger || !menu) return;

  // make hamburger accessible if not already
  hamburger.setAttribute('role', 'button');
  hamburger.setAttribute('tabindex', '0');
  hamburger.setAttribute('aria-controls', 'menu');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Toggle navigation menu');

  // create overlay element (so you don't need to add markup)
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  function openMenu() {
    menu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  function closeMenu() {
    menu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (menu.classList.contains('open')) closeMenu();
    else openMenu();
  }

  hamburger.addEventListener('click', toggleMenu);
  hamburger.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMenu();
    }
  });

  overlay.addEventListener('click', closeMenu);

  // close when any menu link is clicked (mobile)
  document.querySelectorAll('#menu a').forEach((a) => {
    a.addEventListener('click', () => {
      if (menu.classList.contains('open')) closeMenu();
    });
  });

  // close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
  });

  // Optional: fade-in elements with class "scroll-fade" when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.scroll-fade').forEach((el) => observer.observe(el));
})();
