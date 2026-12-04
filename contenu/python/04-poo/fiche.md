# Programmation orientée objet

## Définitions

- **Classe** : le modèle (le moule). **Instance** : un objet fabriqué avec la classe.
- **Variable d'instance** : propre à un objet (`self.name`). **Variable de classe** : partagée par toutes les instances, écrite dans le corps de la classe.
- **Méthode** : fonction de la classe ; premier paramètre `self` = l'objet sur lequel on l'appelle.
- **`__init__`** : initialiseur, appelé tout seul à la création ; range les données dans `self.xxx`.
- **Héritage** : l'enfant récupère attributs et méthodes du parent, peut en ajouter ou en redéfinir.
- **Polymorphisme** : toutes les méthodes sont virtuelles, c'est la version de la classe **réelle** de l'objet qui s'exécute.

## Syntaxe

```python
class Employee:
    emp_count = 0

    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
        Employee.emp_count += 1
```

- Créer : `emp1 = Employee("Tom", 2000)` (sans `self`). Accès : `emp1.name`, `emp1.display()`.
- `emp1.display()` équivaut à `Employee.display(emp1)`.
- Modifier l'objet : changer `self.x` (pas de `return`, renvoie `None`). Nouvel objet : `return Classe(...)`.
- Attributs à la volée : `obj.age = 7`, `del obj.age`, `hasattr(obj, "age")`.

| Écriture | Sens |
|---|---|
| `self.x` | public |
| `self._x` | interne, simple convention |
| `self.__x` | privé : renommé en `_Classe__x`, `obj.__x` n'existe plus |

```python
@property
def celsius(self):
    return self._celsius

@celsius.setter
def celsius(self, valeur):
    if valeur < -273.15:
        raise ValueError("en dessous du zéro absolu")
    self._celsius = valeur
```

- Autre écriture : `name = property(_get_name, _set_name)`. Sans setter : lecture seule (`AttributeError`).
- `self.x = ...` dans `__init__` passe **déjà** par le setter.
- Setter d'une valeur calculée : inverser la formule et passer par la propriété principale (`self.ht = ttc / 1.2`).

## Méthodes spéciales

| Méthode | Déclenchée par |
|---|---|
| `__add__`, `__sub__`, `__mul__` | `a + b`, `a - b`, `a * b` (`b` peut être un nombre) |
| `__eq__`, `__lt__` | `a == b`, `a < b` (`sorted` utilise `__lt__`) |
| `__len__` | `len(a)` ; longueur 0 = faux dans un `if` |
| `__contains__` | `x in a` |
| `__str__` | `print(a)`, `str(a)` : texte lisible |
| `__repr__` | `repr(a)`, éléments d'une liste affichée, `print` si pas de `__str__` |

- `repr("As")` donne `'As'` (avec guillemets), `%r` aussi ; `%02d` = 2 chiffres, `%.2f` = 2 décimales.
- Conteneur : liste ou dictionnaire dans `self._elements`, méthodes qui délèguent (`len(self._elements)`).
- Normaliser une fois dans `__init__` (ex. fraction : `math.gcd`, signe en haut, `//`).

## Erreurs

| Erreur | Quand |
|---|---|
| `ValueError` | valeur interdite |
| `IndexError` | position inexistante, structure vide |
| `KeyError` | clé inconnue |
| `ZeroDivisionError` | division par zéro |
| `NotImplementedError` | méthode que chaque enfant doit écrire |

- `raise ValueError("message")` arrête la méthode. Toutes les vérifications **avant** de modifier.
- `except (KeyError, ValueError) as erreur:` attrape plusieurs sortes ; `type(erreur).__name__` donne le nom.

## Héritage

```python
class ITGuy(Employee):
    def __init__(self, name, salary, computer):
        super().__init__(name, salary)
        self.computer = computer

    def display(self):
        super().display()
        print("Computer :", self.computer)
```

- Parent appelé par `super().__init__(...)` (sans `self`) ou `Employee.__init__(self, ...)` (avec `self`).
- Méthode non redéfinie : héritée telle quelle. Code commun dans le parent qui appelle `self.methode()`.
- `isinstance(e, Personne)` : vrai aussi pour un enfant. `type(e) is Personne` : type exact. `type(self).__name__` : nom de la classe réelle.
- **Héritage multiple** `class ITGuy(Employee, Geek):` : méthode cherchée de gauche à droite (MRO, `ITGuy.__mro__`). Dans `__init__`, appeler chaque parent par son nom avec `self`.
- « Est un » = héritage ; « a un » = attribut.

## Pièges

- Oublier `self` dans `def m():` → `TypeError` à l'appel. `name = name` au lieu de `self.name = name` → donnée perdue.
- `emp1.emp_count = 100` crée un attribut sur `emp1` qui cache la variable de classe : modifier par `Employee.emp_count`.
- Getter qui fait `return self.name` → appel à l'infini (`RecursionError`) : utiliser `self._name`.
- Sans `__eq__`, `==` teste si c'est le même objet ; sans `__str__`, `print` affiche `<__main__.Classe object at 0x...>`.
- `super.__init__(...)` sans parenthèses → `TypeError`. Enfant avec son `__init__` : celui du parent n'est plus appelé seul.
- `"de " + 4` → `TypeError` : convertir avec `str(...)`.
