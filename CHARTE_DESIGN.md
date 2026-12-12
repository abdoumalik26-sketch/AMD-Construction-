# Charte de design TABAX

**Décision d'Abdou (12/12/2026) : TABAX garde le design « Lumière »** (celui du matin du 12/12) :
menu sombre à sections (Général, Études, Chantier, Gestion), 14 pages, police Manrope. Code : `src/design.js`.

Ne pas changer l'apparence sans l'accord d'Abdou, et toujours d'abord sur une maquette séparée.

## Améliorations techniques incluses
- Montants avec espaces des milliers dans les cases (hors saisie).
- Sur téléphone, la colonne du nom reste visible dans les tableaux.
- Rien ne déborde de l'écran (cartes défilantes, listes bornées).

## Anciens essais de design (dans l'historique git, non utilisés)
Horizon (2026.12.10-a), Atelier (2026.12.10-d), Studio (2026.12.12-c), design d'origine sans couche (2026.12.12-e).
Maquette Studio : `maquettes/studio.html`.

## Contrôle
`tester.ps1` vérifie à chaque publication : pas d'erreur, pas de NaN, rien ne dépasse, toutes les pages et leurs onglets.
