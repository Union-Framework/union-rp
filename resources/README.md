# Union-RP : modules

Serveur roleplay français sur s&box, construit par-dessus DXRP (`dxura.rp`). Chaque module a son propre dépôt, suivi ici comme sous-module.

## Modules

| Dossier | Rôle | État au 1er janvier 2027 |
|---|---|---|
| [`union-sbox-inventory`](union-sbox-inventory) | Objets, sacs, coffres, vendeurs | Testé seul en jeu. Version `.csx` dans `csx/` |
| [`union-sbox-bank`](union-sbox-bank) | Cartes, paiements, blanchiment, braquages | Testé seul en jeu |
| [`union_sbox_weapons`](union_sbox_weapons) | Armes, numéros de série, accessoires | Testé seul en jeu, en développement |
| [`union-sbox-police`](union-sbox-police) | Ordinateur, casiers, appels au 17 | Testé hors du jeu |
| [`union-sbox-RTM`](union-sbox-RTM) | Roue d'outils | Écrit, aucun essai noté |
| [`union-sbox-ui`](union-sbox-ui) | Notifications, compteur de vitesse | En C#, à réécrire en `.csx` |
| [`union_sbox_status`](union_sbox_status) | Faim, soif, endurance | En C#, à réécrire en `.csx` |

**Aucun module n'a encore été essayé à deux joueurs sur un vrai serveur.**

## Projets à commencer

Papiers, médical, métiers, véhicules, logement, téléphone, fabrication et métiers illégaux : voir les [cahiers des charges](doc/CAHIERS_DES_CHARGES.md).

## À savoir avant de coder

- DXRP ne charge que les scripts `.csx` d'un addon publié, pas le C#.
- Les limites du moteur de scripts sont dans `union-sbox-inventory/csx/REPRISE.md`.

## Récupérer le projet

```sh
git clone --recurse-submodules https://github.com/Union-Framework/union-rp.git
```

Certains modules sont privés : il faut y avoir accès.
