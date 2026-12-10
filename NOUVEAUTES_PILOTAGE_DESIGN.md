# TABAX : pilotage, assistant IA et nouveau design (10/12/2026)

## 1. Nouvelle page « Pilotage »
Elle se trouve dans le menu, entre OPC et Terrain, avec l'icône en forme de graphique. Elle est réservée au bureau : les collaborateurs de chantier ne la voient pas.

| Onglet | Ce qu'il fait |
|---|---|
| **Synthèse** | Le constat de la semaine en une phrase, puis une **météo sur 6 axes** : délai, coûts, marge, qualité, risques, organisation. Des indicateurs complètent la vue : avancement au coût, indices de délai et de coût, **coût final estimé**, **marge à terminaison**, provision pour aléas. On y trouve aussi une **courbe en S** qui compare valeur prévue, valeur acquise et coût réel, la liste des points à traiter cette semaine et les risques principaux. Le bouton « ✦ Diagnostic par l'IA » complète cette vue. |
| **Budget par lot** | Pour chaque lot : budget (déboursé sec), avancement, engagé (achats et contrats de tâcherons), payé, reste à engager (calculé automatiquement, modifiable), réestimé, écart et indice de coût. On y règle aussi la **provision pour aléas** : sa consommation est comparée à l'avancement. |
| **Risques** | Un registre des menaces et des opportunités, avec une **matrice gravité × probabilité** et des priorités. Un bouton ajoute **8 risques types du BTP au Sénégal** : hivernage, ciment et fer, retards de paiement, défaillance d'un tâcheron, accident, sol, modifications du client, vol. Un autre bouton fait proposer des risques par l'IA. |
| **Plan d'actions** | Toutes les actions décidées en réunion, **sur tous les chantiers**, avec des filtres (ouvertes, en retard, toutes). Une case suffit pour marquer une action comme faite. Les actions sont toujours saisies dans OPC › Comptes rendus. |
| **Qui fait quoi (RACI)** | Un tableau lots × acteurs : un clic fait défiler R, A, C, I. Le tableau vérifie qu'il y a **un seul responsable** par lot. Les noms des acteurs sont modifiables. |
| **Note COPIL** | Une note de pilotage générée à partir des chiffres, à copier ou à envoyer par WhatsApp. Le bouton « ✦ Rédiger avec l'IA » en produit une version pour la direction. |

**Ailleurs dans TABAX :**
- **Tableau de bord** : une carte « Pilotage des chantiers » donne la mini-météo et la marge à terminaison de chaque chantier en cours.
- **Alertes et notifications** : de nouvelles alertes s'ajoutent à celles qui existaient déjà (indice de coût bas, lot qui dépasse, provision consommée trop vite, action en retard, risque critique sans action, tâche sur le point de devenir critique).
- **Assistant IA** : il lit aussi ces indicateurs. Il peut donc répondre à « ce chantier va-t-il dépasser son budget ? » ou à « qu'est-ce qui n'a pas été fait depuis la dernière réunion ? ».

**Où sont rangées les données ?** Dans chaque projet, sous `p.pilot` : provision, reste à engager, risques, acteurs, RACI. Elles sont sauvegardées et synchronisées comme le reste du projet.

## 2. Nouveau design « Horizon »
Il s'applique à la nouvelle interface. L'interface classique reste disponible dans Réglages › Apparence.
- **Fond et surfaces** : un fond clair avec un léger halo bleu et ambre, des cartes plus arrondies et des ombres douces.
- **Navigation** : le rail est en dégradé marine, et l'onglet actif est signalé par une pastille ambre lumineuse.
- **Barre du haut** : elle est en verre dépoli. Le bouton « ✦ Demander à TABAX » y est mis en valeur.
- **Onglets** : ils prennent la forme d'un **contrôle segmenté**, comme sur iPhone, plus lisible.
- **Indicateurs** : les tuiles portent un liseré de couleur (rouge en cas de problème, vert quand tout va bien).
- **Tableaux** : ils sont plus aérés, avec un en-tête discret et un surlignage au survol.
- **Boutons et champs** : les boutons principaux sont en dégradé, et les champs ont un halo bleu quand on les sélectionne.
- **Alertes** : elles s'affichent avec une pastille lumineuse, et les notifications passent en bas, au centre.
- **Sur téléphone** : la barre d'onglets du bas **flotte**, avec des coins arrondis.

## 3. Fichiers
- **Nouveaux** :
  - `code_source/src/analyse.js` : la page Pilotage et ses calculs ;
  - `code_source/src/design.js` : le design ;
  - `code_source/src/assistant.js` : l'assistant IA.
- **Retouches d'une ligne** : `app.js` (menu et tableau de bord), `theme.js` (icône), `hebdo.js` (alertes), `sync.js`, `build.py`, `index.tpl.html`.
- **`index.html`** : reconstruit et prêt à publier.

## 4. Ce qui a été vérifié
- **Sur ordinateur et sur téléphone, dans un navigateur local** :
  - les 14 pages s'ouvrent sans erreur ;
  - les 6 onglets de Pilotage ont été testés sur le projet exemple, passé en « chantier en cours » avec de l'avancement, des achats et un compte rendu ajoutés pour le test, dans le navigateur de test uniquement ;
  - la carte du tableau de bord et les nouvelles alertes ont aussi été contrôlées.
- **Pas encore testé** :
  - le Pilotage sur de vraies données de chantier ;
  - l'assistant IA avec le vrai serveur, qui attend l'installation décrite dans `ASSISTANT_IA_INSTALLATION.md`.

## 5. À savoir
- **Rattacher les achats aux lots.** Pour que le budget par lot soit juste, chaque achat doit être rattaché à son lot (Finances › Dépenses du chantier, colonne Lot). Les dépenses sans lot apparaissent sur une ligne « Dépenses sans lot ».
- **Le coût final estimé devient fiable avec l'avancement.** Il est calculé à partir de l'indice de coût dès 5 % d'avancement. Avant cela, c'est le budget, plus les dépassements déjà constatés.
- **Les bons de commande ne sont pas comptés dans l'engagé.** C'est voulu, pour éviter de compter deux fois la même dépense quand l'achat est enregistré.
