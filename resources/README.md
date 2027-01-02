# Union-RP : modules

Serveur roleplay français sur s&box, construit par-dessus DXRP (`dxura.rp`). Chaque module a son propre dépôt, suivi ici comme sous-module.

## Modules

| Dossier | Rôle | État au 2 janvier 2027 |
|---|---|---|
| [`union-sbox-inventory`](union-sbox-inventory) | Objets, sacs, coffres, vendeurs | Testé seul en jeu. Version `.csx` dans `csx/` |
| [`union-sbox-bank`](union-sbox-bank) | Cartes, paiements, blanchiment, braquages | Testé seul en jeu |
| [`union_sbox_weapons`](union_sbox_weapons) | Armes, numéros de série, accessoires | Testé seul en jeu, en développement |
| [`union-sbox-police`](union-sbox-police) | Ordinateur, casiers, appels au 17 | Testé seul en jeu |
| [`union-sbox-papiers`](union-sbox-papiers) | Carte d'identité, permis d'arme unique | Testé seul en jeu |
| [`union_sbox_medical`](union_sbox_medical) | Blessures et soins | Testé seul en jeu |
| [`union_sbox_job`](union_sbox_job) | Missions, grades, taxi | Testé seul en jeu, sauf le taxi |
| [`union-sbox-vehicles`](union-sbox-vehicles) | Concession, garages, plaques, doubles des clés | Testé seul en jeu |
| [`union-sbox-housing`](union-sbox-housing) | Acheter ou louer un logement, colocataires | Testé seul en jeu, sauf les vrais clics |
| [`union-sbox-crafting`](union-sbox-crafting) | Établis et recettes avec les objets de l'inventaire | Testé seul en jeu |
| [`union-sbox-phone`](union-sbox-phone) | Téléphone : appels, messages, urgences, annonces, banque | Écrit, testé hors du jeu seulement |
| [`union_sbox_job_illegal`](union_sbox_job_illegal) | Braquage de commerce, cambriolage, receleur | Écrit, testé hors du jeu seulement |
| [`union-sbox-RTM`](union-sbox-RTM) | Roue d'outils | Écrit, aucun essai noté |
| [`union-sbox-ui`](union-sbox-ui) | Notifications, compteur de vitesse | En C#, à réécrire en `.csx` |
| [`union_sbox_status`](union_sbox_status) | Faim, soif, endurance | En C#, à réécrire en `.csx` |

**Aucun module n'a encore été essayé à deux joueurs sur un vrai serveur.**

## Suite

Les huit projets ont leur première version. Les lots suivants sont dans les [cahiers des charges](doc/CAHIERS_DES_CHARGES.md).

## Mémoire du code

Le coffre Obsidian `D:\down\sbox-addon-union-RP` décrit chaque script et ses liens, dans « 5 - Mémoire ». Après un changement de code, depuis ce dossier :

```sh
node doc/memoire.mjs          # montre les différences, n'écrit rien
node doc/memoire.mjs ecrire   # met les notes à jour
```

## À savoir avant de coder

- DXRP ne charge que les scripts `.csx` d'un addon publié, pas le C#.
- Les limites du moteur de scripts sont dans `union-sbox-inventory/csx/REPRISE.md`.
- Documentation officielle de DXRP : https://dxrp.net/docs. Trop de pages ouvertes d'un coup : le site bloque quelques minutes.
- `Door` et `Vehicle` de DXRP redéfinissent `IsValid()` : appelé sur une valeur null, il arrête le script. Écrire `x != null && x.IsValid()`.

## Récupérer le projet

```sh
git clone --recurse-submodules https://github.com/Union-Framework/union-rp.git
```

Certains modules sont privés : il faut y avoir accès.
