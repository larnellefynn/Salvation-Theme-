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

  // Background video: always muted autoplay. If the browser blocks it (e.g. iPhone
  // Low Power Mode), the poster frame shows with no play button, and we start it on
  // the visitor's first touch, click, scroll or key press.
  const video = document.querySelector('.video-grid__bg video');
  if (video) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay');
      video.pause();
      video.classList.add('is-playing'); // show the first frame, no motion
    } else {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.controls = false;
      const showWhenPlaying = () => { if (!video.paused) video.classList.add('is-playing'); };
      video.addEventListener('playing', showWhenPlaying);
      video.addEventListener('timeupdate', showWhenPlaying);
      showWhenPlaying();
      const events = ['touchstart', 'pointerdown', 'click', 'scroll', 'keydown'];
      const tryPlay = () => {
        const p = video.play();
        if (p && p.then) {
          p.then(() => events.forEach((e) => window.removeEventListener(e, tryPlay))).catch(() => {});
        }
      };
      events.forEach((e) => window.addEventListener(e, tryPlay, { passive: true }));
      document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });
      if (video.readyState >= 2) tryPlay(); else video.addEventListener('canplay', tryPlay, { once: true });
      tryPlay();
    }
  }
})();
