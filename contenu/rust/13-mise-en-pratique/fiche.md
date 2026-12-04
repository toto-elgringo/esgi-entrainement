# Mise en pratique

## Méthode

1. Repérer l'**entrée** (souvent du texte) et la **sortie** attendue.
2. Découper en petites fonctions : lire (*parse*), calculer, afficher.
3. Tester d'abord sur l'exemple de l'énoncé.
4. Choisir les types d'après les mots de l'énoncé :

| Dans l'énoncé | Type |
|---|---|
| « … **ou** … » (un choix) | `enum` |
| des données regroupées | `struct` |
| « **de chaque** … » (clé → valeur) | `HashMap<K, V>` |
| « peut **échouer** », « erreur » | `Result<T, E>` |
| « peut **manquer** » | `Option<T>` |
| une liste dans l'ordre | `Vec<T>` |

## Lire l'entrée

| Outil | Rôle |
|---|---|
| `include_str!("../inputs/x.txt")` | colle le texte du fichier dans le programme à la compilation (`&'static str`, chemin relatif au `.rs`) |
| `texte.lines()` | les lignes (enlève `\n` et `\r\n`) |
| `texte.split(',')` | coupe à chaque virgule |
| `texte.split(\|c: char\| !c.is_alphanumeric())` | coupe à chaque caractère pour lequel la closure dit `true` |
| `texte.split_once(' ')` | coupe au **premier** séparateur : `Option<(&str, &str)>` |
| `c.is_alphanumeric()` | lettre (accents compris) ou chiffre |
| `line.parse().unwrap_or(0)` | ligne vide ou illisible → 0 |
| `for (i, ligne) in texte.lines().enumerate()` | numéro de ligne = `i + 1` ; `continue` saute une ligne |

```rust
let mots: Vec<String> = texte
    .split(|c: char| !c.is_alphanumeric())
    .filter(|m| !m.is_empty())
    .map(|m| m.to_lowercase())
    .collect();
```

## Regrouper des lignes

```rust
for line in input.lines() {
    if line.is_empty() {
        totaux.push(en_cours);
        en_cours = 0;
    }
    en_cours += line.parse().unwrap_or(0);
}
totaux.push(en_cours);
```

## Trier et choisir

| Outil | Rôle |
|---|---|
| `a.cmp(b)` | compare : plus petit, égal ou plus grand |
| `v.sort_unstable_by(\|a, b\| b.cmp(a))` | tri du plus grand au plus petit |
| `v.iter().take(n).sum()` | somme des `n` premiers (moins s'il en manque) |
| `n_a.cmp(n_b).then(p_b.cmp(p_a))` | départage les égalités |
| `couples.sort()` | trie des couples sur le 1er élément, puis le 2e |
| `lignes.join("\n")` | colle avec `\n` **entre** les lignes, pas après la dernière |

- Chercher le meilleur : parcourir en gardant un `Option<(clé, valeur)>`, avec une règle claire pour les égalités.
- `map(|x| match x { Cas(v) => *v, _ => 0 }).sum()` : somme de certains cas seulement.

## Erreurs

| Outil | Effet |
|---|---|
| `option.ok_or_else(\|\| erreur)` | `None` → `Err(erreur)`, erreur fabriquée seulement si besoin |
| `res.map_err(\|e\| (i + 1, e))` | ajoute le numéro de ligne à l'erreur |
| `liste.contains(&x)` | `x` est dans la liste |
| `Result<(), E>` / `Ok(())` | réussite sans valeur à renvoyer |

## Pièges

- Le dernier groupe n'est pas suivi d'une ligne vide : le traiter **après** la boucle.
- `split(closure)` laisse des morceaux vides : toujours `filter(|m| !m.is_empty())`.
- `*best < total` / `*best = total` sur un `&mut i32`.
- `filter` sur `map.iter()` : `**nombre`.
- Ordre d'une `HashMap` imprévisible : ranger dans un `Vec` et trier avant d'afficher.
- `match` : cas précis (`Avancer(0)`) avant cas général (`Avancer(pas)`).
