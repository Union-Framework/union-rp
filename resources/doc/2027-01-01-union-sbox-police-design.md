# Design : union-sbox-police (ordinateur de police)

**État :** validé et codé le 2027-01-01. Reste à essayer en jeu : voir le README de l'addon.
**Date :** 1er janvier 2027

## But

Donner une mémoire à la police de Union-RP. DXRP gère déjà les amendes, avis de recherche, mandats et arrestations, mais aucun casier n'y a été trouvé. L'addon ajoute un casier durable, un écran pour s'en servir et les appels au 17.

## Objectifs

1. Un policier trouve la fiche d'un citoyen, même déconnecté, et voit son passé.
2. Il agit depuis la fiche : amende, avis de recherche, demande de mandat, note.
3. Un citoyen appelle la police avec `/17`, et un policier prend l'appel en charge.
4. Les données ne dépendent pas de l'écran, pour pouvoir les afficher ailleurs plus tard.

## Hors périmètre

- Preuves et saisies d'objets : elles dépendent de l'inventaire `.csx`.
- Ordinateur physique posé au commissariat ou dans un véhicule, marqueur GPS, plaques d'immatriculation.
- Application de téléphone : elle ira dans le futur addon téléphone d'Union-RP.
- Remplacer les commandes ou les règles de police de DXRP.

## À éviter absolument

- Une deuxième règle qui contredit DXRP sur les mandats, amendes ou arrestations.
- Un casier perdu ou remplacé par un casier vide après une erreur de lecture.
- Des données du casier envoyées à un joueur qui n'est pas policier.

## Approches étudiées

| Approche | Avantage | Inconvénient |
|---|---|---|
| Application du téléphone DXRP | mobile, intégrée | petit écran, à activer dans le mode de jeu |
| **Ordinateur plein écran (choisi)** | place pour la liste et la fiche côte à côte | fenêtre à construire |

Raison du choix : l'utilisateur prévoit son propre addon de téléphone et ne veut donc pas s'appuyer sur celui de DXRP.

## Ce que voit le policier

Ouverture avec **F8** ou `/police`, fermeture avec F8 ou Échap. La touche ne fait rien pour les autres métiers.

```
+--------------------------------------------------------------------+
| POLICE - UNION RP      [Citoyens] [Recherchés] [Appels 2]       X  |
+----------------------+---------------------------------------------+
| Rechercher : dup___  |  Jean DUPONT                 RECHERCHÉ      |
|                      |  Connecté - Citoyen - Permis d'arme : oui   |
| > Jean Dupont     *  |  [Amende] [Recherche] [Mandat] [Note]       |
|   Marie Dupuis       |---------------------------------------------|
|                      |  01/01 14:20  Recherché   Vol   Lt. Martin  |
|                      |  31/12 21:05  Arrestation                   |
|                      |  31/12 20:58  Amende 500  Excès Lt. Martin  |
+----------------------+---------------------------------------------+
```

- **Citoyens :** sans recherche, les joueurs connectés. Avec au moins 2 lettres, aussi les citoyens déconnectés qui ont une fiche. 20 résultats au maximum.
- **Recherchés :** les joueurs connectés recherchés ou visés par un mandat, avec le motif de l'avis de recherche.
- **Appels :** les appels ouverts, du plus récent au plus ancien, avec le message, le nom, la distance et le policier qui s'en charge.
- Pour un citoyen déconnecté, seule l'action Note est active.
- L'historique affiche les 50 entrées les plus récentes.
- Si le policier change de métier, la fenêtre se ferme et ses données sont effacées côté joueur.

## Règles

### Accès

- Lecture et actions : métiers portant l'étiquette Police de DXRP (`IsPoliceRole`).
- Effacer une entrée : métiers portant l'étiquette Chief (`IsChiefRole`).
- Le maire n'a pas accès au casier ni aux appels. Il ouvre l'ordinateur pour lancer un avis de recherche ; seuls lui et le capitaine de police le peuvent (règle ajoutée le 2027-01-01).
- Le serveur identifie l'appelant par le réseau et vérifie son métier à chaque demande. Un identifiant envoyé par le joueur ne sert qu'à désigner la cible.

### Casier

- Une fiche par compte Steam, avec le dernier nom RP connu. Elle est créée à la première entrée.
- Chaque entrée contient : identifiant, type, date UTC, texte, montant, auteur (compte et nom), état effacé ou non.
- Une entrée effacée disparaît de l'écran mais reste dans le fichier, avec l'auteur et la date de l'effacement.
- Les textes saisis font 200 caractères au maximum et passent par `GameManager.ModerateText`.

### Actions

| Action | Appel DXRP | Ce qui est écrit au casier |
|---|---|---|
| Amende | `Governance.IssueFineHost` | « Amende émise », montant et motif |
| Avis de recherche | `Governance.WantedHost` | l'avis, une fois constaté dans DXRP |
| Mandat | `Governance.WarrantHost`, demande seulement | le mandat, une fois approuvé |
| Note | aucun | la note |

- L'addon contrôle avant l'amende les refus qu'il peut prévoir : argent désactivé, cible du gouvernement, soi-même, montant nul ou au-dessus de `FineMaxAmount`. DXRP affiche lui-même les autres refus.
- Une action par policier toutes les `WantedCooldown` secondes, et au moins 2 secondes.

### Relevé automatique

Chaque seconde, le serveur compare l'état de DXRP à l'état précédent, pour les joueurs connectés :

- `WantedReasons` et le statut `wanted` : nouvel avis de recherche, avec motif ;
- le statut `warrant` : nouveau mandat ;
- `Prisoners` : nouvelle arrestation.

Le relevé capte aussi ce qui est fait avec les commandes de DXRP. Si l'action vient de l'ordinateur et date de moins de 3 secondes, son auteur est ajouté à l'entrée. Pour un mandat, l'auteur est le demandeur lu dans `PendingWarrants`, car l'approbation peut venir bien plus tard. Sinon, l'auteur reste vide. La première observation d'un joueur sert de référence et n'écrit rien, pour éviter un doublon après une reconnexion ou un redémarrage.

### Appels au 17

- `/17 <message>` : ouvert à tous, 60 secondes entre deux appels, 200 caractères.
- L'appel garde la position du joueur au moment de l'envoi. Les policiers connectés reçoivent une notification.
- États : ouvert, pris en charge, clos. Le citoyen est prévenu quand un policier prend son appel.
- Un appel se ferme seul après 15 minutes. Les appels restent en mémoire et disparaissent au redémarrage.
- DXRP a déjà `/911` (aussi `/112` et `/999`), une alerte immédiate sans message aux services. `/17` la complète et ne la modifie pas. `/17` et `/police` ne sont pris ni par DXRP ni par les addons installés.
- Sans policier connecté, le citoyen en est averti et l'appel n'est pas créé.

## Sauvegarde

- Dossier `union-police/citizens/<steamid>.json` dans `FileSystem.Data`, côté serveur.
- Même méthode que `uix_store.csx` : deux copies alternées, somme de contrôle, relecture après écriture.
- Fiche illisible : elle est signalée à l'écran et dans les journaux, et refuse toute écriture. Elle n'est jamais remplacée.
- Les fiches sont chargées en mémoire au démarrage pour la recherche.
- Une écriture ratée annule l'entrée et prévient le policier.

## Construction

Nouveau projet `resources/union-sbox-police`, type addon, parent `dxura.rp`, entièrement en `.csx`.

| Fichier | Rôle |
|---|---|
| `upd_model.csx` | données |
| `upd_store.csx` | sauvegarde |
| `upd_rules.csx` | règles, sans dépendance à DXRP |
| `upd_game.csx` | seul fichier qui parle à DXRP |
| `upd_service.csx` | composant `[AddonService]`, réseau, touche, relevé |
| `upd_commands.csx` | `/17` et `/police` |
| `upd_ui.csx`, `upd_style.csx` | ordinateur |

- Préfixe `Upd` sur toutes les classes : les scripts n'acceptent pas les namespaces.
- Limites de Breen à respecter : `union-sbox-inventory/csx/REPRISE.md`, section « Faits utiles ».
- Réponses envoyées au seul policier demandeur (`Rpc.FilterInclude`), en JSON, comme dans l'inventaire.
- F7, I et K sont pris par l'inventaire, F6 par s&box. F8 n'apparaît ni dans les réglages par défaut de s&box, ni dans les addons installés, ni dans le code de DXRP. La liste des touches configurables de DXRP n'a pas été trouvée : à confirmer en jeu.

## Vérification

1. Tests automatiques de `upd_rules.csx` et `upd_store.csx` avec le SDK .NET et un faux jeu : accès, relevé, doublons, effacement, pannes d'écriture, fichier corrompu.
2. Essai seul dans l'éditeur : chargement des scripts, F8, Échap, saisie de texte, redémarrage.
3. Essai à deux joueurs sur serveur : un policier et un citoyen, chaque action, appel au 17, perte du métier, demande forgée par un non-policier.

L'étape 3 demande deux comptes et la publication de l'addon. Elle conditionne la mise en service.

## Limites connues

- Le paiement d'une amende n'est pas connu : aucun événement public n'a été trouvé.
- Une amende refusée par DXRP pour une raison non prévue pourrait être notée « émise ».
- Les amendes tapées avec `/fine` n'entrent pas au casier.
- L'auteur d'une arrestation n'est pas connu.
- Un changement de statut qui dure moins d'une seconde peut être manqué.
- Il n'est pas vérifié qu'un addon puisse appeler les scripts d'un autre. À contrôler avant de brancher le futur téléphone.

## Choix faits par Claude, à corriger si besoin

- Touche F8 et ouverture possible partout, sans ordinateur physique.
- Le maire n'a pas accès au casier ni aux appels. Il ouvre l'ordinateur pour lancer un avis de recherche ; seuls lui et le capitaine de police le peuvent (règle ajoutée le 2027-01-01).
- Le casier suit le compte Steam, pas le personnage : aucun système de personnages n'est actif.
- Appels limités à un par minute et fermés après 15 minutes.
