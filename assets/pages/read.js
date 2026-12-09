/* Read page: highlight the table-of-contents entry for the section in view. */
    (function () {
      const links = Array.from(document.querySelectorAll('.toc a'));
      const sections = links.map(a => document.querySelector(a.getAttribute('href')));
      if (!('IntersectionObserver' in window)) return;
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
          }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      sections.forEach(s => s && obs.observe(s));
    })();
  

/* Read page figures: <div class="fig" data-fig="name"></div>, specs in data/figures.js (window.FIGURES). */
(function () {
  const figs = window.FIGURES || {};
  document.querySelectorAll('[data-fig]').forEach(el => {
    const spec = figs[el.getAttribute('data-fig')];
    if (spec) el.innerHTML = Study.renderChart(spec);
    else el.textContent = 'Missing figure: ' + el.getAttribute('data-fig');
  });
})();

/* Math on the Read page: \( inline \) and \[ display \] LaTeX, rendered by KaTeX after the figures. */
(function () {
  if (window.renderMathInElement) {
    window.renderMathInElement(document.querySelector('main') || document.body, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false
    });
  }
})();
