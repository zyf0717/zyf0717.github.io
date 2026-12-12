(() => {
  const frames = [...document.querySelectorAll('iframe.hard51-chart')];
  const syncTheme = frame => {
    const theme = document.documentElement.dataset.theme || 'dark';
    frame.contentWindow.postMessage({hard51Theme: theme}, '*');
  };

  for (const frame of frames) {
    frame.addEventListener('load', () => syncTheme(frame));
    syncTheme(frame);
  }
  document.addEventListener('site-theme-change', () => frames.forEach(syncTheme));

  window.addEventListener('message', ({source, data}) => {
    const height = data?.hard51Height;
    if (!Number.isInteger(height) || height < 1 || height > 3000) return;
    const frame = frames.find(frame => frame.contentWindow === source);
    if (frame && frame.height !== String(height)) frame.height = height;
  });
})();
