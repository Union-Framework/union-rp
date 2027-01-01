# Cahier des charges : Union Métiers

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

Le dossier ne contenait que du cache s&box (`.sbox/`), aucun code.

## But

Donner quelque chose à faire aux métiers légaux. Aujourd'hui, un citoyen touche un salaire, même sans rien faire.

## Ce que DXRP fait déjà

- Un métier se crée sur le **portail DXRP**, pas dans le code : nom, couleur, tenue, salaire, équipement, places, vote ou élection, métier
  exigé avant, temps de jeu, liste blanche par rang.
- Changer de métier, renvoi par vote, métiers groupés, étiquettes (police, chef, maire…).
- Cuisinier, brasseur, mineur et forge, tireur à gages, gérant de cinéma : déjà jouables.

**Conséquence :** ce module ne redéfinit pas les métiers. Il ajoute des missions, des grades et un service.

## Ce que le module fait

### Lot 1 : missions et trois métiers
| Métier | Mission | Gain proposé |
|---|---|---|
| Livreur | Prendre un colis au dépôt, le porter à une adresse | 80 à 200 $ selon la distance |
| Éboueur | Vider 5 bacs, rapporter les sacs au centre | 250 $ la tournée |
| Taxi | Un joueur appelle avec `/taxi`, le prix suit la distance | payé par le client |

- **Prise de service** au point du métier. Hors service : pas de mission, pas de prime.
- **Une seule mission** à la fois, avec un repère sur l'écran et un temps limite.
- Points de départ et d'arrivée placés en jeu par un administrateur, comme les vendeurs de l'inventaire.

### Lot 2 : grades
- L'expérience se gagne par mission finie. Trois grades : débutant, confirmé, expert.
- Un grade augmente les gains (+10 %, +25 %) et ouvre des missions plus longues. Il est gardé quand on change de métier.

### Lot 3 : entreprises
- Un patron, des employés, une caisse à la banque, des salaires versés depuis la caisse.
- Mécanicien : répare avec la clé de DXRP et facture avec le terminal de paiement de la banque.

## Hors périmètre

- Police, médecin et métiers illégaux : chacun a son module.
- Créer des métiers en jeu. Un grade d'administration déguisé en métier.

## Règles du serveur

- Le serveur choisit la mission, l'adresse et le gain. Le joueur annonce seulement « j'ai fini », et le serveur vérifie le lieu.
- **Anti-abus :** durée minimale par mission selon la distance ; trop rapide, elle n'est pas payée et c'est noté dans les journaux.
- Le colis est remis par le serveur. Il ne se vend pas et disparaît avec la mission.
- Changement de métier, mort ou déconnexion : mission annulée, sans gain ni punition.
- Plafond de gain par heure, réglable, pour tenir l'économie.

## Liens

| Module | Ce qui est échangé |
|---|---|
| Banque | Versement des gains, caisse d'entreprise (lot 3) |
| Inventaire | Colis et sacs, si la porte d'entrée existe. Sinon, objet porté dans le monde |
| Véhicules | Camion de livraison et taxi. Le lot 1 marche avec les véhicules de DXRP |
| Téléphone | Application « Missions », plus tard |

## Critères de réussite

1. Un livreur finit une mission et reçoit l'argent une seule fois, même s'il insiste sur la touche.
2. Se téléporter à l'arrivée ne paie pas.
3. À deux : une course de taxi commandée, faite et payée.
4. Après un redémarrage, l'expérience et les points placés sont toujours là.

## Questions à trancher

1. Ces trois métiers te vont-ils pour commencer ? Autres idées simples : facteur, jardinier, pêcheur.
2. Garder le salaire automatique de DXRP ? **Conseil : oui, mais bas**, pour que les missions comptent.
3. Combien doit gagner un joueur actif par heure ? **Conseil : 3 000 $**, à comparer aux prix (sac premium 30 000 $, carte Diamant 200 000 $).
