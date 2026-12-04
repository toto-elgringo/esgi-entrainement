# Unsafe et FFI

## Définitions

- **`unsafe`** : « c'est moi qui vérifie ». Débloque **5 pouvoirs**, ne désactive **aucune** vérification (types, emprunts).
- **Pointeur brut** : adresse sans garantie, `*const T` (lecture) ou `*mut T` (écriture).
- **Comportement indéfini** (UB) : tout peut arriver (plantage, résultat faux, « marche » par hasard).
- **`unsafe fn`** : l'**appelant** doit garantir des conditions que le compilateur ne voit pas.
- **Trait `unsafe`** : l'implémentation promet une règle invérifiable (ex. `Send`, `Sync`) ; s'utilise normalement.
- **Union** : plusieurs champs au **même endroit** ; taille = plus grand champ.
- **API sûre** : fonction normale qui cache un bloc `unsafe` et vérifie elle-même tout ce qu'il suppose.
- **FFI** : appeler du code d'un autre langage via l'**ABI C** (langue commune).
- **Mangling** : renommage des fonctions par le compilateur ; `no_mangle` garde le nom exact.

## Les 5 pouvoirs

| Opération | `unsafe` ? |
|---|---|
| Créer un pointeur (`&x as *const i32`), `p.is_null()`, `p.add(n)` | non |
| 1. Déréférencer un pointeur brut (`*p`, `ptr::read`, `ptr::write`) | **oui** |
| 2. Appeler une fonction `unsafe` (ou C non `safe`) | **oui** |
| 3. Lire / modifier un `static mut` | **oui** |
| 4. Implémenter un trait `unsafe` (`unsafe impl`) | **oui** |
| 5. **Lire** un champ d'`union` (écrire : non) | **oui** |

| | Référence `&T` | Pointeur brut `*const T` |
|---|---|---|
| Peut être nul | non | oui |
| Garanti valide | oui | non |
| Règles d'emprunt | oui | non |
| Déréférencement | libre | `unsafe` |

## Syntaxe

```rust
fn ajouter_dix(n: &mut i32) {
    let p = n as *mut i32;
    // SAFETY: p vient d'une référence &mut valide
    unsafe { *p += 10; }
}
```

```rust
unsafe fn lire(p: *const i32) -> i32 {
    // SAFETY: l'appelant garantit que p est valide
    unsafe { *p }
}
let v = unsafe { lire(&x) };
let copie = unsafe { ptr::read(a) };
unsafe { ptr::write(c, copie) };
```

```rust
static mut COMPTEUR: u32 = 0;
fn suivant() -> u32 {
    // SAFETY: un seul thread utilise COMPTEUR
    unsafe { COMPTEUR += 1; COMPTEUR }
}
```

```rust
unsafe trait Taille: Copy { fn nb_octets(&self) -> usize; }
unsafe impl Taille for u8 { fn nb_octets(&self) -> usize { 1 } }
union Octets { entier: u32, flottant: f32 }
let bits = unsafe { Octets { flottant: 2.0 }.entier };
```

```rust
fn premier_et_dernier(t: &mut [i32]) -> Option<(&mut i32, &mut i32)> {
    let longueur = t.len();
    if longueur < 2 { return None; }
    let p = t.as_mut_ptr();
    // SAFETY: longueur >= 2, indices 0 et longueur - 1 valides et différents
    unsafe { Some((&mut *p, &mut *p.add(longueur - 1))) }
}
// SAFETY: les cases 1 à 3 existent et rien d'autre ne les utilise
let milieu = unsafe { slice::from_raw_parts_mut(p.add(1), 3) };
```

```rust
unsafe extern "C" {
    safe fn abs(x: c_int) -> c_int;
    fn strlen(s: *const c_char) -> usize;
}
let texte = CString::new("bonjour").expect("pas de zéro dedans");
let n = unsafe { strlen(texte.as_ptr()) };
```

```rust
unsafe fn depuis_c(p: *const c_char) -> String {
    // SAFETY: l'appelant garantit un texte C valide terminé par zéro
    unsafe { CStr::from_ptr(p) }.to_string_lossy().into_owned()
}
fn vers_c(texte: &str) -> Option<CString> { CString::new(texte).ok() }
```

```rust
#[repr(C)]
pub struct Point { pub x: i32, pub y: i32 }
#[unsafe(no_mangle)]
pub extern "C" fn distance_carree(p: Point) -> i32 { p.x * p.x + p.y * p.y }
```

| Outil | Rôle |
|---|---|
| `t.as_ptr()` / `t.as_mut_ptr()` | pointeur vers la 1re case |
| `p.add(n)` | avance de `n` **cases** (pas d'octets) |
| `&mut *p` | pointeur → référence |
| `slice::from_raw_parts_mut(p, n)` | tranche de `n` éléments ; valide si `debut + n <= longueur` |
| `c_int`, `c_long`, `c_char` | types C (`long` : 4 octets Windows, 8 Linux) |
| `CString::new(t)` | ajoute le `\0` final ; `Err` si `\0` au milieu |
| `c.as_bytes_with_nul()` | octets avec le zéro final |
| `CStr::from_ptr(p)` (`unsafe`) | texte C emprunté |
| `to_string_lossy()` → `Cow<str>`, `into_owned()` → `String` | conversion (octets invalides → `�`) |
| `f.to_bits()`, `u32::from(true)` | équivalents sûrs (bits, `bool` → 1 / 0) |
| `crate-type = ["cdylib"]` | bibliothèque utilisable par C (ou Python `ctypes`) |

## Règles

- Blocs `unsafe` **les plus petits possible**, un `// SAFETY:` chacun : non nul, dans les bornes, encore en vie, pas modifié ailleurs.
- Édition 2024 : bloc `unsafe` obligatoire **dans** une `unsafe fn` (`unsafe_op_in_unsafe_fn`) ; `unsafe extern "C"` ; `#[unsafe(no_mangle)]`.
- `unsafe fn` si un mauvais argument peut causer un UB (pointeur reçu) ; sinon vérifier dans la fonction (`assert!`, test) et la garder sûre.
- `safe fn` dans `extern` : seulement si aucun argument ne peut causer d'UB (jamais avec un pointeur).
- Une référence devient seule un pointeur brut quand une fonction en attend un (`lire(&x)`).
- `static mut` : lire par **copie** (`let v = unsafe { COMPTEUR };`), jamais de référence ; préférer `AtomicU32`, `Mutex`, `OnceLock`.
- `fetch_add` rend l'**ancienne** valeur (d'où `+ 1`).
- `#[repr(C)]` : champs dans l'ordre écrit (sinon Rust peut les réordonner).
- PyO3 : `#[pyfunction]`, `#[pymodule]`, `Vec<f64>` reçu directement ; `maturin develop` compile et installe dans le venv. Le coût est surtout la **conversion** des données.

## Pièges

- `unsafe { let n: i32 = texte; }` : toujours refusé (types vérifiés).
- `&mut n` sur un `n: &mut i32` donne un `*mut &mut i32` : écrire `n as *mut i32`.
- Pointeur nul ou périmé, deux `*mut` sur la même donnée : UB.
- Deux `&mut` vers la **même** case (tableau de 1 case pour premier / dernier) : interdit.
- `CString::new("a").unwrap().as_ptr()` sur une ligne : `CString` détruit, pointeur périmé.
- `strlen` compte des **octets** (`"été"` = 5).
- `println!("{}", COMPTEUR)` sur un `static mut` : refusé (`static_mut_refs`).
