# Charte de design TABAX

**Décision d'Abdou (12/12/2026) : TABAX garde son design d'origine.**
Le style est celui de `code_source/src/index.tpl.html` (bleu marine #1b2c5c, or #f2a51e, police système),
avec le menu de 14 pages, chacune sur sa ligne (sur téléphone : liste déroulante en haut).

Ne pas changer l'apparence sans l'accord d'Abdou, et toujours d'abord sur une maquette séparée.

## Ce qui s'ajoute au design d'origine (technique uniquement, `src/design.js`)
- Montants avec espaces des milliers dans les cases (hors saisie).
- Sur téléphone, la colonne du nom reste visible dans les tableaux.
- Rien ne déborde de l'écran (cartes défilantes, listes bornées).

## Anciens essais de design (dans l'historique git, non utilisés)
Horizon (2026.12.10-a), Atelier (2026.12.10-d), Lumière (2026.12.10-e), Studio (2026.12.12-c).
Maquette Studio : `maquettes/studio.html`.

## Contrôle
`tester.ps1` vérifie à chaque publication : pas d'erreur, pas de NaN, rien ne dépasse, 14 pages au menu, interface d'origine.
