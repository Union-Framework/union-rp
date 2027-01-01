# Cahier des charges : Union Papiers

**État :** proposition du 1er janvier 2027, à valider. Règles communes : [doc/CAHIERS_DES_CHARGES.md](../doc/CAHIERS_DES_CHARGES.md)

## But

Un citoyen a des papiers, les montre quand on les lui demande, et peut les perdre. La police vérifie un permis au même endroit que tout le monde.

## Ce qui existe déjà

| Où | Quoi | Limite |
|---|---|---|
| DXRP | Statut `gun_license`, objet « Permis de port d'arme », vérificateur d'armes | Le statut ne contient ni date ni auteur |
| Citizen ID (Workshop) | Carte numérotée, montrée à un joueur proche, permis d'arme et de conduire affichés | Application du téléphone DXRP, rien dans l'inventaire |
| `union_sbox_weapons` | Permis donnés par `/weapon licence grant` | Registre à part, qui ne bloque rien |
| `union-sbox-police` | Affiche « Permis d'arme : oui » | Lit DXRP, ignore le registre des armes |

**Problème à régler :** deux permis d'arme qui s'ignorent.

## Ce que le module fait

### Lot 1 : identité et permis d'arme
- **Carte d'identité** : objet de l'inventaire avec nom RP, numéro de citoyen et date de délivrance. La première est gratuite, au guichet de la mairie.
- **Montrer sa carte** : le joueur en face la voit quelques secondes. Rien ne s'affiche sans l'accord de celui qui la montre, sauf fouille par la police.
- **Registre unique des permis** : type, date, qui l'a donné, état (valide, suspendu, retiré).
- **Permis d'arme** : donné par le maire ou un policier. Le registre pose ensuite le statut DXRP `gun_license`, pour que DXRP, la police et les armes lisent tous la même chose.

### Lot 2 : permis de conduire
- Examen court au guichet (questions), payant, avec un délai après un échec.
- 12 points. Un policier en retire avec une amende. À zéro, le permis est suspendu.

### Lot 3 : faux papiers
- Un faussaire vend une fausse carte ou un faux permis, en argent sale.
- Un contrôle rapide ne voit rien. L'ordinateur de police montre que le numéro n'existe pas.

## Hors périmètre

- Casier judiciaire : il appartient à la police.
- Plusieurs personnages par joueur, passeport, mariage, testament.

## Ce que voit le joueur

```
+----------------------------------+
| CARTE D'IDENTITÉ      UNION-RP   |
| [photo]  Jean DUPONT             |
|          Citoyen n° 000142       |
|          Délivrée le 01/01/2027  |
|          Arme : valide           |
|          Conduite : 9 points     |
+----------------------------------+
   [Montrer à Marie]      [Fermer]
```

## Règles du serveur

- Seuls le maire et les policiers donnent ou suspendent un permis. Seuls le maire et le capitaine en retirent un définitivement.
- Le numéro de citoyen est donné une seule fois et n'est jamais réutilisé.
- Carte perdue : refaite au guichet pour 100 $, avec le même numéro.
- Un objet « carte » n'est qu'un support : c'est le registre du serveur qui fait foi.

## Liens

| Module | Ce qui est échangé |
|---|---|
| Inventaire | Objets carte et permis. **Demande la porte d'entrée du catalogue** |
| Police | La fiche citoyen lit le registre ; une amende peut retirer des points |
| Armes | `/weapon licence` lit et écrit ce registre, plus le sien |
| Véhicules | Un permis suspendu n'empêche pas de conduire, mais expose à une amende |

## Critères de réussite

1. Permis donné par le maire : visible aussitôt sur la carte, chez la police et dans `/weapon`.
2. Permis retiré puis serveur redémarré : il est toujours retiré.
3. La carte montrée n'apparaît que chez le joueur visé.
4. Un citoyen qui forge une demande de permis est refusé.

## Questions à trancher

1. Remplacer Citizen ID ? **Conseil : oui**, sinon il y aurait deux cartes et deux numéros par citoyen.
2. Le permis d'arme saute-t-il à la mort ou après une arrestation ? **Conseil : arrestation seulement.**
3. Faut-il un permis pour acheter une arme légale ? **Conseil : oui**, avec un réglage pour le couper.
