# Algorithmique : Advent of Code

## Méthode

1. Lire l'énoncé jusqu'au bout : données, question, cas particuliers.
2. Lire l'entrée dans une structure adaptée (souvent la moitié du travail).
3. Résoudre l'exemple d'abord (à la main + `assert_eq!`), puis la vraie entrée.
4. Partie 2 trop lente : changer de **méthode** (compter les opérations).
5. Une fonction `lire`, une `partie1`, une `partie2`.

## Lire l'entrée

| Besoin | Code |
|---|---|
| enlever un début connu | `ligne.strip_prefix("Game ")` → `Option<&str>` |
| couper en deux | `ligne.split_once(" -> ")` |
| garder les nombres d'une phrase | `split_whitespace().filter_map(\|m\| m.parse().ok())` |
| deux colonnes | `.unzip()` sur des paires → `(Vec<_>, Vec<_>)` |
| écart toujours positif | `a.abs_diff(b)` (pas de panique en `u32`) |
| blocs séparés par une ligne vide | `texte.replace("\r\n", "\n").split("\n\n")` |
| octets ASCII | `ligne.bytes()`, `mot.as_bytes()`, `b'a'` |
| position d'une lettre | `octet - b'a' + 1` |
| tests sur un octet | `is_ascii_digit()`, `is_ascii_lowercase()`, `is_ascii_uppercase()` |
| un chiffre | `c.to_digit(10)` → `Option<u32>` |
| mot à la position `i` | `texte[i..].starts_with(mot)` (positions en **octets**) |

```rust
let (entete, plages) = ligne.split_once(": ").expect("pas de « : »");
let numero: u32 = entete.strip_prefix("Lot ").expect("pas de « Lot »").parse().expect("illisible");
```

- Format exact : avancer morceau par morceau avec `strip_prefix(…)?`, compter les chiffres avec `bytes().take_while(|o| o.is_ascii_digit()).count()`, finir par `reste.starts_with(';').then_some(n)`.

## Grilles

```rust
let grille: Vec<Vec<u8>> = entree.lines().map(|l| l.bytes().collect()).collect();
const DIRECTIONS: [(isize, isize); 4] = [(-1, 0), (1, 0), (0, -1), (0, 1)];
let l = ligne.checked_add_signed(dl)?;
let case = grille.get(l)?.get(c).copied();
```

- `grille[ligne][colonne]` ; `checked_add_signed` → `None` sous zéro ; `get(…)?` → `None` hors grille.
- Diagonales : ajouter `(-1, -1)`, `(-1, 1)`, `(1, -1)`, `(1, 1)`.
- `x.wrapping_sub(1)` sur `0usize` donne un nombre immense, éliminé par `nl < hauteur`.
- Carte infinie ou presque vide : `HashSet<(i64, i64)>` / `HashMap<(i64, i64), T>`.
- Un pas vers une cible : `pos.0 += (cible.0 - pos.0).signum();` (`signum` : `-1`, `0` ou `1`).

## Structures

| Structure | Pour | Opérations |
|---|---|---|
| `Vec<T>` | liste, grille, **pile** | accès par indice ; `push` / `pop` (dernier arrivé, premier sorti) |
| `HashMap<K, V>` | compter, associer | `entry(k).or_insert(0)` |
| `HashSet<T>` | déjà vu, éléments uniques | `contains`, `insert`, `a.intersection(&b)` |
| `VecDeque<T>` | file (premier arrivé, premier servi) | `push_back`, `pop_front` |
| `BinaryHeap<T>` | sortir toujours le plus grand | `push`, `pop` ; `Reverse(x)` pour le plus petit |
| `BTreeMap<K, V>` | `HashMap` triée par clé | parcours dans l'ordre |

- Toutes les lettres différentes : `mot.chars().collect::<HashSet<_>>().len() == mot.chars().count()`.
- Pile du chemin : entrer = `push`, remonter = `pop` ; parents = `chemin[..n].join("/")` pour `n` de 0 à `len`.
- Tri sur mesure : `sort_by` renvoie un `Ordering` (`Less`, `Greater`, `Equal`) ; tuples et `Vec` se comparent élément par élément.
- Milieu d'une liste de longueur impaire `n` : indice `n / 2`.

## Compter au lieu de simuler

| Opérations | Temps |
|---|---|
| 1 million | instantané |
| 100 millions | environ 1 s en release, plus en debug |
| 10 milliards | trop long |

- Deux boucles imbriquées sur `n` = `n × n` opérations : trier d'abord, ou passer par `HashMap` / `HashSet`.
- Population qui explose : compter **combien** par état (tableau `[u64; k]` ou `HashMap<valeur, effectif>`), pas chaque individu.
- `(a, b) = (b, a + b)` calcule tout avant d'affecter ; `tableau.rotate_left(1)` décale les cases.
- `u64` par défaut (`i64` si négatifs) : `u32` ≈ 4,3 milliards, `i32` ≈ 2,1 milliards, `u64` ≈ 1,8 × 10¹⁹ ; 2¹⁰ ≈ mille.

## Plus court chemin

| Cas | Algorithme |
|---|---|
| chaque pas coûte 1 | **BFS** : `VecDeque`, tableau des distances (`usize::MAX` = jamais atteinte) |
| pas de coûts différents | **Dijkstra** : `BinaryHeap<Reverse((coût, l, c))>`, tableau du meilleur coût |

```rust
while let Some((l, c)) = file.pop_front() {
    if (l, c) == arrivee { return Some(distances[l][c]); }
    for (nl, nc) in voisins(l, c) {
        if distances[nl][nc] == usize::MAX {
            distances[nl][nc] = distances[l][c] + 1;
            file.push_back((nl, nc));
        }
    }
}
```

- Dijkstra : `if cout > meilleur[l][c] { continue; }` saute les entrées périmées ; ajouter au tas seulement si `nouveau < meilleur`.
- Plusieurs départs : tous dans la file à distance 0. Beaucoup de départs, une arrivée : partir de l'arrivée en inversant la règle de passage.

## Mémoïsation et programmation dynamique

- **Mémoïsation** : retenir les résultats déjà calculés dans un cache `HashMap` (clé = tout ce dont dépend la réponse, souvent un tuple).
- **Programmation dynamique** : remplir un tableau du plus petit cas au plus grand (ou de la fin vers le début, `facons[n] = 1`).
- À reconnaître : « combien de façons de… », répétitions énormes, récursion qui retombe sur les mêmes états.

```rust
fn facons(n: u64, cache: &mut HashMap<u64, u64>) -> u64 {
    if n <= 1 { return 1; }
    if let Some(&deja) = cache.get(&n) { return deja; }
    let r = facons(n - 1, cache) + facons(n - 2, cache);
    cache.insert(n, r);
    r
}
```

## Intervalles

| Question (bornes comprises) | Condition |
|---|---|
| `a` contient `b` | `a.0 <= b.0 && b.1 <= a.1` (tester aussi `b` contient `a`) |
| `a` et `b` se chevauchent | `a.0 <= b.1 && b.0 <= a.1` |
| intersection `[d, f)` | `debut.max(z_debut)` à `fin.min(z_fin)`, existe si début < fin |

- Milliards de nombres : découper des intervalles entiers (avant / dedans / après la zone) au lieu de traiter chaque nombre.

## Pièges

- `split(' ')` laisse des morceaux vides, `split_whitespace()` non ; `lines()` ignore la ligne vide finale.
- `parse` refuse un espace (`trim` d'abord) et le signe moins en non signé.
- `"\r\n\r\n"` : sans `replace`, aucun bloc n'est trouvé.
- `&texte[i..]` sur un caractère accentué : panique.
- Exemple OK mais pas la vraie entrée : négatifs, nombres à plusieurs chiffres, ligne vide, débordement de `u32`.
- Fin d'intervalle comprise (`2..=8`) ou exclue (`2..9`) : choisir une fois pour toutes.
