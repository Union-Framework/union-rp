# Cahier des charges : Union Médical

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

## But

Être blessé a des suites, et le médecin devient un métier qu'on appelle, pas un simple bouton de soin.

## Ce que DXRP fait déjà

- Trousse de soins (`medkit`) : soigner, et réanimer avec un mini-jeu de compressions. Seuls les médecins réaniment.
- Kit de soin, et station de soin dont le propriétaire fixe le prix.
- Écran de mort avec délai avant de réapparaître. Statut « assommé », statut « bandage ».

**À garder tel quel :** la réanimation de DXRP. Le module l'entoure, il ne la remplace pas.

## Ce que le module fait

### Lot 1 : blessures et soins
| Blessure | Cause | Effet | Soin |
|---|---|---|---|
| Saignement | balle, lame | perd de la vie lentement | bandage (tout le monde) |
| Fracture | chute, accident | marche ralentie | attelle (médecin) |
| Blessure grave | balle à la tête ou au torse | vue troublée, vie plafonnée | opération à l'hôpital (médecin) |

- Objets : bandage, attelle, antidouleur. La trousse `firstaid` de l'inventaire, sans effet aujourd'hui, rend enfin de la vie.
- Une blessure disparaît seule après 15 minutes : sans médecin en ligne, le joueur n'est jamais bloqué.

### Lot 2 : appel au 15 et fiche
- **`/15 message`** : même principe que le `/17` de la police. Les médecins voient le message, le nom et la distance. L'un d'eux prend l'appel.
- **Fiche patient** : blessures, soins reçus, médecin et date. Visible par les médecins et par le patient.
- **Facture** : le médecin propose un prix, le patient accepte. Jamais de débit automatique.

### Lot 3 : hôpital
- Lits : un patient allongé récupère plus vite.
- Pharmacie : vendeur de l'inventaire limité aux objets médicaux.
- Certificat médical, demandé pour le permis d'arme si le maire le veut.

## Hors périmètre

- Faim, soif et endurance : elles appartiennent à `union_sbox_status`.
- Maladies, drogues et dépendance. Ambulance : voir Véhicules. Mort définitive du personnage.

## Règles du serveur

- Le serveur crée les blessures à partir des dégâts de DXRP. Le joueur n'en déclare jamais.
- Deux blessures au plus en même temps, pour rester jouable.
- Mort puis réapparition : plus aucune blessure.
- Déconnexion avec une blessure : elle est toujours là au retour. Se déconnecter ne soigne pas.
- Un soin demande d'être à moins de 2 mètres, immobile, et consomme l'objet **à la fin** seulement.

## Liens

| Module | Ce qui est échangé |
|---|---|
| Inventaire | Objets de soin. **Demande la porte d'entrée du catalogue** et un effet à l'utilisation |
| Banque | Paiement de la facture |
| Papiers | Certificat médical |
| Statuts | Aucun lien au lot 1 : le module ne dépend pas de sa réécriture |

## Critères de réussite

1. Une balle fait saigner ; un bandage arrête la perte de vie.
2. Un soin interrompu ne consomme pas l'objet.
3. À deux : `/15`, appel pris, soin, facture payée, fiche écrite.
4. Un citoyen ne peut ni réduire une fracture ni ouvrir la fiche d'un autre.
5. Sans médecin connecté, tout se soigne avec le temps.

## Questions à trancher

1. Un saignement peut-il tuer ? **Conseil : non**, il s'arrête à 10 points de vie.
2. À combien fixer le délai de réapparition pour laisser venir un médecin ? **Conseil : 2 minutes s'il y a un médecin, sinon le délai actuel.** À vérifier : DXRP permet-il de le changer par joueur ?
3. Le médecin est-il payé aussi par la ville ? **Conseil : oui**, une petite prime par soin, sinon personne ne joue médecin.
