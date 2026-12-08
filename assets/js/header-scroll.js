(() => {
  const header = document.querySelector('.site-header');
  const nav = header?.querySelector('.site-nav');
  if (!nav) return;

  const mobileViewport = window.matchMedia('(max-width: 600px)');
  const scroller = document.scrollingElement;
  let pinDistance = 0;
  let maxHiddenHeight = 0;
  let maxScrollY = 0;
  let previousPinnedY = 0;
  let hiddenHeight = 0;

  function pinnedScrollY() {
    return Math.max(0, Math.min(window.scrollY, maxScrollY) - pinDistance);
  }

  function setHiddenHeight(height) {
    const nextHeight = Math.max(0, Math.min(height, maxHiddenHeight));
    if (nextHeight === hiddenHeight) return;

    hiddenHeight = nextHeight;
    header.style.setProperty('--header-scroll-offset', `${-hiddenHeight}px`);
  }

  function measureLayout() {
    const hiddenFraction = maxHiddenHeight ? hiddenHeight / maxHiddenHeight : 0;
    const headerBounds = header.getBoundingClientRect();
    const revealTop = mobileViewport.matches ? nav.getBoundingClientRect().top : headerBounds.top;
    pinDistance = revealTop - headerBounds.top;
    maxHiddenHeight = headerBounds.bottom - revealTop;
    maxScrollY = scroller.scrollHeight - scroller.clientHeight;

    header.style.setProperty('--header-scroll-top', `${-pinDistance}px`);
    document.documentElement.style.setProperty('--header-scroll-height', `${maxHiddenHeight}px`);
    previousPinnedY = pinnedScrollY();
    setHiddenHeight(Math.min(hiddenFraction * maxHiddenHeight, previousPinnedY));
  }

  measureLayout();
  setHiddenHeight(previousPinnedY);
  header.setAttribute('data-scroll-header', '');

  const resizeObserver = new ResizeObserver(measureLayout);
  resizeObserver.observe(header);
  resizeObserver.observe(document.body);
  window.addEventListener('resize', measureLayout, { passive: true });
  window.addEventListener('scroll', () => {
    const currentPinnedY = pinnedScrollY();
    setHiddenHeight(hiddenHeight + currentPinnedY - previousPinnedY);
    previousPinnedY = currentPinnedY;
  }, { passive: true });
})();
