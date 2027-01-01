# Cahier des charges : Union Fabrication

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

## But

Transformer des objets en d'autres objets, devant un établi. Cela donne de la valeur aux ressources et crée un commerce entre joueurs.

## Ce que DXRP fait déjà

- **Cuisine** complète (planche, gril, friteuse, commandes) et **brasserie**.
- **Mine et forge :** minerai, lingots, pioche, acheteur.
- **Cannabis et méthamphétamine**, et Cocaine Factory par le Workshop.

**Conséquence :** ce module ne refait ni cuisine, ni bière, ni drogue. Il fabrique des **objets de l'inventaire Union**.

## Ce que le module fait

### Lot 1 : établi et recettes
- **Établi** placé par un administrateur, comme un coffre. Trois types : atelier, couture, électronique.
- **Recette :** objets demandés, objet obtenu, durée, type d'établi, métier exigé ou non.
- **Recettes dans un fichier**, modifiables en jeu par un administrateur, sans toucher au code.
- **Ressources :** ferraille, tissu, plastique, composants. Trouvées en recyclant des objets ou achetées au vendeur.

| Recette proposée | Il faut | Établi | Durée |
|---|---|---|---|
| Bandage | 2 tissus | couture | 5 s |
| Sac de base | 8 tissus, 2 plastiques | couture | 20 s |
| Radio | 4 composants, 2 plastiques | électronique | 20 s |
| Outil de crochetage | 3 ferrailles | atelier | 10 s |

### Lot 2 : plans et recyclage
- **Plans :** objets rares qui apprennent une recette pour toujours.
- **Recyclage :** un objet rend une partie de ses ressources, jamais plus de la moitié.

### Lot 3 : atelier clandestin
- Établi caché pour les accessoires d'armes, avec un bruit qui peut alerter la police.
- Prix de revient proche du prix du marché noir, pour ne pas tuer ce vendeur.

## Hors périmètre

- Armes complètes : elles viennent de `union_sbox_weapons`, avec leur numéro de série.
- Niveaux de compétence, qualité variable, usure des objets.

## Ce que voit le joueur

```
+------------------------------------------------+
| ÉTABLI - COUTURE                            X  |
+--------------------+---------------------------+
| > Bandage      OK  |  Sac de base              |
|   Sac de base      |  Tissu       5 / 8        |
|                    |  Plastique   2 / 2   OK   |
|                    |  Durée 20 s               |
|                    |  [Fabriquer]  (manque 3)  |
+--------------------+---------------------------+
```

## Règles du serveur

- Les ressources sont vérifiées au début et **retirées à la fin**, en même temps que l'objet est donné. Tout ou rien.
- S'éloigner, mourir ou être menotté annule, sans rien perdre.
- La place et le poids sont vérifiés avant de commencer.
- Un établi sert à un joueur à la fois.
- Une recette fausse (objet inconnu, quantité nulle) est ignorée et signalée, sans bloquer les autres.
- **Anti-boucle :** au chargement, le module refuse une recette qui, avec le recyclage ou le vendeur, rapporte plus qu'elle ne coûte.

## Liens

| Module | Ce qui est échangé |
|---|---|
| Inventaire | Tout. **Impossible sans la porte d'entrée du catalogue** et un échange groupé « retirer X, donner Y » |
| Médical | Bandage et attelle |
| Armes | Accessoires (lot 3) |
| Métiers | Le métier peut ouvrir des recettes |
| Mine de DXRP | Les lingots de DXRP ne sont pas des objets Union. Lien à étudier, pas au lot 1 |

## Critères de réussite

1. Fabriquer un bandage retire 2 tissus et donne 1 bandage, jamais l'un sans l'autre, même si le serveur coupe.
2. Inventaire plein : refus avant de commencer.
3. À deux devant le même établi : le second attend son tour.
4. Une recette ajoutée en jeu marche sans redémarrer.

## Questions à trancher

1. D'où viennent les ressources au début ? **Conseil : recyclage et vendeur**, puis les métiers.
2. Tout le monde fabrique tout ? **Conseil : oui pour le simple**, métier exigé pour radio et électronique.
3. L'outil de crochetage est-il illégal à porter ? **Conseil : oui.**
