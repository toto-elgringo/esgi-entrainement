export function creerTheme({ bouton, stockage }) {
  function appliquer() {
    const clair = stockage.theme() === 'clair';
    if (clair) document.documentElement.dataset.theme = 'clair';
    else delete document.documentElement.dataset.theme;
    const libelle = clair ? 'Passer en mode sombre' : 'Passer en mode clair';
    bouton.textContent = clair ? '☾' : '☀';
    bouton.title = libelle;
    bouton.setAttribute('aria-label', libelle);
  }

  bouton.addEventListener('click', () => {
    stockage.choisirTheme(stockage.theme() === 'clair' ? 'sombre' : 'clair');
    appliquer();
  });

  return { appliquer };
}

export function creerMenuLateral({ menu, bouton, contenu, stockage, ecranEtroit }) {
  const visible = () => document.body.classList.contains('menu-visible');

  function appliquer() {
    const range = stockage.menuRange();
    const ouvertSurTelephone = ecranEtroit.matches && visible();
    document.body.classList.toggle('menu-range', range);
    bouton.setAttribute('aria-expanded', String(ecranEtroit.matches ? visible() : !range));
    contenu.inert = ouvertSurTelephone || (ecranEtroit.matches && document.body.classList.contains('fiches-visibles'));
  }

  function fermerSurTelephone() {
    if (!visible()) return false;
    document.body.classList.remove('menu-visible');
    appliquer();
    return true;
  }

  function basculer() {
    if (ecranEtroit.matches) document.body.classList.toggle('menu-visible');
    else stockage.rangerMenu(!stockage.menuRange());
    appliquer();
    if (ecranEtroit.matches && visible()) (menu.querySelector('[aria-current="page"]') ?? menu.querySelector('a:not([hidden]), button'))?.focus();
  }

  bouton.addEventListener('click', basculer);
  ecranEtroit.addEventListener('change', appliquer);

  return { appliquer, basculer, fermerSurTelephone };
}
