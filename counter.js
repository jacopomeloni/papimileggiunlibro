(() => {
  const counter = document.querySelector('.visitor-counter');
  if (!counter) return;

  const isVisible = new URLSearchParams(window.location.search).get('showcounter') === '1';
  counter.classList.toggle('visitor-counter-visible', isVisible);
  counter.setAttribute('aria-hidden', String(!isVisible));
})();
