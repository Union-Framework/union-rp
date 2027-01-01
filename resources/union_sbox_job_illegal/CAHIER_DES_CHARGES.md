# Cahier des charges : Union Métiers illégaux

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

## But

Des activités risquées entre le petit vol et le grand braquage, qui font jouer les voleurs **et** la police.

## Ce qui existe déjà

| Où | Quoi |
|---|---|
| DXRP | Cannabis, méthamphétamine, imprimantes à billets, braquage de banque, tireur à gages, tueur fou, vendeur clandestin |
| Workshop | Cocaine Factory : plantation, presse, conditionnement, acheteur |
| Banque Union | Argent sale, blanchisseurs, braquage du coffre et des distributeurs |
| Inventaire Union | Marché noir |

**Conséquence :** la drogue et la banque sont couvertes. Ce module n'en ajoute pas.

## Ce que le module fait

### Lot 1 : braquage de commerce et receleur
- **Braquage de commerce :** viser le vendeur avec une arme 30 secondes. La police est prévenue à la moitié. Butin proposé : 300 à 900 $ en argent sale.
- **Receleur :** achète les objets volés en argent sale, à 40 % de leur prix. Il change de place à chaque redémarrage.
- **Objets volés :** marqués par le serveur. Le vendeur normal les refuse. Un policier qui fouille voit la marque.

### Lot 2 : cambriolage et vol de voiture
- **Cambriolage :** crocheter la porte avec un petit jeu d'adresse, puis fouiller 3 meubles au plus. Le coffre des habitants n'est jamais touché.
- **Vol de voiture :** livrer une voiture demandée par le receleur. Elle passe en fourrière, et la victime la reprend gratuitement.

### Lot 3 : réputation
- Elle monte avec les coups réussis et baisse avec les arrestations.
- Elle ouvre de meilleurs prix, des commandes plus grosses et l'atelier clandestin de Fabrication.
- Go-fast : livrer un sac avant la fin du temps, avec la police prévenue de la zone.

## Hors périmètre

- Nouvelle drogue, nouveau braquage de banque, enlèvement, territoires de gangs.
- Un « métier voleur » obligatoire : **tout citoyen** peut tenter le coup.

## Règles du serveur

- **Il faut des policiers :** 1 connecté pour un commerce, 2 pour un cambriolage ou une voiture. Sinon l'action est refusée, avec un message clair.
- **Temps d'attente :** 15 minutes par commerce, 30 par logement, 20 par joueur après un coup réussi.
- **Victime protégée :** pas de cambriolage si aucun habitant n'est connecté.
- Le butin est tiré et donné par le serveur. Mort ou arrestation pendant l'action : rien.
- **Lien avec l'avis de recherche :** la règle Union le réserve au maire et au capitaine. Le module envoie donc une **alerte avec la position**, jamais un avis automatique.
- Le gain par heure reste sous celui d'un braquage de distributeur et au-dessus d'un métier légal.

## Liens

| Module | Ce qui est échangé |
|---|---|
| Inventaire | Vendeurs à braquer, objets volés. **Demande la porte d'entrée du catalogue** et une marque « volé » sur un objet |
| Banque | Argent sale et blanchiment |
| Police | Alerte, qui arrive dans la liste des appels |
| Logement, Véhicules | Obligatoires pour le lot 2 |
| Fabrication | Outil de crochetage |

## Critères de réussite

1. À deux : le braquage alerte le policier, et une arrestation pendant l'action annule le butin.
2. Sans policier connecté, rien ne se lance.
3. Un objet volé est refusé par le vendeur normal et accepté par le receleur.
4. Redémarrer le serveur ne remet pas les temps d'attente à zéro.

## Questions à trancher

1. Garder Cocaine Factory ? **Conseil : oui**, il est complet. À vérifier : paie-t-il en argent propre ? Si oui, il contourne le blanchiment.
2. Même question pour la méthamphétamine et le cannabis de DXRP.
3. Le vol entre joueurs (fouiller quelqu'un qui a les mains en l'air) ? **Conseil : plus tard**, il demande des règles RP écrites.
