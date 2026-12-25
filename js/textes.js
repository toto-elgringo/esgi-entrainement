export function textesProgression(surServeur) {
  return surServeur
    ? {
      enregistrement: 'Ta progression est enregistrée dans ce navigateur et sur le serveur : tu la retrouves sur tous tes appareils.',
      sauvegarde: 'Toutes les matières dans un seul fichier : une copie à garder, ou à importer plus tard.',
      remiseAZero: 'Effacer toute ta progression (exercices, quiz, réponses, code et chronos) sur TOUS tes appareils ?\nTes notes perso des quiz du jour sont gardées.\nC’est définitif : pour pouvoir revenir en arrière, annule et clique d’abord sur « Tout exporter ».',
      importation: 'Importer cette sauvegarde ?\nSes réponses, codes et notes remplacent les tiens, sur tous tes appareils. Le reste de ta progression est gardé.',
    }
    : {
      enregistrement: 'Ta progression est enregistrée dans ce navigateur.',
      sauvegarde: 'Toutes les matières dans un seul fichier : exporte-le ici, importe-le sur un autre ordinateur ou navigateur.',
      remiseAZero: 'Effacer toute ta progression (exercices, quiz, réponses, code et chronos) dans ce navigateur ?\nTes notes perso des quiz du jour sont gardées.\nC’est définitif : pour pouvoir revenir en arrière, annule et clique d’abord sur « Tout exporter ».',
      importation: 'Remplacer toute ta progression actuelle par celle du fichier ?',
    };
}

export const ERREUR_ENREGISTREMENT = 'Progression non enregistrée sur le serveur : elle est gardée dans ce navigateur et sera renvoyée au prochain changement.';
