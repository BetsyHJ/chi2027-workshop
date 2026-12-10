// Mobile menu, header shadow on scroll, active nav link, and scroll-reveal.
(function () {
  document.documentElement.classList.add('js');

  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  // Mobile menu
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }
  });

  // Header line once the page scrolls
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
    return;
  }

  // Highlight the nav link of the section in view
  const links = [...nav.querySelectorAll('a[href^="#"]:not(.nav-cta)')];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) =>
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id)
        );
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((s) => navObserver.observe(s));

  // Fade content in as it scrolls into view
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
})();

// Hero slideshow: each illustration slides up after a few seconds.
// The progress pill doubles as a pause/play button. Off for reduced motion.
(function () {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;
  const slides = [...slider.querySelectorAll('.hero-slide')];
  if (slides.length < 2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const INTERVAL = 5000; // ms each image stays
  const SPEED = 1000;    // ms for the slide transition
  const button = slider.querySelector('.hero-progress');
  const bar = button.querySelector('.hero-progress-bar');
  let current = 0, elapsed = 0, last = null, paused = false, moving = false;

  // Load the other images only after the page itself has loaded
  const loadRest = () => slides.forEach((img) => {
    if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
  });
  if (document.readyState === 'complete') loadRest();
  else window.addEventListener('load', loadRest);

  button.hidden = false;
  button.addEventListener('click', () => {
    paused = !paused;
    button.classList.toggle('is-paused', paused);
    button.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
  });

  function advance() {
    const next = slides[(current + 1) % slides.length];
    if (!next.complete || !next.naturalWidth) return; // wait until it has loaded
    const prev = slides[current];
    moving = true;
    next.classList.remove('is-moving', 'is-leaving');
    void next.offsetWidth; // start the incoming image from below
    prev.classList.add('is-moving', 'is-leaving');
    prev.classList.remove('is-active');
    next.classList.add('is-moving', 'is-active');
    prev.setAttribute('aria-hidden', 'true');
    next.removeAttribute('aria-hidden');
    setTimeout(() => {
      prev.classList.remove('is-moving', 'is-leaving');
      next.classList.remove('is-moving');
      moving = false;
    }, SPEED);
    current = (current + 1) % slides.length;
    elapsed = 0;
  }

  function tick(now) {
    const dt = last === null ? 0 : Math.min(now - last, 100);
    last = now;
    if (!paused && !moving) {
      elapsed = Math.min(elapsed + dt, INTERVAL);
      if (elapsed >= INTERVAL) advance();
    }
    bar.style.width = (elapsed / INTERVAL) * 100 + '%';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
