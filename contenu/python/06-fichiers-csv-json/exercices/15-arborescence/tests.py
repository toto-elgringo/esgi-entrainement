import os
import tempfile


def _creer(racine, contenu):
    for nom, valeur in contenu.items():
        chemin = os.path.join(racine, nom)
        if isinstance(valeur, dict):
            os.makedirs(chemin)
            _creer(chemin, valeur)
        else:
            with open(chemin, "w", encoding="utf-8") as f:
                f.write(valeur)


def _avec_dossier(contenu, fonction, *arguments):
    with tempfile.TemporaryDirectory() as racine:
        _creer(racine, contenu)
        return fonction(racine, *arguments)


_SITE = {"css": {"base": {"couleurs": {"sombre.css": ""}, "page.css": ""}}, "index.html": ""}


def test_arborescence_deux_etages():
    obtenu = _avec_dossier({"z": {"img.jpg": ""}, "a.txt": ""}, arborescence)
    assert obtenu == ["a.txt", "z", "+ img.jpg"], "le contenu d'un dossier vient juste après lui"


def test_arborescence_quatre_etages():
    obtenu = _avec_dossier(_SITE, arborescence)
    assert obtenu == ["css", "+ base", "| + couleurs", "| | + sombre.css", "| + page.css", "index.html"], "au 4e étage, il faut deux barres devant le +"


def test_arborescence_six_etages():
    obtenu = _avec_dossier({"a": {"b": {"c": {"d": {"e": {"f.txt": ""}}}}}}, arborescence)
    assert obtenu == ["a", "+ b", "| + c", "| | + d", "| | | + e", "| | | | + f.txt"], "une barre de plus à chaque étage"


def test_arborescence_vide():
    assert _avec_dossier({}, arborescence) == [], "dossier vide : aucune ligne"
    assert _avec_dossier({"vide": {}}, arborescence) == ["vide"], "un sous-dossier vide apparaît quand même"


def test_arborescence_remonte():
    obtenu = _avec_dossier({"a": {"b": {"c.txt": ""}, "d.txt": ""}, "e": {"f.txt": ""}}, arborescence)
    assert obtenu == ["a", "+ b", "| + c.txt", "+ d.txt", "e", "+ f.txt"], "en remontant, on retrouve le préfixe de l'étage"


def test_chercher_exemple():
    assert _avec_dossier(_SITE, chercher, ".css") == ["css/base/couleurs/sombre.css", "css/base/page.css"], "tous les étages, chemins avec des /"


def test_chercher_racine():
    assert _avec_dossier(_SITE, chercher, ".html") == ["index.html"], "un fichier direct n'a pas de dossier devant"


def test_chercher_rien():
    assert _avec_dossier(_SITE, chercher, ".py") == [], "aucun fichier trouvé : liste vide"


def test_chercher_ignore_les_dossiers():
    obtenu = _avec_dossier({"vieux.css": {"note.txt": ""}, "neuf.css": ""}, chercher, ".css")
    assert obtenu == ["neuf.css"], "un dossier dont le nom finit par .css n'est pas un fichier"
