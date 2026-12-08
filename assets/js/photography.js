(() => {
  const gallery = document.querySelector('.photography-grid');
  const observer = new ResizeObserver(entries => {
    // Apply grid changes after ResizeObserver finishes delivering measurements.
    requestAnimationFrame(() => {
      for (const {target: card, borderBoxSize} of entries) {
        const spacing = parseFloat(getComputedStyle(card).marginBottom);
        card.style.gridRowEnd = `span ${Math.ceil(borderBoxSize[0].blockSize + spacing)}`;
      }
      gallery.classList.add('photography-grid--masonry');
    });
  });

  for (const card of gallery.children) observer.observe(card, {box: 'border-box'});
})();
