# Charte de design TABAX — « Studio »

Règles à respecter pour toute retouche de l'interface. Code : `code_source/src/design.js`.
Maquette de référence : `maquettes/studio.html`. Jamais de valeur « en dur » : on passe par les jetons.

## Principes
1. **Retenue** : gris pierre et blanc, une seule couleur de marque (latérite), réservée aux repères importants.
2. **Hiérarchie par la typographie** (taille, graisse), pas par des fonds colorés.
3. **Statuts discrets** : un point de couleur + un texte clair (« 12 jours de retard »).
4. **Simple** : 7 rubriques, une action principale par écran, urgences en haut.
Interdits : dégradés, effets de verre, tuiles colorées, émojis, texte en majuscules.

## Couleurs
| Rôle | Jeton | Valeur |
|---|---|---|
| Fond | `--bg` | #fafaf9 |
| Carte | `--card` | #ffffff |
| Menu, zones calmes | `--side`, `--soft` | #f5f5f4 |
| Texte / secondaire / discret | `--ink` / `--ink2` / `--mute` / `--faint` | #1c1917 / #44403c / #78716c / #a8a29e |
| Filets | `--line` / `--line2` | #e7e5e4 / #d6d3d1 |
| Marque (latérite) | `--acc` (+ `--accl`) | #c2410c |
| Bon / vigilance / alerte | `--ok` / `--warn` / `--bad` | #15803d / #b45309 / #b91c1c |

Bouton principal : **noir** (`--ink`). La latérite marque l'élément actif (icône du menu, barre du bas), le chemin critique et les valeurs saisies à la main.

## Typographie
- **Inter** (400, 500, 600), chiffres tabulaires.
- Titre de page 24 px / 600 · titre de carte 14,5 px / 600 · texte 14 px · aide 12,5 à 13 px.
- Montants : toujours `X.fmt()` (espace des milliers). Les cases de saisie s'en chargent seules.

## Formes
- Rayons : boutons et champs 7 px · cartes 12 px · fenêtres 14 px.
- Hauteur des boutons 32 px (28 px pour les petits). Cartes : marges 20 × 22 px (16 px sur téléphone), écart 16 px.
- Pas d'ombre sur les cartes (un filet suffit) ; ombre forte seulement pour les fenêtres (`--ov`).

## Navigation
- **7 rubriques** + Paramètres : Accueil · Projets · Étude · Planning · Chantier · Pilotage · Finances (`RUB` dans `app.js`).
- Pages d'une rubrique : **onglets soulignés** (`.rubtabs`). Onglets d'une page : **contrôle segmenté** (`.tabs`).
- Téléphone : barre du bas blanche, Accueil · Chantier · Planning · Finances · Plus.

## Composants
- Chiffres clés (`.kpi`) : une bande unique séparée par des filets.
- Alertes (`.al`) : carte blanche avec point de couleur. Notes (`.note`) : filet de couleur à gauche.
- Tableaux (`.t`) : en-têtes discrets, lignes séparées par des filets ; la colonne du nom reste visible sur téléphone.
- Introduction de page : une phrase, le détail est dans l'aide (?).

## Contrôle
`tester.ps1` vérifie à chaque publication : pas d'erreur, pas de NaN, rien ne dépasse, 8 entrées de menu, onglets de rubrique.
