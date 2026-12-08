(() => {
  const setExternalLinkTarget = (link) => {
    if (link.protocol !== 'http:' && link.protocol !== 'https:') return;
    if (link.host === window.location.host) return;

    link.target = '_blank';
    link.relList.add('noopener');
  };

  for (const link of document.querySelectorAll('a[href]')) {
    setExternalLinkTarget(link);
  }

  // Handle links added after the page loads, including by embeds.
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (link) setExternalLinkTarget(link);
  }, true);
})();
