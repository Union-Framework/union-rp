# Cahiers des charges : règles communes et ordre

**Date :** 2 janvier 2027. **État :** Papiers, Médical et Métiers sont écrits, testés hors du jeu et essayés seul dans l'éditeur, avec les réponses conseillées. Véhicules, Logement et Fabrication aussi, essayés le 2 janvier 2027. Téléphone et Métiers illégaux sont écrits et testés hors du jeu, pas encore essayés.

Huit projets ont chacun leur cahier dans leur dossier. Tous ont une première version. Ce document contient ce qui vaut pour tous.

| Ordre | Projet | En une phrase | Cahier | État |
|---|---|---|---|---|
| 1 | Papiers | Carte d'identité, permis de conduire, permis d'arme unique | [cahier](../union-sbox-papiers/CAHIER_DES_CHARGES.md) | Lot 1 écrit |
| 2 | Médical | Blessures, soins, appel au 15, fiche patient | [cahier](../union_sbox_medical/CAHIER_DES_CHARGES.md) | Lot 1 écrit |
| 3 | Métiers | Missions, grades et service pour les métiers légaux | [cahier](../union_sbox_job/CAHIER_DES_CHARGES.md) | Lots 1 et 2 écrits |
| 4 | Véhicules | Acheter sa voiture, la garer, la retrouver | [cahier](../union-sbox-vehicles/CAHIER_DES_CHARGES.md) | Lot 1 écrit |
| 5 | Logement | Acheter ou louer un logement qui reste à soi | [cahier](../union-sbox-housing/CAHIER_DES_CHARGES.md) | Lot 1 écrit |
| 6 | Téléphone | Le téléphone Union et ses applications | [cahier](../union-sbox-phone/CAHIER_DES_CHARGES.md) | Lots 1 et 2 écrits |
| 7 | Fabrication | Établis et recettes avec les objets de l'inventaire | [cahier](../union-sbox-crafting/CAHIER_DES_CHARGES.md) | Lot 1 écrit |
| 8 | Métiers illégaux | Cambriolage, vol de voiture, receleur | [cahier](../union_sbox_job_illegal/CAHIER_DES_CHARGES.md) | Lot 1 et cambriolage écrits |

## Pourquoi cet ordre

- **Papiers** est petit et règle un vrai problème : deux permis d'arme s'ignoraient. La police lit maintenant le sien.
- **Médical** et **Métiers** donnent une raison de jouer aux citoyens qui ne sont ni policiers ni voleurs.
- **Véhicules** et **Logement** partagent la même idée : un bien acheté qui survit au redémarrage.
- **Téléphone** vient après, car ses applications affichent ce que les autres modules savent faire.
- **Métiers illégaux** est dernier : il vole dans les logements, les voitures et les commerces. Il faut d'abord qu'ils existent.

## Avant de commencer

1. **L'essai à deux joueurs** de l'inventaire, de la banque et de la police. Les huit projets reposent sur eux.
2. **Une porte d'entrée dans l'inventaire.** Faite le 2 janvier 2027 : `UixCatalog.Declare`, expliquée dans `union-sbox-inventory/csx/REPRISE.md`.
   Médical, Fabrication et Métiers illégaux s'en servent. Il reste à y passer Papiers.

## Règles techniques communes

- Scripts `.csx` seulement : DXRP ne charge pas le C# d'un addon publié. Limites de Breen : voir `union-sbox-inventory/csx/REPRISE.md`.
- N'inventer aucune API DXRP : la vérifier dans `package.dxura.rp.dll`. Les classes citées dans les cahiers y ont été **lues**, pas essayées.
- Un préfixe de classe par module, car les scripts n'acceptent pas les namespaces.
- Chaque module marche seul. Le lien avec un autre module tient dans **un seul fichier** `xx_link.csx`, comme `ub_link.csx` de la banque.
- Le serveur décide de tout. Le joueur envoie une demande ; le serveur retrouve qui il est par le réseau et revérifie distance, métier, argent et état.
- Les données privées ne partent que vers le joueur concerné (`Rpc.FilterInclude`).

## Argent

- Passer par la banque : compte, billets `cash`, argent sale `dirty_money`.
- Vérifier la place et le solde avant, débiter, livrer, rembourser si la livraison échoue.
- Un gain légal est payé propre. Un gain illégal est payé en argent sale, à blanchir.

## Sauvegarde

- Dossier `union-<module>/` dans `FileSystem.Data`, côté serveur, avec la méthode déjà utilisée : deux copies, somme de contrôle, relecture.
- Fichier illisible : on bloque et on prévient. On ne le remplace jamais par du vide.
- Tout est lié au compte Steam, comme le casier de la police, car aucun système de personnages n'est actif.

## Touches et commandes déjà prises

- **Touches de DXRP à ne pas reprendre :** L, J, H, K, N, U, Y et les flèches en voiture ; B, C, E, F, G, M, P, Q, R, V, X, Z à pied. T est libre.
- **Mains vides devant une porte de logement :** clic molette et clic droit (logement). **Alt + clic droit** sur sa voiture (véhicules).
- **Accroupi + Utiliser :** geste illégal. Distributeur (banque), porte d'un logement et fouille (métiers illégaux).
- **Touches :** I, K, 1-9, molette et F7 (inventaire), F8 (police), F10 (médical), F11 (papiers), X (roue d'outils), F6 (s&box). Le téléphone garde la touche de DXRP : F9 est libre.
- **Commandes :** `/17`, `/police`, `/papiers`, `/guichet`, `/soins`, `/hopital`, `/service`, `/mission`, `/taxi`, `/course`, `/metier`, `/vehicules`, `/cle`, `/garage`, `/concession`, `/logement`, `/etabli`, `/recette`, `/telephone`, `/receleur`, `/bankadmin`, `/weapon`, et `/911`, `/112`, `/999` (DXRP).

## Un module est terminé quand

1. ses tests hors jeu passent avec le vrai moteur Breen et la vraie bibliothèque DXRP ;
2. il a été essayé en jeu, seul, puis **à deux joueurs sur un serveur** ;
3. ses données sont encore là après un redémarrage ;
4. une demande forgée par un joueur sans droit est refusée ;
5. sa notice dit ce qui est testé et ce qui ne l'est pas.

## À trancher

Chaque cahier finit par ses questions. Celles-ci changent le plus de choses :

1. **Papiers :** remplacer l'addon Citizen ID, ou le garder à côté ? Écrit pour le remplacer, à confirmer.
2. **Téléphone :** le téléphone de DXRP est caché, avec ses photos et les applications d'autres addons. D'accord ?
3. **Métiers illégaux :** garder Cocaine Factory ?
4. **Logement :** achat définitif, location, ou les deux ?

Les prix et durées des cahiers sont **proposés sans l'utilisateur**. Ils seront réglables sans toucher au code.
