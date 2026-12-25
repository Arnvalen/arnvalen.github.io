// Agrandit une image de galerie sur place. Un clic, la croix ou Échap la referme. Sans JavaScript, le lien ouvre le fichier.
const d = document.createElement('dialog'), i = new Image(), b = document.createElement('button');
const en = document.documentElement.lang === 'en';
d.className = 'grand'; d.setAttribute('aria-label', en ? 'Enlarged image' : 'Image agrandie');
b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', en ? 'Close' : 'Fermer');
d.append(b, i); document.body.append(d);
d.addEventListener('click', () => d.close());
for (const a of document.querySelectorAll('.gal figure a, .txt figure a')) a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || !d.showModal) return;
  const v = a.querySelector('img'); e.preventDefault();
  i.width = v.getAttribute('width'); i.height = v.getAttribute('height'); i.alt = v.alt; i.src = a.href;
  i.className = i.width > i.height ? 'large' : ''; d.showModal();
  d.scrollLeft = (d.scrollWidth - d.clientWidth) / 2;  // sur téléphone, l'image dépasse et se fait glisser du doigt
});
// Vidéos en boucle : arrêtées si le système demande moins d'animations.
if (matchMedia('(prefers-reduced-motion: reduce)').matches) for (const v of document.querySelectorAll('.gal video')) { v.autoplay = false; v.pause(); }
