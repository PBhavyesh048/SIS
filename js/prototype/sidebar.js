const toggle = document.querySelector('.toggle');
const sections = document.querySelector('#sections');
const small = matchMedia('(max-width:960px)');
function setOpen(open) {
  sections.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.title = open ? 'Collapse project sections' : 'Expand project sections';
}
toggle.addEventListener('click', () => setOpen(sections.hidden));
small.addEventListener('change', () => setOpen(!small.matches));
sections.addEventListener('click', event => {
  if (small.matches && event.target.closest('a')) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && small.matches && !sections.hidden) {
    if (document.querySelector('#relay:not([hidden]) .wide, #relay-dialog[open]')) return;
    setOpen(false);
    toggle.focus();
  }
});
setOpen(!small.matches);
