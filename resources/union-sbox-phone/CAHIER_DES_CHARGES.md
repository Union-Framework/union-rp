# Cahier des charges : Union Téléphone

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

## But

Un téléphone Union-RP : il rassemble ce que les modules savent faire, et il faut le posséder pour s'en servir.

**Décidé par l'utilisateur :** c'est un addon à lui, qui ne s'appuie pas sur l'écran de téléphone de DXRP.

## Ce que DXRP fait déjà

- Numéro par joueur, appels avec voix, double appel, mise en attente, sonneries.
- Messages, groupes, photos, réactions, contacts, blocage, messages aux joueurs déconnectés.
- Magasin d'applications. Un addon peut ajouter la sienne : Citizen ID le fait déjà en `.csx`.

## Approches

| Approche | Pour | Contre |
|---|---|---|
| A. Ajouter des applications au téléphone DXRP | rapide, méthode déjà prouvée | ce n'est pas ton téléphone |
| **B. Ton écran, avec les appels et messages de DXRP derrière (conseillée)** | ton style, et la voix déjà faite | à prouver par un essai court |
| C. Tout refaire, appels compris | liberté totale | des semaines de travail, et deux numéros par joueur |

B respecte ta décision sans refaire la voix. **Si l'essai échoue, A sert de repli** et les applications restent les mêmes.

## Ce que le module fait

### Lot 1 : le téléphone
- Il faut l'objet `phone` de l'inventaire. Le perdre ou se le faire voler coupe l'accès.
- Écran d'accueil, heure, notifications, appels, messages et contacts.
- **17 et 15 :** appeler la police ou les secours avec un message, sans passer par le chat.

### Lot 2 : applications Union
| Application | Contenu | Dépend de |
|---|---|---|
| Banque | solde, historique, virement à un contact | Banque |
| Annonces | vendre, chercher, proposer un service. Payant, 24 h | rien |
| Papiers | voir et montrer sa carte | Papiers |
| Garage | où est ma voiture | Véhicules |
| Missions | prendre une mission | Métiers |

Une application dont le module manque n'apparaît pas.

### Lot 3 : usages RP
- Batterie, mode avion, localisation partagée avec un contact.
- La police relève les derniers appels d'un téléphone saisi, avec un mandat.

## Hors périmètre

- Ordinateur de police : il existe déjà, sur F8. Jeux, musique, vrai accès à Internet, réseau social avec photos.

## Ce que voit le joueur

```
+------------------+
| 14:32      75 %  |
|                  |
|  [Appels] [SMS]  |
|  [17/15] [Banque]|
|  [Annonces]      |
|  [Papiers]       |
|                  |
|  2 messages      |
+------------------+
```

Petit, en bas à droite, pour continuer à voir le jeu. On peut marcher, pas courir ni tirer.

## Règles du serveur

- Le téléphone n'accorde aucun droit : chaque application repasse par les contrôles de son module. Un virement suit les règles de la banque.
- Fermé d'office si le joueur est mort, menotté, assommé ou perd l'objet.
- Messages : 200 caractères, filtrés par la modération de DXRP, 1 par seconde au plus.
- Annonces : 3 par joueur, retirées par un administrateur si besoin.

## Liens

- **Police :** `/17` existe et crée l'appel. Le téléphone utilise la même fonction.
- **Banque :** la carte bancaire reste-t-elle exigée pour un virement ? Oui, comme au distributeur.
- À contrôler : qu'un addon puisse appeler les scripts d'un autre **sur un vrai serveur**. La banque et l'inventaire le font déjà dans l'éditeur.

## Critères de réussite

1. Sans l'objet `phone`, rien ne s'ouvre.
2. À deux : appel avec voix, message reçu, message reçu après reconnexion.
3. Un virement par téléphone et un virement au distributeur donnent le même historique.
4. Banque absente : pas d'application Banque, et aucune erreur.

## À faire en premier

Un essai d'une journée au plus : ouvrir un écran Union, lancer un appel DXRP depuis lui et cacher le téléphone d'origine. Le résultat choisit entre A et B.

## Questions à trancher

1. L'approche B te va-t-elle ?
2. Quelle touche ? **Conseil : F9**, à confirmer en jeu. Ou la touche actuelle du téléphone DXRP, s'il est caché.
3. Jeter son téléphone change-t-il de numéro ? **Conseil : non**, le numéro suit le joueur.
