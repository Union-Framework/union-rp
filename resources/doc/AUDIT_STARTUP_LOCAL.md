# Audit du démarrage local de Union-RP

**Date de l’audit :** 26 décembre 2026  
**Périmètre :** vérifications en lecture seule de l’environnement local, du dépôt parent et des modules présents. Aucun serveur n’a été lancé et aucun test Lua ou jeu n’a été exécuté.

## Résumé

L’architecture proposée est cohérente avec le fonctionnement du runtime Lua `roleplaydev.roleplay` : le dépôt parent doit synchroniser les sources dans les emplacements Lua attendus, puis le runtime doit découvrir les manifestes, résoudre les dépendances et charger les fichiers. Le script de synchronisation ne doit pas devenir un second chargeur de modules.

Le principal blocage local est que l’installation détectée contient le jeu DXRP (`dxura.rp`), mais pas le runtime Lua `roleplaydev.roleplay` ciblé par les dépôts Union. La présence de s&box et de `sbox-server.exe` est confirmée, mais Union-RP ne peut pas encore être lancé ou validé dans le runtime prévu.

Le push demandé pendant la finalisation a confirmé que GitHub redirige l’ancien dépôt Economy vers `union-sbox-bank`. Le dépôt parent et son fichier `.gitmodules` sont maintenant alignés sur le nom canonique `union-sbox-bank`. L’identifiant d’addon Lua reste `union_economy` afin de préserver les dépendances existantes.

## 1. Environnement local

| Élément | Constat |
| --- | --- |
| s&box | Installé dans `D:\SteamLibrary\steamapps\common\sbox` ; Steam confirme l’application 590830 et le dossier d’installation `sbox`. |
| Éditeur | Les fichiers de l’installation s&box, dont `sbox-dev.exe` et le dossier `editor`, sont présents. L’éditeur n’a pas été lancé pendant l’audit. |
| Serveur dédié | `D:\SteamLibrary\steamapps\common\sbox\sbox-server.exe` est présent. Aucun processus `sbox-server` n’était en cours lors de la vérification. |
| Copie locale du serveur | Une installation de serveur s&box a été trouvée dans le dépôt parent. Elle a été déplacée, sans supprimer ses fichiers, dans `D:\NEW\Gameplay\sbox\union-rp-server-local`. Son `start.bat` démarre `dxura.rp` (DXRP), pas le runtime `roleplaydev.roleplay` choisi par le projet. Le script local a été ajusté pour son nouvel emplacement et n’est pas suivi par Git. |
| Runtime Lua visé | `roleplaydev.roleplay` n’a pas été trouvé dans les données locales de s&box. Le chemin attendu sous les données du jeu, `data\roleplaydev\roleplay\roleplay\lua`, n’existe pas actuellement. |
| Jeu de rôle local | Les données `data\dxura\rp` et l’élément Workshop 3828727085 existent. Son manifeste local l’identifie comme **DXRP**, package `dxura.rp` : ce n’est pas le package Lua `roleplaydev.roleplay` référencé dans les documents Union. |
| PostgreSQL | Aucun processus PostgreSQL n’a été détecté et le port local 5432 ne répond pas. `psql` n’est pas sur le PATH et les emplacements d’installation Windows habituels n’ont pas été trouvés. La lecture du gestionnaire de services a été refusée par Windows : l’installation de PostgreSQL n’est donc pas entièrement confirmée. |

Le runtime Roleplay documente son dossier Lua sous `roleplay/lua` dans son espace de données, y compris pour un serveur dédié. Le chemin complet dépend de la racine de données que s&box attribue au package. Le runtime copie et charge les gamemodes et addons depuis cette zone de données. [Source du runtime : LuaSource](https://sbox.game/roleplaydev/roleplay/source?file=Framework%2FScripting%2FLuaSource.cs)

## 2. Dépôts et état Git

Le dépôt parent est `D:\NEW\Gameplay\sbox\union-rp`, branche `main`, distant `https://github.com/Union-Framework/union-rp.git`. Son fichier `.gitmodules` référence sept modules sous l’organisation `kitotake`.

| Module | Révision locale observée | État observé avant la création de ce rapport |
| --- | --- | --- |
| framework | `c3dd837` | Propre |
| gamemode | `06e715b` | Propre |
| characters | `2e44eed` | Propre |
| inventory | `3070865` | Propre |
| jobs | `fc02a48` | Propre |
| bank (addon id `union_economy`) | `9902cb2` | Cycle de vie partagé initialisé et commit poussé |
| UI | `8954d6d` | Cycle de vie partagé initialisé et commit poussé |

L’état initial observé pendant l’audit avait le sous-module Economy déplacé localement sous `union-sbox-bank`. GitHub a ensuite confirmé que le dépôt a été déplacé vers `https://github.com/kitotake/union-sbox-bank.git`. Le changement de chemin du sous-module et de son URL est inclus dans les changements du parent en cours de publication. Le nom interne de l’addon reste `union_economy` dans son manifeste et dans ses dépendances.

## 3. Manifestes et correspondance des sources

Les sept manifestes trouvés sont du JSON valide et leurs identifiants correspondent aux dossiers d’addons. Les trois chemins d’entrée déclarés par le gamemode et Jobs existent. Tous déclarent `apiVersion: 1`.

| Dépôt source | Dossier Lua dans le dépôt | Destination attendue sous `roleplay/lua/` |
| --- | --- | --- |
| `union-sbox-framework` | `lua/addons/union_framework/` | `addons/union_framework/` |
| `union-sbox-characters` | `lua/addons/union_characters/` | `addons/union_characters/` |
| `union-sbox-inventory` | `lua/addons/union_inventory/` | `addons/union_inventory/` |
| `union-sbox-jobs` | `lua/addons/union_jobs/` | `addons/union_jobs/` |
| `union-sbox-bank` (addon id `union_economy`) | `lua/addons/union_economy/` | `addons/union_economy/` |
| `union-sbox-ui` | `lua/addons/union_ui/` | `addons/union_ui/` |
| `union-sbox-gamemode` | `lua/gamemodes/unionrp/` | `gamemodes/unionrp/` |

Les addons Characters, Inventory, Jobs, Economy et UI déclarent `union_framework` comme dépendance, avec une contrainte `^0.1.0`, et ciblent `unionrp`. Le manifeste du framework ne dépend pas d’un autre addon. Le gamemode `unionrp` dépend du gamemode `base` et déclare ses entrées `shared`, `server` et `client`. La disponibilité de `base` ne peut pas être vérifiée tant que le runtime ciblé n’est pas présent.

Le manifeste Jobs fournit explicitement ses entrées `sh_init.lua`, `sv_init.lua` et `cl_init.lua`. Les autres addons s’appuient sur le chargement automatique des fichiers préfixés `sh_`, `sv_` et `cl_`, mécanisme prévu par le runtime. Le registre Roleplay scanne `lua/addons/*/addon.json`, valide les dépendances et les versions, puis charge les dépendances avant les addons qui en dépendent. [AddonRegistry](https://sbox.game/roleplaydev/roleplay/source?file=Framework%2FScripting%2FAddons%2FAddonRegistry.cs) · [AddonManifest](https://sbox.game/roleplaydev/roleplay/source?file=Framework%2FScripting%2FAddons%2FAddonManifest.cs)

**Point de chemin :** le framework Union est un addon `union_framework`, donc sa destination est `lua/addons/union_framework/`. Le répertoire `lua/framework/` appartient au runtime Roleplay et ses fichiers de base viennent du package. La synchronisation ne doit pas y copier le code Union. [LuaRealm](https://sbox.game/roleplaydev/roleplay/source?file=Framework%2FScripting%2FLuaRealm.cs)

## 4. État fonctionnel et persistance

| Composant | État constaté |
| --- | --- |
| Framework | Cycle de vie des modules, registre de services et journalisation présents. Permissions complètes, validation réseau et persistance restent à développer. |
| Characters | Logique serveur présente, stockage en mémoire ; perte des données au redémarrage/rechargement. Non validé dans s&box. |
| Inventory | API en mémoire présente ; pas de persistance ni de liaison réseau/jeu déclarée. Démo React distincte du jeu. |
| Jobs | API en mémoire présente ; pas de persistance. Non validé dans s&box. La documentation du module référence encore des hooks DarkRP et des permissions du gamemode `base`; leur compatibilité avec le runtime cible doit être confirmée. |
| Economy / Bank | Squelette uniquement : pas encore de comptes, soldes, transferts ni persistance. |
| UI | Squelette uniquement : aucun HUD ni menu implémenté. |
| Gamemode | Définition et points d’entrée de base ; pas encore de composition serveur de gameplay. |

PostgreSQL ne doit donc pas bloquer le premier lancement de validation : les modules n’ont pas encore de couche de persistance à utiliser. Il faudra l’ajouter quand les contrats de stockage seront définis.

## 5. Architecture de synchronisation recommandée

1. Garder les dépôts Git comme sources de vérité et `union-rp` comme point d’orchestration et de versionnage des révisions de modules.
2. Créer `Sync-Sources.ps1` avec une table explicite dépôt → sous-dossier Lua de destination. La cible de données doit être passée ou détectée à partir du runtime confirmé, pas devinée.
3. Ajouter un mode `-WhatIf` qui affiche les copies, conflits et suppressions potentielles avant toute action. Le comportement normal doit préserver `framework.json` et les autres configurations locales du runtime.
4. Synchroniser uniquement les dossiers Union listés dans la table ci-dessus. Ne pas copier le cœur du runtime dans `lua/framework/`.
5. Signaler les fichiers obsolètes et les conflits. Ne supprimer un fichier de destination qu’après une comparaison explicite avec les sources et une prévisualisation.
6. Produire un résumé par addon : source, destination, révision, fichiers copiés, fichiers conservés et erreurs.

Le mode éditeur et le serveur dédié peuvent avoir des racines de données distinctes. Le script devra accepter une destination pour chacun et ne pas supposer que le dossier de l’éditeur est celui du serveur.

## 6. Démarrage et commandes

Le binaire local détecté est :

```text
D:\SteamLibrary\steamapps\common\sbox\sbox-server.exe
```

Les documents s&box indiquent que le serveur accepte `+game` avec l’identifiant d’un package, et qu’un projet local peut être passé avec le chemin de son fichier `.sbproj`. La documentation Windows donne la forme suivante pour un projet local :

```powershell
.\sbox-server.exe +game "C:\Projects\My Game\mygame.sbproj"
```

Cette commande est un exemple officiel, **pas une commande de lancement Union-RP prête à exécuter** : le dépôt ne contient aucun `.sbproj`, et le package `roleplaydev.roleplay` ciblé n’a pas été détecté dans l’installation locale. Le nom de package et les paramètres précis du futur lancement Union-RP restent donc à confirmer après installation du bon runtime. [Serveurs dédiés](https://sbox.game/dev/doc/networking/dedicated-servers/) · [Lancer un projet local](https://sbox.game/dev/doc/networking/dedicated-servers/running-local-projects)

Aucun script `*.ps1` de vérification ou de démarrage n’a été trouvé dans le dépôt parent. Aucun lancement réel ni test d’éditeur n’a été effectué pendant cet audit.

## 7. Points bloquants

1. Installer ou localiser le package exact `roleplaydev.roleplay`, puis confirmer son dossier de données et sa version Lua API.
2. Garder le dépôt Git nommé `union-sbox-bank` et l’addon runtime nommé `union_economy`; documenter clairement cette correspondance dans le script de synchronisation.
3. Vérifier dans le runtime installé que le gamemode `base` et les services de permissions utilisés par Jobs existent avec les API attendues.
4. Définir comment le package Roleplay sera sélectionné dans l’éditeur et le serveur local. La commande finale ne peut pas être fixée à partir de l’installation actuelle.
5. Choisir ensuite les règles de synchronisation des fichiers supprimés et des configurations locales.

PostgreSQL n’est pas un blocage du premier lancement mémoire ; son état d’installation est simplement non confirmé.

## 8. Feuille de route

1. Confirmer le runtime voulu et l’installer dans s&box ; relever son package ident, sa version et le chemin effectif `roleplay/lua`.
2. Conserver le chemin et l’URL canoniques `union-sbox-bank` dans le parent; conserver `union_economy` comme identifiant runtime tant qu’aucune migration de dépendances n’est planifiée.
3. Écrire `Sync-Sources.ps1` avec `-WhatIf`, vérification des manifestes et rapport, sans toucher au cœur du runtime ni aux configurations locales.
4. Synchroniser les sources, puis contrôler avec les diagnostics du runtime que `unionrp` et les addons sont découverts et que leurs dépendances sont résolues.
5. Démarrer d’abord en éditeur, puis sur serveur dédié avec la commande correspondant au package réellement installé. Examiner les journaux et tester à un joueur.
6. Valider les APIs serveur des modules et l’autorité des données ; connecter ensuite l’interface de jeu.
7. Ajouter PostgreSQL lorsque les contrats de persistance des modules sont prêts. Mesurer la capacité avant d’adopter un objectif de 128 joueurs.

## Sources et limites

- Documentation et code source officiels Roleplay consultés pour le registre des addons, les manifestes, le chargement Lua et le dossier de données : liens cités dans les sections ci-dessus.
- Documentation officielle s&box consultée pour la forme de lancement du serveur dédié et des projets locaux.
- Les informations d’installation et de Git proviennent de l’état local observé le 26 décembre 2026. L’accès au gestionnaire de services Windows étant refusé, l’état d’installation de PostgreSQL n’a pas pu être établi complètement.
