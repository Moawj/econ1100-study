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
  
