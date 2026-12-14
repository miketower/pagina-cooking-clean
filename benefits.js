(() => {
  const figures = document.querySelectorAll('.benefit-visual figure');

  document.querySelectorAll('.benefit-list details').forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      figures.forEach(figure => {
        figure.setAttribute('aria-hidden', String(figure.id !== item.dataset.figure));
      });
    });
  });
})();
