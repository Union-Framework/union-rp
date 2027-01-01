# Cahier des charges : Union Véhicules

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

## But

Une voiture appartient à quelqu'un. On l'achète, on la gare, et on la retrouve le lendemain avec ses bosses et son plein.

## Ce que DXRP fait déjà

- **Conduite complète :** moteur, boîte, suspension, pneus, klaxon, phares, clignotants, sirène, régulateur.
- **Dégâts :** bosses, vitres, pneus crevés, roues arrachées, feu, épave. Réparation avec une clé.
- **Carburant :** essence, gazole, électrique, pompes, bidon.
- **Serrure et clés :** verrouiller, forcer au pied-de-biche, clés selon l'étiquette du métier.
- **Place de véhicule :** point qui fait apparaître un modèle et permet de le rappeler. Dépanneuse avec plateau et treuil.
- **Modèles fournis :** berline, voiture de police, kart, voiturette, trottinette, scooter, dépanneuse.

**Ce qui n'a pas été trouvé :** propriétaire durable, garage, plaque, coffre, concession, fourrière.

## Ce que le module fait

### Lot 1 : posséder une voiture
- **Concession :** un vendeur, une liste, un prix. Le véhicule est livré au garage.
- **Garage :** points placés par un administrateur. On y sort et on y range ses véhicules.
- **Ce qui est gardé :** modèle, plaque, carburant, état, garage.
- **Plaque :** 7 caractères, unique, visible en regardant la voiture. La police la cherche dans son ordinateur.
- **Clés :** le propriétaire prête un double à un joueur et peut le reprendre.

### Lot 2 : coffre et fourrière
- **Coffre :** même écran que les coffres de l'inventaire. 12 à 40 cases selon le modèle. Fermé si la voiture est verrouillée.
- **Fourrière :** un policier y envoie une voiture avec un motif. Le propriétaire paie pour la reprendre.
- **Réparation au garage :** plus chère qu'un mécanicien, pour ne pas lui prendre son travail.

### Lot 3 : services et apparence
- Ambulance et véhicules de service, réservés au métier en service.
- Peinture, revente entre joueurs avec échange de la plaque.

## Hors périmètre

- Refaire la conduite, les dégâts ou le carburant. Nouveaux modèles 3D au lot 1. Courses, avions, bateaux.

## Règles du serveur

- **Un véhicule existe une seule fois** : au garage, en ville ou en fourrière. Le changement d'état est écrit avant l'apparition de la voiture.
- Une voiture sortie par joueur, 5 possédées au plus (réglable).
- Propriétaire déconnecté : sa voiture rentre au garage après 10 minutes, si personne n'est dedans.
- Redémarrage du serveur : tout ce qui était en ville revient au garage, avec son état.
- Épave : récupérée au garage contre 20 % du prix, jamais perdue.
- Une voiture volée reste au nom de sa victime, comme les armes.

## Liens

| Module | Ce qui est échangé |
|---|---|
| Banque | Achat, fourrière, réparation |
| Inventaire | Coffre (lot 2), clés |
| Police | Recherche par plaque, mise en fourrière |
| Papiers | Permis de conduire affiché lors d'un contrôle |
| Interface | `union-sbox-ui` a un compteur de vitesse, mais en C# : il ne marchera pas sur un serveur. Garder celui de DXRP |

## Critères de réussite

1. Acheter, sortir, cabosser, ranger, redémarrer : la voiture revient avec ses bosses et son carburant.
2. Couper le serveur pendant une sortie : ni doublon, ni perte.
3. À deux : clé prêtée, puis reprise ; l'autre ne peut plus ouvrir.
4. Un joueur ne peut pas sortir la voiture d'un autre.

## À vérifier en premier

- Un script peut-il faire apparaître un véhicule DXRP et **remettre ses dégâts** ? Si non, on garde le carburant et un état global en pourcentage.
- Peut-on donner les clés à un joueur précis, et pas seulement à un métier ?

## Questions à trancher

1. Prix de la berline ? **Conseil : 15 000 $**, soit environ cinq heures de travail.
2. Une voiture détruite est-elle perdue ? **Conseil : non**, 20 % du prix pour la retrouver.
3. La carte prévue a-t-elle assez de routes et de places ? À regarder avant de placer les garages.
