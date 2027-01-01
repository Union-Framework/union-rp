# Plan de développement : union-sbox-police

**But :** un ordinateur de police plein écran avec casier durable, actions et appels au 17.
**Design :** [2027-01-01-union-sbox-police-design.md](2027-01-01-union-sbox-police-design.md)
**Exécution :** dans la session courante, tâche par tâche. Aucun commit sans demande de l'utilisateur.

**Architecture :** `UpdHost` porte les règles et ne connaît ni DXRP ni l'écran. `UpdGame` est la seule porte vers DXRP, remplacée par un faux jeu dans les tests. `UpdService` relie le réseau, la touche et l'écran `UpdComputer`, qui n'affiche que ce que le serveur envoie.

## Contraintes globales

- Scripts `.csx` uniquement, préfixe `Upd`, dossier `resources/union-sbox-police`.
- Breen refuse : namespace, partial, record, struct, interface, classe générique, champ static modifiable, propriété init/private set, tuple dans une signature, ConCmd, Razor, async void.
- Méthodes d'extension de DXRP : toujours par leur classe statique (`GameModeJobDtoExtensions.X( job )`).
- SteamId d'une connexion : seulement par `long.TryParse( x.SteamId.ToString() )`.
- Textes : 200 caractères. Résultats : 20. Historique : 50. Appels : 60 s entre deux, fermés à 900 s.
- Ne rien modifier dans `union-sbox-inventory` : une autre session y travaille.

## Points à surveiller

1. Deux citoyens du même nom : les fiches sont désignées par compte Steam, jamais par nom.
2. Un joueur revient alors qu'il est encore recherché : aucune entrée en double.
3. Le policier chargé d'un appel se déconnecte ou change de métier : l'appel redevient ouvert.
4. F8 ou Échap pendant la saisie d'un motif : la fenêtre se ferme, et F8 tapé dans le chat ne l'ouvre pas.
5. Une fiche illisible : signalée, jamais remplacée.

## Tâche 1 : projet, données et sauvegarde

Fichiers : `union_sbox_police.sbproj`, `.gitignore`, `union-police.dxaddon`, `upd_model.csx`, `upd_store.csx`, `tests/banc/*`, `tests/scripts/upd_tests.csx`.

Produit : `UpdStore.LoadAll()`, `bool UpdStore.Save( UpdCitizen )`, `UpdCitizen UpdStore.Find( long )`, `bool UpdStore.IsBroken( long )`.

- [x] Tests `S..` : aller-retour, repli sur l'ancienne copie, deux copies corrompues refusées et conservées, accents.
- [x] Code, puis tests verts.

## Tâche 2 : règles

Fichier : `upd_rules.csx`. Produit :

- `UpdGame` (méthodes virtuelles) ;
- `UpdHost( UpdGame, UpdStore )`, `Tick( now, utc )` ;
- `UpdResult Act( long officer, string kind, long target, int amount, string text, double now, long utc )` ;
- `UpdResult Erase( long officer, long target, string entryId, long utc )` ;
- `UpdResult Call( long citizen, string message, double now, long utc )`, `TakeCall`, `CloseCall` ;
- `UpdView View( long officer, string query, long selected )`.

- [x] Tests `R..` : accès refusé à un non-policier pour chaque méthode, effacement réservé au chef, relevé sans doublon, auteur d'un avis et d'un mandat, amende contrôlée, cible déconnectée, écriture ratée annulée, recherche, appels et points à surveiller 1, 2, 3 et 5.
- [x] Code, puis tests verts.

## Tâche 3 : DXRP et réseau

Fichiers : `upd_game.csx` (`UpdDxrpGame : UpdGame`), `upd_service.csx` (`UpdService`), `upd_commands.csx` (`/17`, `/police`).

- [x] Toutes les méthodes compilées par Breen contre le vrai `package.dxura.rp.dll`.
- [x] Test `J..` : démarrage et boucle du service sans erreur.

## Tâche 4 : écran

Fichiers : `upd_ui.csx`, `upd_style.csx`.

- [x] Test `U..` : l'écran se construit et s'actualise avec une fiche, des recherchés, des appels et une fiche illisible.

## Tâche 5 : vérification et notice

- [x] Banc complet vert, `README.md` avec installation, essais à faire en jeu et limites.
