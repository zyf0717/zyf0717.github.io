window.addEventListener('load', () => {
  for (const frame of document.querySelectorAll('iframe.hard51-chart')) {
    const chart = frame.contentDocument;
    for (const link of chart.links) {
      link.target = '_blank';
      link.relList.add('noopener');
    }

    // Measure the body so a collapsed leaderboard can shrink below its previous height.
    new ResizeObserver(() => {
      frame.height = Math.ceil(chart.body.getBoundingClientRect().height);
    }).observe(chart.body, {box: 'border-box'});
  }
});
