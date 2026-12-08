export function texteDeFormule(tex, enBloc = false) {
  const propre = String(tex).trim();
  return enBloc ? `$$${propre}$$` : `$${propre}$`;
}

export function formuleParente(noeud) {
  const element = noeud?.nodeType === 1 ? noeud : noeud?.parentElement;
  if (!element?.closest) return null;
  return element.closest('.katex-display') ?? element.closest('.katex');
}

export function remplacerFormules(racine) {
  let remplacees = 0;
  for (const formule of [...racine.querySelectorAll('.katex')]) {
    const annotation = formule.querySelector('annotation[encoding="application/x-tex"]');
    if (!annotation) continue;
    const parent = formule.parentElement;
    const enBloc = Boolean(parent?.classList?.contains('katex-display'));
    const cible = enBloc ? parent : formule;
    cible.replaceWith(racine.ownerDocument.createTextNode(texteDeFormule(annotation.textContent, enBloc)));
    remplacees += 1;
  }
  return remplacees;
}

function dansUnChampDeSaisie(cible) {
  const element = cible?.nodeType === 1 ? cible : cible?.parentElement;
  return Boolean(element?.closest?.('input, textarea, .CodeMirror'));
}

export function installerCopieFormules(doc = document) {
  doc.addEventListener('copy', (evenement) => {
    if (!evenement.clipboardData || dansUnChampDeSaisie(evenement.target)) return;
    const selection = doc.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) return;

    const plage = selection.getRangeAt(0).cloneRange();
    const debut = formuleParente(plage.startContainer);
    if (debut) plage.setStartBefore(debut);
    const fin = formuleParente(plage.endContainer);
    if (fin) plage.setEndAfter(fin);

    const zone = doc.createElement('div');
    zone.style.cssText = 'position:fixed;left:-99999px;top:0;width:800px;';
    zone.append(plage.cloneContents());
    doc.body.append(zone);
    try {
      if (remplacerFormules(zone) === 0) return;
      evenement.clipboardData.setData('text/plain', zone.innerText);
      evenement.clipboardData.setData('text/html', zone.innerHTML);
      evenement.preventDefault();
    } finally {
      zone.remove();
    }
  });
}
