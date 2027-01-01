# Cahier des charges : Union Logement

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

## But

Un joueur a un chez-soi : il l'achète ou le loue, il y range ses affaires, et il le retrouve après une déconnexion.

## Ce que DXRP fait déjà

- Acheter et vendre **une porte**, avec une limite par joueur. La verrouiller, frapper, la forcer.
- Donner une porte à un métier ou à un groupe de métiers.
- Bélier, pied-de-biche, mandat de perquisition. Construction avec des objets.

**Ce qui n'a pas été trouvé :** un logement formé de plusieurs portes, un loyer, un colocataire, un propriétaire gardé quand il est déconnecté longtemps.

## Ce que le module fait

### Lot 1 : le logement
- **Définir un logement :** un administrateur choisit les portes, une zone, un nom, un prix et un type (studio, maison, commerce).
- **Acheter ou louer** devant la porte ou à l'agence. Le loyer se paie d'avance, par semaine réelle.
- **Propriétaire gardé** après une déconnexion et un redémarrage.
- **Clés :** jusqu'à 4 colocataires. Ils ouvrent, ils ne vendent pas.

### Lot 2 : vivre dedans
- **Coffre du logement :** réutilise les coffres de l'inventaire, avec un accès limité aux habitants.
- **Sonnette :** les habitants reçoivent le nom du visiteur et peuvent ouvrir à distance s'ils sont dans la zone.
- **Point de réapparition** chez soi, au choix.

### Lot 3 : loi et ville
- **Perquisition :** avec un mandat DXRP approuvé, la police ouvre la porte et voit le coffre. Chaque objet saisi est noté au casier.
- **Impôt foncier**, versé à la caisse de la ville, réglé par le maire.
- Revente entre joueurs, meubles sauvegardés.

## Hors périmètre

- Intérieurs créés à part (instances) : on utilise les bâtiments de la carte.
- Remplacer l'achat de porte de DXRP pour les portes qui ne sont pas dans un logement.

## Ce que voit le joueur

```
+--------------------------------------+
| 12, rue du Port          STUDIO      |
| 2 portes - coffre 24 cases           |
|                                      |
| Acheter    25 000 $                  |
| Louer         500 $ / semaine        |
|                                      |
|   [Acheter]   [Louer]   [Fermer]     |
+--------------------------------------+
```

## Règles du serveur

- Une porte appartient à un seul logement. Les portes d'un logement ne s'achètent plus une par une.
- Un logement possédé et un loué au plus par joueur (réglable).
- **Loyer impayé :** 3 jours de délai, avec un message à chaque connexion. Ensuite, le logement est rendu et le contenu du coffre va dans une
  réserve à l'agence, 30 jours. Rien n'est détruit.
- **Absence :** un logement acheté est libéré après 60 jours sans connexion, remboursé à moitié.
- Les données sont rangées **par carte** : changer de carte n'efface rien.

## Liens

| Module | Ce qui est échangé |
|---|---|
| Banque | Achat, loyer, remboursement |
| Inventaire | Coffre. **Demande un quatrième mode d'accès**, « habitants », en plus de Personnel, Public et Métiers |
| Police | Mandat et saisies |
| Métiers illégaux | Cambriolage |

## Critères de réussite

1. Acheter, redémarrer le serveur : les portes sont encore au joueur, même s'il n'est pas connecté.
2. À deux : le colocataire ouvre ; sa clé retirée, il n'ouvre plus.
3. Un loyer impayé rend le logement **sans perdre** le contenu du coffre.
4. La police n'ouvre rien sans mandat.

## À vérifier en premier

- Retrouver la même porte après un redémarrage : par sa position sur la carte ?
- Une porte DXRP peut-elle rester fermée au nom d'un joueur déconnecté ? Sinon, le module la verrouille lui-même.

## Questions à trancher

1. Achat, location, ou les deux ? **Conseil : les deux**, avec un loyer bas pour les nouveaux.
2. Peut-on cambrioler quelqu'un de déconnecté ? **Conseil : non.**
3. Sur quelle carte ? Le nombre de logements en dépend.
