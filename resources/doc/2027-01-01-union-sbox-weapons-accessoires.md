# Accessoires d'armes et marché noir

## But
Un joueur équipe son arme (chargeur long, silencieux, viseur). Il achète les accessoires au marché noir, en argent liquide ou en argent sale.

## Décidé par l'utilisateur
- Les accessoires sont des objets à posséder, pas des réglages gratuits.
- Ils s'achètent au marché noir, avec de l'argent normal ou de l'argent sale.

## Approches étudiées
- **Accessoires gratuits dans un panneau** : rapide, mais sans intérêt RP. Écartée par l'utilisateur.
- **Une boutique à part dans Union Weapons** : deuxième système de vente, de prix et de remboursement à maintenir. Écartée.
- **Un vendeur « marché noir » dans l'inventaire Union** : réutilise le vendeur existant. Retenue.

## Fonctionnement
- **Marché noir** : vendeur placé depuis F7, comme un vendeur normal. Il ne vend que les articles du marché noir, et le vendeur normal ne les
  vend pas. Il accepte le liquide (billets, puis portefeuille DXRP) ou l'argent sale (objet `dirty_money`), jamais la banque. Prix réglables dans F7.
- **Accessoire** : objet illégal de l'inventaire. Le monter le retire de l'inventaire, le retirer de l'arme le rend.
- **Panneau** : arme en main, la touche O (libre dans DXRP) montre les emplacements qui ont un accessoire pour cette arme.
- **Serveur** : il vérifie tout. Rien ne change pendant un rechargement, ni si le joueur est mort, menotté ou assommé.
- **Sauvegarde** : dans la fiche du numéro de série. L'accessoire suit donc l'arme dans l'inventaire, au sol et chez un autre joueur.
- **Autres joueurs** : ils voient l'accessoire et entendent la différence.

## Accessoires de l'UP-9
| Lot | Accessoire | Effet | État |
|---|---|---|---|
| 1 | Chargeur long | 20 coups au lieu de 13. Les balles viennent de la réserve et y retournent | Fait |
| 2 | Silencieux | Tir plus discret, flamme réduite, mêmes dégâts | Fait, son à écouter |
| 3 | Point rouge | Visée plus claire, arme toujours à l'écran | À faire |

Un accessoire n'apparaît au marché noir que lorsqu'il fonctionne vraiment.

## Indépendance des modules
- `union_sbox_weapons` ne nomme les classes de l'inventaire que dans un seul fichier, comme `ub_link.csx` de la banque.
- Sans l'inventaire, les armes marchent comme avant et seul un administrateur peut monter un accessoire.
- Sans Union Weapons, l'inventaire marche comme avant.

## Choisi sans l'utilisateur, à ajuster
Prix de départ (chargeur long : 2500 $, silencieux : 4000 $), 20 coups, tir silencieux entendu jusqu'à 700 unités au lieu de 2500, touche du panneau, tenue du vendeur.
