(() => {
  const drawer = document.getElementById('MenuDrawer');
  const toggle = document.querySelector('.menu-toggle');
  if (drawer && toggle) {
    const set = (open) => {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) drawer.querySelector('a, button')?.focus(); else toggle.focus();
    };
    toggle.addEventListener('click', () => set(drawer.hidden));
    drawer.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) set(false); });
  }

  // Respect reduced motion: hold the background video on its first frame.
  const video = document.querySelector('.video-grid__bg video');
  if (video && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
  }
})();
