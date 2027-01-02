# Armurerie complète : analyse et plan

**État :** approche A validée par l'utilisateur le 2 janvier 2027, avec les décisions 1 et 2 de la partie 11. Les quatre essais courts sont faits et répondent oui (partie 9). Base : ton plan de travail « Système d'armes s&box ».
**L'ordre des lots a changé le même jour :** les armes passent en premier. L'audit et les lots à jour sont dans `union_sbox_weapons/CAHIER_DES_CHARGES.md`.

Trois niveaux de preuve dans ce document : **vu en jeu**, **lu** dans le code de DXRP, **sondé** (accepté par le moteur de scripts sur notre banc,
mais jamais vu à l'écran).

## 1. En bref

- Une grande partie existe déjà : registre, numéros de série, accessoires, panneau, marché noir, et côté DXRP les armes et les skins.
- **On agrandit `union_sbox_weapons`**, on ne crée pas un second système.
- **Composants et accessoires = un seul mécanisme.** Une pièce va dans un emplacement. Un accessoire est facultatif, un composant se remplace.
- **Armes :** partir des modèles animés de Facepunch. Les animations sont ce qui coûte le plus cher à créer.
- **Les quatre essais courts ont réussi** : arme en 3D, camouflage, point rouge, arme DXRP au catalogue (partie 9).

## 2. Ce qui change par rapport à ta demande

| Ta demande | Problème trouvé | Proposition |
|---|---|---|
| Architecture en C# | DXRP ne charge pas le C# d'un addon publié, seulement les `.csx`. Décision déjà prise pour tous les modules | Mêmes séparations, en `.csx` (même langage, avec des limites) |
| Pièces interchangeables sur toutes les armes | Les modèles de Facepunch n'ont que quelques pièces prévues d'avance (voir partie 7) | Ces pièces-là sur leurs armes, composants libres sur **nos** armes. Accessoires partout |
| Boîtier et chambre remplaçables | Le boîtier porte le numéro de série : le changer effacerait l'identité de l'arme | Boîtier et chambre fixes |
| Inspiré de GTA V | Notre règle interdit les modèles tirés d'un jeu | S'inspirer de l'atelier et du niveau de détail, pas des fichiers |
| Skins premium | DXRP les lie à un objet de sa boutique, sur le compte du joueur | À trancher, voir partie 11 |

## 3. L'existant et les doublons à éviter

| Besoin | Existe déjà | Décision |
|---|---|---|
| Catalogue, numéros de série, propriétaire, saisie | `union_sbox_weapons`, vu en jeu | Agrandir. Aujourd'hui il ne connaît que l'UP-9 |
| Accessoires, montage, sauvegarde | `union_sbox_weapons`, vu en jeu (chargeur long, silencieux) | Agrandir |
| Panneau de l'arme (touche O) | `union_sbox_weapons`, vu en jeu | Remplacé par l'atelier, qui reprend les mêmes demandes au serveur |
| Skins | **DXRP**, lu : matière par arme, choix gardé, commande `/skin`, visible par tous | Réutiliser l'affichage. Ne pas refaire |
| Armes | **DXRP** : USP, revolver, MP5, M4A1, M700, Spaghelli M4, couteau, matraque, taser, pistolet de détresse, grenade, lance-roquettes | Les inscrire au catalogue, ne pas les copier |
| Lunette, visée, recul, dispersion, mêlée, taser | **DXRP**, composants lus | Réutiliser |
| Vente d'armes | **DXRP** : boutique par métier ou par rang, caisses. Lu : elle ne sait pas exiger un permis | Garder pour les métiers. Permis : voir partie 11 |
| Objets, vendeur, marché noir | `union-sbox-inventory`, vu en jeu | Réutiliser. Il refuse aujourd'hui de vendre des armes |
| Argent | `union-sbox-bank` et l'inventaire | Réutiliser |
| Permis d'arme | `union-sbox-papiers` | Seul registre. L'armurerie le lit |
| Fabriquer des accessoires | Cahier de `union-sbox-crafting`, lot 3, sans code | La Fabrication crée l'objet, l'armurerie le monte |

## 4. Ce qui manque

1. Un catalogue qui accepte les armes de DXRP et de Facepunch. Il reconnaît une arme au nom de son fichier, `w_<identifiant>`.
2. Les viseurs : chaque couple arme et viseur a besoin de sa propre ligne de visée, et sa lentille de notre matière.
3. Les composants et le calcul des caractéristiques avant et après.
4. Les finitions, leur possession en jeu et leur sauvegarde sur l'arme.
5. L'atelier avec l'arme en 3D.
6. Une méthode écrite et un contrôle automatique pour ajouter une arme.
7. **Une porte d'entrée dans le catalogue de l'inventaire.** Chaque pièce y est recopiée à la main. Tenable pour 2 pièces, pas pour 30.
   D'autres modules l'attendent déjà.
8. Un banc qui **exécute** les scripts des armes. L'erreur du silencieux ne se voyait qu'à l'exécution.

## 5. Approches étudiées

| Approche | Pour | Contre |
|---|---|---|
| **A. Agrandir le module armes, réutiliser DXRP (conseillée)** | garde les numéros de série et les tests ; vite visible en jeu | dépend des modèles Facepunch et des mises à jour de DXRP |
| B. Nouveau système complet en C# | structure libre | ne tourne pas sur un serveur publié ; refait ce qui marche |
| C. Toutes les armes créées par nous | style unique, composants partout | modèle **et animations** à créer pour chaque arme ; catalogue jouable bien plus tard |

La C reste possible plus tard, arme par arme, dans la A : l'UP-9 le fait déjà avec les mains et les animations de l'USP.

## 6. Architecture

```
        Papiers (permis)     Inventaire (objets, vente)     Banque (argent)
               |                       |                          |
               +------- un seul fichier de liaison par module ----+
                                       |
  Catalogue --> Règles et calculs --> Registre (fiche de l'arme, par numéro de série)
  armes, pièces,      |                       |
  finitions           |                       v
                      |              Service (serveur) ----> Pose sur l'arme (chaque joueur)
                      v                       |               modèle, son, flamme, réglages, finition
              Atelier (écran) <---------------+
```

- **Le serveur décide de tout.** L'écran envoie une demande, le serveur revérifie l'arme tenue, l'objet et l'état du joueur.
- **La fiche de l'arme** garde les pièces (déjà là) et gagne une finition. Les anciennes fiches restent lisibles.
- **Composant :** emplacement toujours rempli, avec une pièce d'origine gratuite. Le remplacer rend l'ancienne pièce achetée.
- **Finition :** aucun effet sur les réglages. Le code ne lui donne même pas la possibilité d'en avoir.
- **Réglages :** chaque pièce a un avantage **et** un défaut. Total limité à 15 % par caractéristique. Les dégâts ne changent jamais.
- **Configuration enregistrée :** une liste de pièces. La rappeler remonte celles que le joueur possède encore, et dit lesquelles manquent.

### Arborescence

`[+]` nouveau, `[~]` modifié, sans marque : inchangé.

```
union_sbox_weapons/
  Assets/scripts/
    UnionWeaponsCore.csx          [~] règles communes, sans les listes
    UnionWeaponsCatalog.csx       [+] liste des armes
    UnionWeaponsParts.csx         [+] liste des composants et accessoires, compatibilités
    UnionWeaponsFinishes.csx      [+] liste des skins et camouflages
    UnionWeaponsStats.csx         [+] caractéristiques avant et après
    UnionWeaponsRegistry.csx      [~] fiche : finition en plus
    UnionWeaponsTracker.csx           suivi de main en main
    UnionWeaponsWorkshop.csx      [~] échanges, remplacement, configurations
    UnionWeaponsService.csx       [~] serveur et réseau
    UnionWeaponsFitting.csx       [~] pose des pièces et des réglages
    UnionWeaponsPaint.csx         [+] pose des finitions
    UnionWeaponsScreen.csx        [+] atelier, remplace UnionWeaponsPanel.csx
    UnionWeaponsPreview.csx       [+] arme en 3D, rotation, zoom
    UnionWeaponsInventory.csx     [~] seule liaison avec l'inventaire
    UnionWeaponsPapers.csx        [+] seule liaison avec les Papiers
    UnionWeaponsCommand.csx           /weapon
  Assets/addons/unionrp/weapons/
    <catégorie>/<arme>/               modèles, prefabs, icône, SOURCE.txt
    accessoires/<pièce>/              modèle, matière, son
    composants/<arme>/<pièce>/    [+]
    finitions/<finition>/         [+] motif et matière
  sources_3d/                         fichiers Blender
  tools/                          [~] contrôle de chaque arme, pièce et finition
  tests/                          [~] règles, et banc qui exécute les scripts
  Documentation/                  [+] guides, catalogue, méthode pour ajouter une arme
```

### L'atelier

```
+--------------------------------------------------------------------+
| ATELIER          M4A1          UW-5ED8D0F46D                    X   |
+----------------+---------------------------------+-----------------+
| PIÈCES         |                                 | CARACTÉRISTIQUES|
| > Canon        |                                 | Dégâts   30     |
|   Viseur       |        ( arme en 3D )           | Recul    5 > 4  |
|   Chargeur     |   glisser : tourner             | Portée   =      |
|   Poignée      |   molette : zoom                | Bruit  2500>700 |
| FINITIONS      |                                 | Visée  lent +5% |
|   Camouflage   |                                 |                 |
+----------------+---------------------------------+-----------------+
| [Silencieux  monté]  [Compensateur  possédé]  [Frein  4000 $]      |
| Configurations : 1 Discret  2 Patrouille  +      [Annuler][Valider]|
+--------------------------------------------------------------------+
```

L'aperçu change tout de suite. Rien n'est monté avant « Valider ».

## 7. Combien, et quoi créer

### Version 1

| Catégorie | Armes | Modèle et animations |
|---|---|---|
| Pistolets | UP-9, USP, 1911 | UP-9 à nous, USP dans DXRP, 1911 chez Facepunch |
| Revolvers | Magnum | DXRP |
| Pistolets-mitrailleurs | MP5 | DXRP |
| Fusils d'assaut | M4A1 | DXRP |
| Fusils à pompe | Spaghelli M4 | DXRP |
| Fusils de précision | M700 | DXRP |
| Non létales | Matraque, taser | DXRP |
| Corps à corps | Couteau, baïonnette M9, pied-de-biche | Couteau dans DXRP, les deux autres chez Facepunch |

| Élément | Nombre en version 1 | Déjà fait | À modéliser par nous |
|---|---|---|---|
| Armes | 13 | 1 | 0. Trois à monter depuis Facepunch : 1911, M9, pied-de-biche |
| Accessoires | 10 | 2 | 3 |
| Composants de l'UP-9 | 6 : canon, culasse, poignée, 2 variantes chacun | 0 | 6 |
| Pièces déjà dans les modèles Facepunch | 5 : voir ci-dessous | 0 | 0 |
| Finitions | 14 | 0 | 14 motifs ou matières |

**Accessoires :** chargeur long UP-9 (fait), silencieux UP-9 (fait), point rouge, viseur holographique, lunette, poignée droite, poignée inclinée,
lampe, chargeur long MP5, chargeur long M4A1. Facepunch fournit les modèles des viseurs, des poignées et de la lampe. À modéliser : les deux
chargeurs, et le support de viseur de l'UP-9.

**Déjà dans les modèles, vu à l'essai :** USP : mire haute, point rouge, compensateur. M4A1 : poignée de transport et protège-main, à retirer ou à
remettre. Le point rouge de l'USP compte donc comme accessoire sans rien modéliser. Les autres armes restent à inspecter.

**Finitions :** 4 camouflages (militaire, urbain, désert, forêt), 4 finitions (acier brossé, noir mat, bronze mat, chromé), 3 skins classiques,
2 premium, 1 d'événement.

**Repoussé après la version 1 :** sangles (tissu à animer), gravures personnalisées (modération nécessaire), animations originales.

### Version 2

Une arme originale par catégorie, soit environ 6, chacune sur le squelette d'une arme Facepunch. Ensuite seulement leurs composants.

### Liste par arme nouvelle

Modèle 1re personne et monde avec versions allégées, chargeur et pièces mobiles séparés, 5 textures (couleur, relief, rugosité, métal, occlusion),
icône, sons (tir, à vide, rechargement), deux prefabs, collision, `SOURCE.txt` avec la licence.

## 8. Étapes

**Ordre remplacé** par celui du cahier des charges. Gardé ici pour mémoire.

Chaque lot se joue, se teste et peut s'arrêter là.

| Lot | Contenu | Terminé quand |
|---|---|---|
| 0 | Quatre essais courts, jetables (partie 9) | **fait le 2 janvier 2027** |
| 1 | Armes de DXRP au catalogue, entrée de l'inventaire ouverte, banc d'exécution | une M4A1 a un numéro, le garde, et reprend ses accessoires après une relance |
| 2 | Point rouge, holographique, lunette, poignées, lampe | on vise juste avec chaque viseur sur chaque arme compatible |
| 3 | Atelier avec arme en 3D, avant et après, configurations | tout se fait à la souris, sans le panneau O |
| 4 | Finitions et camouflages | un autre joueur voit le bon camouflage ; aucune caractéristique ne bouge |
| 5 | Composants de l'UP-9 | remplacer, rendre, et relancer sans perte ni double |
| 6 | 1911, Magnum, M9, pied-de-biche, avec `Documentation/ajouter-une-arme.md` | la quatrième s'ajoute sans toucher aux règles |
| 7 | Vente, permis, armurier, lien avec la Fabrication | un joueur sans permis ne peut pas acheter |

**Entre chaque lot : un essai à deux joueurs.** Ta feuille de route le place avant tout nouveau module, et il n'a pas encore eu lieu.

## 9. Résultats des quatre essais

Faits le 2 janvier 2027, seul dans l'éditeur, sur une copie du projet. Le code est jeté, les réponses sont gardées.

| Essai | Réponse | Ce qu'on a appris |
|---|---|---|
| 1. Arme 3D dans un panneau | **Oui** | `ScenePanel` avec sa propre scène. Rotation et molette vues. Le glisser à la souris reste à essayer à la main |
| 2. Camouflage | **Oui, avec un seul motif pour toutes les armes** | Motif projeté sans coutures, relief gardé, sur M4A1, USP et UP-9. Il reste accroché à l'arme en tournant, en marchant et en rechargeant |
| 3. Point rouge sur l'USP | **Oui** | Ligne de visée déplacée de 0,5 vers le bas. Le verre d'origine s'affiche opaque : il faut notre matière de verre et notre point |
| 4. M4A1 au catalogue | **Oui, sans la modifier** | Numéro, accessoire, chute, reprise et rangement dans l'inventaire gardent tout. En 1re personne, la pose est à adapter : arme d'un seul bloc |

**Méthode du camouflage :** nuanceur de DXRP `shaders/equipment_finish.shader`, une matière par emplacement, posée par `AppliedSkin.Put`. C'est une
fonction publique de DXRP : Breen refuse de le faire directement. Nos 4 camouflages feront 4 textures, pas 52.

**Pas essayé :** le viseur holographique et les poignées de Facepunch. Leurs modèles ne sont pas dans le projet, il faudra les y référencer. Ni second
joueur, ni vrai serveur.

### Questions posées au départ

| Essai | Question | Si c'était non |
|---|---|---|
| 1. Arme 3D dans un panneau | L'aperçu s'affiche-t-il, tourne-t-il, zoome-t-il ? Sondé : accepté par les scripts | Atelier devant l'arme posée sur un établi, filmée par une caméra |
| 2. Camouflage sur la M4A1 et l'UP-9 | Le motif s'affiche-t-il sans coutures, en gardant le relief ? | Motif peint pour chaque arme, seulement sur nos modèles |
| 3. Point rouge sur l'USP | Peut-on déplacer la ligne de visée proprement ? | Viseurs limités aux armes prévues pour |
| 4. M4A1 au catalogue | Une arme de DXRP accepte-t-elle numéro et accessoire sans la modifier ? | Copie de son prefab dans notre module |


## 10. Risques

| Risque | Preuve | Parade |
|---|---|---|
| Le moteur de scripts refuse une fonction **à l'exécution** | vu en jeu avec le silencieux | banc qui exécute, lot 1 |
| Il refuse de changer une seule matière d'une arme (`Materials.SetOverride`) | vu en jeu : contourné par `AppliedSkin.Put` | contrôle automatique que cette fonction DXRP existe toujours |
| Le nuanceur de finition appartient à DXRP et peut changer | lu | le copier serait à étudier ; sinon, retour à l'arme nue s'il manque |
| L'éditeur garde les anciennes listes après un changement à chaud | vu en jeu | redémarrer l'éditeur après chaque ajout au catalogue |
| Le skin DXRP n'habille qu'une pièce en 1re personne. L'UP-9 en a quatre | vu en jeu : notre pose habille les quatre | une seule pose, la nôtre, pour toutes les armes |
| DXRP remet son propre skin par-dessus le nôtre | lu : une marque `SkinCarried` l'en empêche. Pas essayé | à vérifier au lot 4 |
| Trop de données envoyées : la liste des pièces part en un seul texte | calcul : environ 20 Ko pour 150 armes de 5 pièces, à chaque changement | n'envoyer que l'arme changée, lot 1 |
| Recul et dispersion sont calculés chez le joueur | lu, vrai pour toutes les armes DXRP | garder de petits écarts ; dégâts et cadence restent contrôlés par le serveur |
| Chaque arme et chaque skin doit être déclaré sur le portail DXRP | lu : les `.dxaddon` ne servent que dans l'éditeur | liste à recopier, fournie à chaque lot |
| Conditions d'usage des modèles Facepunch, surtout avec des skins payants | non vérifié | à lire avant le lot 4 ; modèles référencés, jamais recopiés |
| Mise à jour de DXRP ou de s&box | déjà arrivé sur d'autres modules | contrôle automatique des noms utilisés |
| Armes et inventaire publiés séparément | vu : une pièce inconnue de l'un n'est pas vendue | entrée du catalogue ouverte, lot 1 |

## 11. À trancher

1. **Décidé : en jeu d'abord.** Skins premium gagnés et achetés **en jeu**, ou vendus sur la boutique DXRP avec du vrai argent ? **Conseil : en jeu d'abord.** Ils suivent alors
   l'arme, se volent et se revendent. Une vente réelle demande de lire les règles de DXRP et de Facepunch.
2. **Décidé : accessoires partout, composants et finitions à l'établi.** Où s'ouvre l'atelier : partout, comme aujourd'hui, ou devant un établi d'armurier ? **Conseil : accessoires partout, composants et finitions à
   l'établi.** Cela donne un rôle à l'armurier.
3. **Achat d'une arme avec permis :** la boutique DXRP ne sait pas l'exiger. **Conseil : un vendeur armurier à nous**, au lot 7.
4. **Limite de 15 %** par caractéristique, dégâts jamais modifiés. Choisi sans toi.
5. **Les 13 armes** de la version 1 te conviennent-elles ?
