# Rapport d’avancement — Union-RP

## Résumé

Union-RP est le projet roleplay global prévu pour s&box. Son dépôt parent, `Union-Framework/union-rp`, regroupe sept dépôts de modules indépendants. Les modules sont versionnés séparément et référencés par le dépôt parent.

Le code forme une base modulaire, pas encore un DarkRP jouable. Le runtime Lua ciblé est `roleplaydev.roleplay`, mais l’installation locale actuellement détectée contient DXRP (`dxura.rp`) et pas ce runtime. Le démarrage et le chargement effectif des addons restent donc à valider. Le détail de l’audit est dans [AUDIT_STARTUP_LOCAL.md](AUDIT_STARTUP_LOCAL.md).

## Architecture retenue

- **Moteur :** s&box.
- **Runtime Lua :** `roleplaydev.roleplay`, utilisé comme moteur de chargement et API s&box.
- **Gameplay :** les règles de Union-RP appartiennent aux dépôts Union. Le projet ne doit pas dériver du DarkRP du runtime ni recopier ses systèmes.
- **Gamemode :** `unionrp`, prévu pour dériver du gamemode générique `base`.
- **Interface :** les demos React sont autonomes et ne sont pas reliées au jeu. L’interface en jeu devra utiliser l’API UI du runtime.
- **Persistance :** pas encore implémentée. PostgreSQL n’est pas requis pour le premier lancement en mémoire.

## État des modules

### Framework

Le noyau contient l’enregistrement des modules, leur initialisation par environnement, un registre de services et la journalisation. Les permissions complètes, la validation réseau et la persistance restent à développer.

### Characters

Le service serveur gère la création, la modification, la liste, la sélection et la suppression de personnages. Les données sont en mémoire et disparaissent au redémarrage ou au rechargement. Le module n’a pas encore été validé dans s&box.

### Inventory

Le service serveur gère les définitions d’objets, les inventaires, les piles, les déplacements et les instantanés. Il ne persiste pas les données et n’est pas encore relié à des interactions en jeu. La demo React est séparée du jeu.

### Jobs

Le service serveur contient les métiers, grades, changements et contrôles de permission. Les données sont en mémoire. Le module n’a pas encore été validé dans s&box. Ses dépendances aux API de permissions du gamemode `base` doivent être confirmées avec le runtime cible.

### Bank / Economy

Le dépôt GitHub est maintenant `union-sbox-bank`. Le manifeste garde l’identifiant runtime `union_economy` pour préserver les dépendances existantes. Le module n’a pas encore de comptes, soldes, transferts ou persistance ; son entrée partagée enregistre uniquement son initialisation.

### UI

Le module enregistre son initialisation partagée. Aucun HUD ou menu en jeu n’est encore implémenté.

### Gamemode

Le dépôt contient `gamemode.json` et les entrées partagées, serveur et client. La composition de gameplay et le démarrage effectif restent à faire.

## Dépôts et révisions locales

Le dépôt parent était à la révision `6de0e5d` au début de la finalisation. Les révisions des modules à inclure dans les prochains pins du parent sont :

| Dépôt | Révision | Changement récent |
| --- | --- | --- |
| `union-sbox-framework` | `c3dd837` | Cycle de vie des modules et registre de services |
| `union-sbox-gamemode` | `06e715b` | Scaffolding initial du gamemode |
| `union-sbox-characters` | `2e44eed` | Service personnages et endpoints de sélection |
| `union-sbox-inventory` | `3070865` | Service inventaire et demo React |
| `union-sbox-jobs` | `fc02a48` | Service Jobs 0.2 et demo React |
| `union-sbox-bank` | `9902cb2` | Initialisation partagée du module Economy |
| `union-sbox-ui` | `8954d6d` | Initialisation partagée du module UI |

Les deux commits Bank et UI sont poussés sur leurs dépôts `main`. Les rapports et les pins parent sont enregistrés séparément dans le dépôt `union-rp`.

## Prochaine étape

1. Installer ou localiser `roleplaydev.roleplay` et relever son chemin de données exact.
2. Créer `Sync-Sources.ps1` pour copier chaque dossier Lua Union vers `roleplay/lua`, avec une prévisualisation `-WhatIf`, vérification des manifestes et rapport de conflits.
3. Vérifier la découverte de `unionrp`, de `union_framework` et des addons avec les diagnostics du runtime.
4. Lancer d’abord en éditeur, puis sur serveur dédié, et examiner les journaux avec un joueur.
5. Valider les APIs serveur et les permissions, puis connecter l’interface de jeu.
6. Définir les contrats de persistance et intégrer PostgreSQL ensuite.

La capacité future de 128 joueurs n’est pas mesurée et ne doit pas encore être considérée comme validée.
