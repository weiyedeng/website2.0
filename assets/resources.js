// Keep abstracts readable without JavaScript; enhance with disclosure controls.
document.querySelectorAll('.abstract-toggle').forEach((button) => {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  if (!panel) return;
  const setExpanded = (expanded) => {
    button.setAttribute('aria-expanded', String(expanded));
    button.querySelector('span').textContent = expanded ? '−' : '+';
    panel.hidden = !expanded;
  };
  setExpanded(false);
  button.hidden = false;
  button.addEventListener('click', () => {
    setExpanded(button.getAttribute('aria-expanded') !== 'true');
  });
});
