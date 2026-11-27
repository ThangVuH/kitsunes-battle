# Kitsunes Battle

Application Angular de gestion et de combat de Kitsunes, réalisée dans le cadre de l'évaluation de Front-end (ENSIM FISA INFO 4A 2026).

## Lancer le projet

Prérequis : Node.js et Angular CLI (version utilisée : 22.2.7).

```bash
npm install
npm install -g @angular/cli
ng serve
```

L'application est disponible sur `http://localhost:4200`.
Pour vérifier la compilation : `ng build`.

## Fonctionnalités

| Écran | Route | Description |
|---|---|---|
| Liste | `/kitsunes` | Affiche le nom et l'état de repos de chaque kitsune. Les kitsunes boostés ont un style doré et un badge. |
| Détail | `/kitsunes/:nom` | Affiche tous les attributs et un bouton pour tenter le boost. |
| Ajout | `/add` | Formulaire de création avec validation. |
| Bataille | `/battle` | Sélection de 2 kitsunes disponibles et combat. |
| Introuvable | `**` et détail inconnu | Page affichée quand le kitsune ou la route n'existe pas. |

La barre de navigation reste en haut de l'écran pendant le scroll (`position: sticky`).

## Structure

```
src/app/
├── models/kitsune.ts            # interface Kitsune
├── services/kitsune.service.ts  # données, ajout, recherche, repos
├── navbar/
├── kitsune-list/
├── kitsune-detail/
├── kitsune-add/
├── kitsune-not-found/
└── battle/
```
par: 

```powershell
ng g interface models/kitsune
ng g service services/kitsune
ng g c navbar
ng g c kitsune-list
ng g c kitsune-detail
ng g c kitsune-add
ng g c kitsune-not-found
ng g c battle
```
## Choix techniques

- **Service Angular plutôt qu'un fichier JS** : le service est un singleton, donc toutes les pages partagent la même liste. Une modification (boost, victoire, repos, ajout) est visible partout.
- **Syntaxe moderne d'Angular** : composants autonomes (`imports` dans le composant), `inject()` à la place des constructeurs, `@for` / `@if` à la place de `*ngFor` / `*ngIf`.
- **Pas de sur-ingénierie** : pas de librairie d'état, pas d'API, pas de dossiers inutiles. Un composant par écran, un seul service.
- **Détail d'un kitsune** : le nom est lu dans l'URL avec `ActivatedRoute`. Si le kitsune n'existe pas, le composant `KitsuneNotFound` est réutilisé directement. Il sert aussi pour la route `**`.
- **Bouton boost** : tirage avec `Math.random() < 0.25`. Un compteur d'échecs désactive le bouton après 3 échecs d'affilée. Le bouton est aussi désactivé si le kitsune est déjà boosté. Les constantes `chanceBoost` et `maxEchecs` évitent les nombres magiques.
- **Formulaire d'ajout** : formulaire réactif (`ReactiveFormsModule`), choisi pour écrire facilement un validateur personnalisé.
  - Le validateur d'unicité du nom ignore la casse et les espaces autour (`Akira`, `akira` et `Akira ` sont considérés comme identiques).
  - `enRepos`, `victoires` et `boost` ne sont pas dans le formulaire : ils sont fixés à `false`, `0` et `false` à la soumission.
- **Combat** :
  - La simulation travaille sur des **copies** des PV (`Combattant.pv`). Les PV réels ne sont jamais modifiés, donc « remettre les PV à leur valeur initiale » est automatique.
  - PV doublés si boosté, le plus rapide attaque en premier (tirage aléatoire en cas d'égalité), puis chacun son tour jusqu'à 0 PV ou moins.
  - Le gagnant est calculé immédiatement, mais le résultat et les changements d'état sont appliqués après 3 secondes (`setTimeout`).
  - Le bouton « Combat ! » et les cases à cocher sont bloqués pendant le combat grâce au signal `enCombat`.
- **Repos d'une minute dans le service** : le `setTimeout` est dans `KitsuneService` et non dans le composant, pour que le repos se termine même si on quitte la page Bataille.

## Difficultés rencontrées

- **Mise à jour de la liste après un `setTimeout`** : les kitsunes sont des objets simples, et modifier `enRepos` dans un `setTimeout` ne garantit pas que l'écran se rafraîchisse (détection de changements). J'ai ajouté un signal `changements` dans le service, incrémenté à chaque début ou fin de repos. La liste `disponibles` de la page Bataille est un `computed` qui lit ce signal, donc elle se recalcule au bon moment.
- **Validateur dépendant d'un service** : le validateur d'unicité a besoin du service pour lire la liste. Il est donc écrit comme une méthode de la classe, qui renvoie la fonction de validation.
- **Tester les règles dépendant du hasard ou du temps** : pour vérifier le boost et le repos sans attendre, j'ai modifié temporairement `chanceBoost` et `DUREE_REPOS_MS`, puis remis les vraies valeurs (25 % et 60 000 ms).

## Hypothèses et interprétations du sujet

- Le titre de la page introuvable est écrit « Kitsune non trouvé » (le sujet contient une faute de frappe : « nontrouvé »).
- Le gagnant d'un combat gagne **+1 victoire**. Le sujet ne le précise pas, mais l'attribut `victoires` existe.
- Les deux participants perdent leur boost à la fin du combat, qu'ils aient gagné ou perdu.
- Les kitsunes en repos n'apparaissent pas du tout dans la liste de sélection de la bataille.
- Le compteur d'échecs du bouton boost est local à la page : il repart à 0 quand on quitte la page puis qu'on y revient.

## Limites connues

- Toutes les données sont **en mémoire** : un rechargement de la page (F5) remet la liste et les états à zéro. Le sujet n'exige pas de persistance.
- Si on quitte la page Bataille pendant les 3 secondes d'attente, le combat est quand même appliqué, mais le résultat n'est plus affiché.
- Pas de tests automatisés : les vérifications ont été faites manuellement, avec la console du navigateur ouverte (aucune erreur JavaScript).

## Utilisation de l'IA générative
- J'ai utilisé un assistant IA pour structurer le projet et obtenir des squelettes de code. J'ai relu et testé chaque partie, et je suis capable d'expliquer les points clés : le validateur d'unicité, le signal `changements` et la boucle de combat.
