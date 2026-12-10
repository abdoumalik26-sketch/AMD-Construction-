# Assistant IA « Demander à TABAX » : installation (phase 1)

## Ce qui a été ajouté

| Fichier | Rôle |
|---|---|
| `code_source/src/assistant.js` | Le panneau dans l'application : bouton « ✦ Demander à TABAX » en haut, raccourci Ctrl+I, résumé des données, affichage de la réponse au fil de l'eau avec les sources |
| `code_source/src/sync.js` | Une seule ligne en plus : il partage la connexion Supabase avec le panneau |
| `code_source/build.py`, `code_source/src/index.tpl.html` | Ajout du nouveau fichier à la reconstruction |
| `code_source/supabase_assistant.sql` | Table `ia_usage` et fonction `ia_consommer` : quota de questions par jour, réservé aux membres validés |
| `supabase/functions/assistant/index.ts` | La fonction serveur. Elle vérifie le compte et le quota, appelle Claude (modèle `claude-opus-5-5`, recherche web et lecture de pages avec citations) et renvoie la réponse en continu |

**Comment ça marche.** Le panneau calcule dans le navigateur un résumé des données (projets, planning, retards, chemin critique, commandes, réserves, alertes, factures, derniers rapports). Il l'envoie avec la question à la fonction serveur.

- **La clé API reste sur le serveur.** Elle est rangée dans les secrets Supabase et n'apparaît jamais dans `index.html` ni sur GitHub.
- **Un collaborateur de chantier ne voit pas les prix.** Ils sont retirés du résumé avant l'envoi.
- **L'assistant ne fait que lire.** Il ne modifie aucune donnée.

## Étapes d'installation (à faire par toi, dans cet ordre)

### 1. Créer la clé API Claude
1. Crée un compte sur https://platform.claude.com (la console Anthropic, différente de claude.ai).
2. Ajoute un moyen de paiement et **fixe une limite de dépense mensuelle** (Settings > Limits).
3. Crée une clé API et copie-la. Ne la colle nulle part ailleurs qu'à l'étape 3.

### 2. Créer la table de quota
Dans Supabase, ouvre **SQL Editor**, colle tout le contenu de `code_source/supabase_assistant.sql`, puis clique sur **Run**.

### 3. Déployer la fonction serveur
Première solution, sans rien installer, depuis le tableau de bord Supabase :
1. Va dans **Edge Functions**, puis **Deploy a new function** et **Via Editor**.
2. Nomme-la exactement `assistant`.
3. Remplace le code proposé par tout le contenu de `supabase/functions/assistant/index.ts`, puis clique sur **Deploy**.
4. Va dans **Edge Functions**, puis **Secrets**, et ajoute :
   - `ANTHROPIC_API_KEY` : la clé de l'étape 1 ;
   - `IA_QUOTA_JOUR` (facultatif) : par exemple `30`.

Seconde solution, avec le Supabase CLI :
```powershell
cd C:\Users\abdou\TABAX_code
npx supabase login
npx supabase link --project-ref qcjxjohoqpegubxfpdxb
npx supabase secrets set ANTHROPIC_API_KEY=ta_cle IA_QUOTA_JOUR=30
npx supabase functions deploy assistant
```

### 4. Publier la nouvelle version de l'application
1. Reconstruis l'application avec `python code_source/build.py`.
2. Copie `code_source/dist/pilote_btp.html` à la place de `index.html` (c'est déjà fait dans ce dossier).
3. Mets en ligne sur GitHub les fichiers modifiés : `index.html`, `code_source/` et `supabase/`. Sur la page du dépôt, utilise **Add file** puis **Upload files**.

### 5. Tester
Connecte-toi dans TABAX (**Paramètres › Compte en ligne**), clique sur **✦ Demander à TABAX** et pose ces questions :
- « Quels chantiers sont en retard ? » (données internes) ;
- « Prix actuel du ciment à Dakar ? » (recherche web : la réponse doit citer ses sources).

## Coût (tarifs Anthropic de novembre 2026, à vérifier sur la page des tarifs)
- **Modèle** `claude-opus-5-5` : 4 $ par million de jetons en entrée, 20 $ en sortie. Les consignes et le résumé sont mis en cache, ce qui réduit le prix des questions suivantes d'une même conversation.
- **Ordre de grandeur** : environ 0,05 $ pour une question interne, environ 0,20 $ pour une question avec recherche web. Les recherches web sont facturées en plus, à l'unité.
- **Garde-fous** :
  - un quota par utilisateur et par jour (`IA_QUOTA_JOUR`) ;
  - au plus 5 recherches et 3 lectures de pages par question ;
  - le plafond mensuel fixé dans la console ;
  - la case « Chercher aussi sur internet », que l'on peut décocher pour les questions purement internes.

## Messages d'erreur possibles
| Message dans le panneau | Cause |
|---|---|
| « Connectez-vous à votre compte en ligne… » | L'utilisateur n'est pas connecté à Supabase |
| « …fonction « assistant » introuvable » | L'étape 3 n'est pas faite |
| « Votre compte n'est pas encore validé… » | Le membre n'est pas actif dans **Paramètres › Équipe** |
| « Limite de N questions par jour atteinte » | Le quota du jour est épuisé |
| « Clé API de l'assistant invalide… » | Le secret `ANTHROPIC_API_KEY` est absent ou faux |

## Ce qui a été vérifié et ce qui ne l'a pas été
- **Vérifié en local, dans un navigateur :**
  - la reconstruction ;
  - le bouton, le panneau, Ctrl+I et Échap ;
  - le résumé des données sur le projet exemple ;
  - le message « connectez-vous » ;
  - l'affichage d'une réponse simulée, au fil de l'eau, avec sources et mise en forme.
- **Pas encore vérifié :** la fonction serveur réelle. Elle n'a été ni compilée ni exécutée, car Deno n'est pas installé sur ce PC et il n'y a pas encore de clé API. Le premier test réel se fera après l'étape 3. En cas d'erreur, le journal se trouve dans Supabase, sous **Edge Functions › assistant › Logs**.
