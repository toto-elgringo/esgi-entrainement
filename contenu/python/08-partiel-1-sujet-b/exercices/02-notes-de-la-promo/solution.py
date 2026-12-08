def _moyenne(etudiant):
    notes = etudiant["notes"]
    return round(sum(notes) / len(notes), 2) if notes else 0.0


def moyennes(promo):
    return {etudiant["nom"]: _moyenne(etudiant) for etudiant in promo}


def par_groupe(promo):
    groupes = {etudiant["groupe"] for etudiant in promo}
    return {groupe: sorted(e["nom"] for e in promo if e["groupe"] == groupe) for groupe in groupes}


def classement(promo):
    tries = sorted(promo, key=lambda e: (-_moyenne(e), e["nom"]))
    return [f"{rang}. {e['nom']} ({_moyenne(e):.2f})" for rang, e in enumerate(tries, start=1)]


def valides(promo, seuil=10):
    return [e["nom"] for e in promo if e["notes"] and all(note >= seuil for note in e["notes"])]


def en_alerte(promo, seuil=5):
    return {e["nom"] for e in promo if any(note < seuil for note in e["notes"])}


if __name__ == "__main__":
    promo = [
        {"nom": "Lina", "groupe": "A", "notes": [14, 16, 12]},
        {"nom": "Tom", "groupe": "B", "notes": [9, 11]},
        {"nom": "Ada", "groupe": "A", "notes": [15, 13, 14]},
        {"nom": "Hugo", "groupe": "B", "notes": []},
        {"nom": "Zoé", "groupe": "C", "notes": [4, 18]},
    ]
    print(moyennes(promo))
    print(par_groupe(promo))
    print(classement(promo))
    print(valides(promo))
    print(en_alerte(promo))
