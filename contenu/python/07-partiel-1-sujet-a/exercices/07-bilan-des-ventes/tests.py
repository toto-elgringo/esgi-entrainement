import json
import os
import tempfile

_EXEMPLE = "date,produit,quantite,prix_unitaire\n2026-12-01,café,3,1.5\n2026-12-01,thé,2,2.2\n2026-12-02,café,1,1.5\n2026-12-02,croissant,4,1.1\n"


def _avec_csv(contenu, fonction):
    with tempfile.TemporaryDirectory() as dossier:
        chemin = os.path.join(dossier, "ventes.csv")
        with open(chemin, "w", encoding="utf-8") as f:
            f.write(contenu)
        return fonction(chemin)


def _bilan(contenu):
    with tempfile.TemporaryDirectory() as dossier:
        chemin_csv = os.path.join(dossier, "ventes.csv")
        chemin_json = os.path.join(dossier, "bilan.json")
        with open(chemin_csv, "w", encoding="utf-8") as f:
            f.write(contenu)
        renvoye = exporter_bilan(chemin_csv, chemin_json)
        with open(chemin_json, encoding="utf-8") as f:
            texte = f.read()
        return renvoye, texte


def test_lire_ventes():
    ventes = _avec_csv(_EXEMPLE, lire_ventes)
    assert len(ventes) == 4, "4 ventes dans le fichier (la ligne des titres n'est pas une vente)"
    assert ventes[0] == {"date": "2026-12-01", "produit": "café", "quantite": 3, "prix_unitaire": 1.5}, "première vente avec les bons types"
    assert ventes[3]["produit"] == "croissant", "les ventes gardent l'ordre du fichier"


def test_lire_ventes_types():
    vente = _avec_csv(_EXEMPLE, lire_ventes)[1]
    assert type(vente["quantite"]) is int, "quantite doit être un int, pas un texte"
    assert type(vente["prix_unitaire"]) is float, "prix_unitaire doit être un float, pas un texte"


def test_lire_ventes_lignes_vides_et_guillemets():
    contenu = 'date,produit,quantite,prix_unitaire\n\n2026-12-03,"pain, beurre",2,2.5\n\n'
    assert _avec_csv(contenu, lire_ventes) == [{"date": "2026-12-03", "produit": "pain, beurre", "quantite": 2, "prix_unitaire": 2.5}], "lignes vides ignorées, virgule entre guillemets gardée dans le nom"


def test_chiffre_par_produit():
    assert _avec_csv(_EXEMPLE, chiffre_par_produit) == {"café": 6.0, "thé": 4.4, "croissant": 4.4}, "café : 3 × 1.5 + 1 × 1.5 = 6.0 ; croissant : 4 × 1.1 arrondi à 4.4"


def test_chiffre_sans_vente():
    assert _avec_csv("date,produit,quantite,prix_unitaire\n", chiffre_par_produit) == {}, "aucune vente : dictionnaire vide"


def test_exporter_bilan_renvoye():
    renvoye, _ = _bilan(_EXEMPLE)
    assert renvoye == {"total": 14.8, "par_produit": {"café": 6.0, "thé": 4.4, "croissant": 4.4}, "meilleur": "café"}, "le bilan renvoyé"


def test_exporter_bilan_fichier():
    renvoye, texte = _bilan(_EXEMPLE)
    assert json.loads(texte) == renvoye, "le fichier JSON contient le même bilan que celui renvoyé"
    assert '\n  "total"' in texte, "le JSON est indenté de 2 espaces (indent=2)"
    assert '"café"' in texte, "les accents sont écrits tels quels (ensure_ascii=False)"


def test_exporter_bilan_egalite():
    renvoye, _ = _bilan("date,produit,quantite,prix_unitaire\nx,b,1,2\nx,a,2,1\n")
    assert renvoye["meilleur"] == "b", "b et a rapportent 2 chacun : le premier apparu (b) gagne"


def test_exporter_bilan_vide():
    renvoye, texte = _bilan("date,produit,quantite,prix_unitaire\n")
    assert renvoye == {"total": 0, "par_produit": {}, "meilleur": None}, "aucune vente : total 0, pas de meilleur produit"
    assert json.loads(texte)["meilleur"] is None, "None s'écrit null dans le JSON"
