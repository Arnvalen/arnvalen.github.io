// Statistiques anonymes, en plus des pages vues que count.js (GoatCounter) compte déjà :
// zones « En détail » ouvertes, images agrandies, liens suivis, pages de projet lues jusqu'au bout.
const page = (location.pathname.split('/').pop() || 'accueil').replace('.html', '').replace('index', 'accueil') + (document.documentElement.lang === 'en' ? ' (en)' : '');
const compter = (type, quoi) => window.goatcounter?.count?.({ path: `${type} : ${page}${quoi ? ' : ' + quoi : ''}`, title: document.title, event: true });
for (const d of document.querySelectorAll('details.plus')) d.addEventListener('toggle', () => d.open && compter('détail', d.querySelector('summary b').textContent));
document.addEventListener('click', e => {
  const a = e.target.closest?.('a[href]'); if (!a) return;
  if (/\.webp$/.test(a.pathname)) compter('image', a.pathname.split('/').pop().replace('.webp', ''));
  else if (a.protocol === 'mailto:') compter('lien', 'e-mail');
  else if (a.host !== location.host) compter('lien', a.host + a.pathname);
});
// « Lu » : le lien vers le projet suivant est à l'écran au moins 30 s après l'ouverture, pour écarter un simple saut en bas de page.
const fin = document.querySelector('a.suiv'), debut = Date.now();
if (fin) {
  let vu = false, t;
  const o = new IntersectionObserver(([x]) => {
    clearTimeout(t); if (!x.isIntersecting || vu) return;
    t = setTimeout(() => { vu = true; o.disconnect(); compter('lu'); }, Math.max(0, 30000 - (Date.now() - debut)));
  });
  o.observe(fin);
}
