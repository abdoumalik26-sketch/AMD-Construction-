# Charte de design TABAX — « Lumière »

Règles à respecter pour toute retouche de l'interface. Le code est dans `code_source/src/design.js`.
Toute nouvelle couleur, taille ou forme passe par les jetons ci-dessous : jamais de valeur « en dur » dans une page.

## Couleurs (jetons CSS)
| Rôle | Jeton | Valeur | Usage |
|---|---|---|---|
| Fond | `--bg` | #f3f5f9 | fond de page |
| Carte | `--card` | #ffffff | cartes, tableaux, panneaux |
| Texte | `--ink` / `--ink2` / `--mute` | #121826 / #344054 / #667085 | titres / texte / aides |
| Traits | `--line` / `--line2` | #e6e9f0 / #d5dae3 | bordures / champs |
| Action | `--acc` (+ `--accl` clair) | #2457e6 | boutons principaux, onglet actif, liens |
| Accent | `--or` (+ `--orl`) | #ff7a1a | vigilance, chemin critique |
| Études | `--vi` (+ `--vil`) | #7c5cff | projets en étude |
| Bon | `--ok` (+ `--okl`) | #12a46b | dans les délais, payé |
| Alerte | `--bad` (+ `--badl`) | #e5383b | retard, urgence |
| Menu | `--side` | #0f1524 | menu latéral, barre mobile |

Couleur par métier dans le menu : Général bleu, Études violet, Chantier orange, Gestion vert.
Pas de dégradés, pas d'effets de verre, pas d'émojis : icônes au trait (SVG).

## Typographie
- Police unique : **Manrope** (400 à 800). Chiffres tabulaires.
- Titre de page 30 px / 800 · titre de carte 17 px / 800 · texte 14,5 px · aide 12,5 à 13 px.
- Montants : toujours avec `X.fmt()` (espace des milliers). Les cases de saisie s'en chargent seules.

## Formes et espacements
- Rayons : champs et boutons 10 px · tuiles 14 px · cartes 16 px · accueil 20 px · pastilles 99 px.
- Marges de carte 22 × 24 px (16 px sur téléphone) ; écart entre cartes 18 px.
- Ombre unique très légère : `0 1px 2px rgba(16,24,40,.04)` ; ombre forte réservée aux fenêtres (`--ov`).

## Composants
- **Bouton principal** (`.btn.p`) : un seul par zone. Les autres : `.btn` (blanc, bordure).
- **Onglets** : puces, l'active pleine en bleu. 6 onglets au maximum par page.
- **Chiffres clés** (`.kpi`) : tuiles teintées, au plus 5 par ligne.
- **Alertes** (`.al`, `.note`) : fond teinté + point de couleur, jamais de texte en majuscules.
- **Tableaux** (`.t`) : défilent dans leur carte ; la 1re colonne reste visible sur téléphone.
- **Introduction de page** : une phrase. Le détail va dans l'aide (?) de la page.

## Téléphone (< 980 px)
- Barre d'onglets en bas (sombre, flottante) ; formulaires sur une colonne.
- Rien ne doit dépasser de l'écran : vérifié par `tester.ps1` à chaque publication.
