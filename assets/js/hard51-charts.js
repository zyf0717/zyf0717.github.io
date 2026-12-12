(() => {
  const frames = new Map();
  window.addEventListener('message', ({source, data}) => {
    const frame = frames.get(source);
    if (frame && Number.isFinite(data?.chartHeight) && data.chartHeight > 0) {
      frame.height = Math.ceil(data.chartHeight);
    }
  });

  function syncTheme(target) {
    target.postMessage({chartTheme: getComputedStyle(document.documentElement).colorScheme}, '*');
  }
  document.addEventListener('site-theme-change', () => {
    for (const target of frames.keys()) syncTheme(target);
  });

  // The sandbox measures its own content and applies themes supported by the chart.
  const chartScript = `
    const themes = document.querySelector('meta[name="color-scheme"]')?.content.split(' ') || [];
    window.addEventListener('message', ({source, data}) => {
      if (source === parent && themes.includes(data?.chartTheme)) {
        document.documentElement.style.colorScheme = data.chartTheme;
      }
    });
    new ResizeObserver(() => {
      parent.postMessage({chartHeight: document.body.getBoundingClientRect().height}, ${JSON.stringify(location.origin)});
    }).observe(document.body, {box: 'border-box'});
  `;

  async function embed(link) {
    const response = await fetch(link.href);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const chart = new DOMParser().parseFromString(await response.text(), 'text/html');
    const frame = document.createElement('iframe');
    frame.className = 'hard51-chart';
    frame.title = link.dataset.chartTitle;
    frame.height = 500;
    frame.sandbox = 'allow-scripts allow-popups allow-popups-to-escape-sandbox';

    const base = chart.createElement('base');
    base.href = link.href;
    base.target = '_blank';
    chart.head.prepend(base);
    const script = chart.createElement('script');
    script.textContent = chartScript;
    chart.body.append(script);
    frame.srcdoc = '<!doctype html>' + chart.documentElement.outerHTML;
    frame.addEventListener('load', () => syncTheme(frame.contentWindow));
    link.replaceWith(frame);
    frames.set(frame.contentWindow, frame);
  }

  for (const link of document.querySelectorAll('a[data-chart-title]')) {
    embed(link).catch(() => link.prepend('Chart unavailable. '));
  }
})();
