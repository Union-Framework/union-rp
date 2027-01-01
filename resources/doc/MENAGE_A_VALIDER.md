# Ménage à valider

**Date :** 1er janvier 2027. **Groupes A et D autorisés par l'utilisateur.** Les groupes B et C attendent ta réponse.

**En attente** = autorisé, mais l'inventaire et les armes ont des changements non commités d'une autre session. D7 demande aussi de fermer les éditeurs.

**Comment répondre :** coche `[x]` ce que tu autorises, ou dis-moi simplement « A tout, B sauf B3, pas C ».

- Ce qui est dans git reste récupérable dans l'historique après suppression. Ce qui ne l'est pas est signalé par **hors git**.
- Les chemins partent de `D:\NEW\Gameplay\sbox\union-rp\resources`, sauf indication.

## A. Supprimer sans risque

Conseil : **oui à tout.**

| OK ? | N° | Quoi | Taille | Pourquoi |
|---|---|---|---|---|
| [x] en attente | A1 | `union-sbox-inventory/git-vide-a-supprimer/` | 61 Ko | Dépôt git vide : aucun commit, aucun objet |
| [x] en attente | A2 | `union-sbox-inventory/Audit de l#U2019inventaire Union.md` | 12 Ko | Copie identique de `Audit de l’inventaire Union.md`, avec un nom abîmé |
| [x] en attente | A3 | `union_sbox_weapons/LISEZMOI02.md` | 1 Ko | Ancienne notice. Elle dit que le pistolet n'est pas jouable, ce qui est faux aujourd'hui |
| [x] fait | A4 | `note.txt`, à la racine de `union-rp` | 4 Mo | Liste automatique des fichiers du disque. **Hors git** |
| [x] en partie | A5 | `bin/` et `obj/` des bancs de test de la police, de la banque et de l'inventaire | 239 Mo | Refaits à chaque lancement des tests. **Hors git**. **Fait pour la police et la banque**, reste l'inventaire |
| [x] en partie | A6 | `.vs/` de l'inventaire et de la banque | 30 Mo | Cache de Visual Studio, refait tout seul. **Hors git**. **Fait pour la banque**, reste l'inventaire |

## B. Anciennes versions

Conseil : **oui**, mais regarde avant. Ce sont de vrais fichiers, remplacés depuis.

| OK ? | N° | Quoi | Pourquoi | Ce que tu perds |
|---|---|---|---|---|
| [ ] | B1 | Anciens modules Lua `union-sbox-framework`, `-gamemode`, `-characters`, `-jobs` | Déjà absents du disque, mais encore inscrits dans le dépôt principal. On retire seulement l'inscription | Rien : leurs dépôts GitHub restent |
| [ ] | B2 | `README.md` et `.gitignore` de `resources/` | Déjà absents du disque. Le README décrit le projet en Lua | Rien d'utile |
| [ ] | B3 | `doc/AUDIT_STARTUP_LOCAL.md`, `doc/RAPPORT_AVANCEMENT.md`, `doc/REPOSITORIES.md` | Décrivent la version Lua abandonnée, et trompent celui qui les lit | L'historique du début du projet |
| [ ] | B4 | Banque : `Code.desactive/`, `Assets/prefabs/union_bank/`, `Assets/items/`, `Assets/scenes/union_bank.scene`, `tests/Bank.Tests/` | Ancienne version C#. La notice dit qu'elle ne sert plus | La version C# de la banque |
| [ ] | B5 | Inventaire : `ui/` et `tests/inventory_test.lua` | Démo React et test de l'ancien code Lua, qui n'existe plus | La démo web |
| [ ] | B6 | Inventaire : `CHANGELOG-FIXES.md`, `FINAL-AUDIT.md`, `Audit de l’inventaire Union.md`, `Union Inventory rapport du patch DXRP.md` | Quatre rapports de fin décembre sur la version C# | Je peux les **ranger dans `docs/archives/`** au lieu de les supprimer |

## C. À toi de décider

Je ne sais pas si tu t'en sers.

| OK ? | N° | Quoi | À savoir |
|---|---|---|---|
| [ ] | C1 | `union-sbox-inventory/Editor/ClaudeBridge/` | 39 533 lignes : un pont entre l'éditeur s&box et Claude, sans rapport avec l'inventaire. **Si tu l'utilises, garde-le.** Ne pas toucher à `Editor/UnionAddonCodeLoader.cs`, à côté, qui sert |
| [ ] | C2 | `union_sbox_weapons/union_sbox_weapons.sbproj` et `.slnx` | Second projet pour le même module. La notice dit d'ouvrir `union-weapons.sbproj`. L'un des deux prête à confusion |
| [ ] | C3 | `setup-blender-mcp.cmd`, à la racine | A servi à installer le lien avec Blender. Inutile si l'installation marche. **Hors git** |
| [ ] | C4 | `union-sbox-inventory/Dxrp.desactive/` | Un seul fichier C#, débranché. Il touche à la version C# de référence, que tu m'as dit de ne pas modifier |
| [ ] | C5 | `.sbox/` de l'inventaire, de la banque, de la roue et des armes | 178 Mo de cache. L'éditeur le refait, mais retélécharge tout. Éditeur fermé obligatoire. **Hors git** |

## D. Modifier

Conseil : **oui à tout.**

| OK ? | N° | Quoi | Changement |
|---|---|---|---|
| [x] fait | D1 | `start-unionrp.bat` | Ne marche plus : il lance `resources/Start-UnionRP.ps1`, qui n'existe pas. Le réparer, ou le supprimer si `start.bat` te suffit. **Hors git** |
| [x] fait | D2 | `union-sbox-bank/README.md` | Dit que rien n'est codé. Le remplacer par un résumé qui renvoie à `LISEZMOI.md` |
| [x] en attente | D3 | `union-sbox-inventory/README.md` | Parle d'un dossier `lua/` absent et de la version C#. Mettre la version `.csx` en premier |
| [x] fait | D4 | Roue d'outils : pas de notice | En écrire une courte |
| [x] fait | D5 | `resources/README.md` | En écrire un nouveau : liste des modules, état, lien vers les cahiers |
| [x] en partie | D6 | Branches GitHub de l'inventaire et de la banque | Le vrai code est sur `prototype/csx` et `feat/noma-tpe-models`, pas sur `main`. Sur GitHub, on voit donc l'ancien inventaire. Fusionner dans `main`. **Fait pour la banque**, reste l'inventaire |
| [x] en attente | D7 | Noms des dossiers | Certains ont des tirets (`union-sbox-police`), d'autres des traits bas (`union_sbox_weapons`). Choisir les tirets. À faire **en dernier**, éditeurs fermés, car des chemins changent |

## À garder, surtout

- **`Blender-4.0/`** (20 Mo), à la racine : sources 3D du terminal de paiement. **Hors git : elles n'existent que sur ce PC.** Mon conseil est de les copier ailleurs, pas de les supprimer.
- **`union-sbox-inventory/Code/`** : version C# de référence.
- **`start.bat`** : il contient une clé privée, et git l'ignore déjà. Ne jamais l'envoyer.
- **`union_sbox_status/` et `union-sbox-ui/`** : en C#, donc inutilisables sur un serveur aujourd'hui, mais ils serviront de modèle pour la version `.csx`.

## Ordre proposé

1. A1 à A6, puis B1 à B3 : rapides.
2. D1 à D6, un commit par dépôt.
3. B4 à B6 et C, selon tes réponses.
4. D7 à la fin.

L'inventaire et les armes sont en cours de modification dans une autre session. Je n'y toucherai qu'une fois ce travail commité.
