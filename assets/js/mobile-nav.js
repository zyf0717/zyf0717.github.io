(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const mobileViewport = window.matchMedia('(max-width: 600px)');
  let headerHeight = header.offsetHeight;
  let previousY = 0;

  function syncViewport() {
    if (mobileViewport.matches) {
      previousY = Math.max(0, window.scrollY);
      header.dataset.mobileNav = previousY > headerHeight ? 'hidden' : 'visible';
    } else {
      delete header.dataset.mobileNav;
    }
  }

  new ResizeObserver(() => {
    headerHeight = header.offsetHeight;
  }).observe(header);

  mobileViewport.addEventListener('change', syncViewport);
  window.addEventListener('scroll', () => {
    if (!mobileViewport.matches) return;

    const currentY = Math.max(0, window.scrollY);
    if (currentY === previousY) return;

    const state = currentY > headerHeight && currentY > previousY ? 'hidden' : 'visible';
    if (header.dataset.mobileNav !== state) header.dataset.mobileNav = state;
    previousY = currentY;
  }, { passive: true });

  syncViewport();
})();
