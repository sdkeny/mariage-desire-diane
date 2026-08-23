# Site de mariage — Désiré & Diane, 17 octobre 2026

Site d'une seule page : photo, compte à rebours, thème, programme de la journée et
formulaire de confirmation de présence. Les réponses arrivent dans une base Supabase
et se consultent depuis le **Table Editor** de Supabase.

## Les fichiers

| Fichier | À quoi ça sert |
|---|---|
| `index.html` | La page vue par les invités |
| `config.js` | **Le seul fichier à modifier** : prénoms, date, thème, programme, clés Supabase |
| `style.css` | L'apparence |
| `app.js` | La mécanique (compte à rebours, formulaire, envoi) |
| `supabase.sql` | Le script à coller dans Supabase pour créer la table |
| `photo-web.jpg` | La photo affichée (1400 px) |
| `photo-small.jpg` | La miniature pour les partages WhatsApp / Facebook |
| `photo.jpg` | L'originale 4000 × 6000 (gardée en réserve) |
| `_optionnel/` | Tableau de bord maison, non utilisé — voir plus bas |

Pour voir le site : double-cliquez sur `index.html`.

---

## 1. Remplir vos informations

Ouvrez `config.js` avec le Bloc-notes (ou VS Code) et complétez :

- **le programme** — les trois blocs `mairie`, `bénédiction`, `réception` contiennent
  aujourd'hui `Mairie de …`, `Adresse complète à compléter`. Remplacez par vos vrais
  lieux et horaires. Les blocs incomplets s'affichent avec un contour en pointillés,
  pour que vous repériez tout de suite ce qu'il reste à faire ;
- **l'heure du compte à rebours** (`dateISO`) — mettez l'heure de la mairie ;
- **le mot d'accueil**, la **tenue**, le **contact**, la **date limite de réponse**.

Un lien Google Maps peut être ajouté dans `carte:` pour chaque événement : un bouton
« Voir le plan » apparaît automatiquement.

---

## 2. Brancher Supabase (réception des réponses)

Tant que cette étape n'est pas faite, un bandeau noir **Mode démonstration** s'affiche
en haut du site et les réponses restent dans le navigateur de l'invité — elles ne vous
parviennent pas. Le bandeau disparaît tout seul une fois les clés renseignées.

1. Allez sur [supabase.com](https://supabase.com) → **New project**
   (nom : `mariage`, région : Europe / Frankfurt, mot de passe : notez-le quelque part).
2. Menu de gauche → **SQL Editor** → **New query** → collez tout le contenu de
   `supabase.sql` → **Run**. Un message vert confirme la création de la table.
3. Menu de gauche → **Project Settings** → **API**. Copiez :
   - **Project URL** → dans `config.js`, ligne `supabaseUrl`
   - **anon public** → dans `config.js`, ligne `supabaseAnonKey`
4. Enregistrez `config.js`, rechargez le site, envoyez une réponse de test.
5. Vérifiez dans Supabase → **Table Editor** → table `rsvp` : votre test doit y être.

### Pourquoi la clé « anon » peut être publique

Le script SQL active la sécurité au niveau des lignes (RLS). Avec cette clé, on peut
**uniquement ajouter** une réponse : impossible de lire la liste des invités, de la
modifier ou de l'effacer. C'est le fonctionnement normal et prévu de Supabase.

La clé **`service_role`**, elle, donne tous les droits : ne la mettez jamais dans
`config.js`, ni sur GitHub. Elle ne sert que dans `admin.html`, où vous la collez à la
main et où elle reste dans votre navigateur.

---

## 3. Consulter les réponses

Tout se passe dans le tableau de bord Supabase, il n'y a rien à installer.

**https://supabase.com/dashboard/project/ugmlrzlwveavsljwerci/editor** → table **`rsvp`** dans la liste de gauche.

Vous y trouvez :

- la liste complète des réponses, la plus récente en haut ;
- le tri en cliquant sur l'en-tête d'une colonne ;
- **Export → Export as CSV** pour ouvrir le tout dans Excel ;
- la suppression d'une ligne : cochez-la → *Delete rows*.

Colonnes utiles : `nom`, `mairie`, `benediction`, `reception`, `invite_par`, `message`.
`accompagne`, `nombre` et `accompagnateurs` sont des restes d'anciennes questions du
formulaire : elles restent vides, on peut les ignorer.

Pour compter les couverts : le nombre de « Oui » dans la colonne `reception`.

### Le dossier `_optionnel/`

Il contient un tableau de bord maison (`admin.html`) avec statistiques et recherche
par nom, plus le script SQL qui lui ouvre l'accès (`admin-mot-de-passe.sql`).
**Il n'est pas utilisé** — le Table Editor fait le même travail sans configuration.

Si vous le voulez un jour : mettez votre mot de passe dans le `.sql`, lancez-le dans
le SQL Editor de Supabase, remontez `admin.html` à côté de `index.html`, ouvrez-le.
Attention, il a besoin de `config.js` et `style.css` : il doit être dans le même
dossier qu'eux pour fonctionner.

> Pourquoi ce détour ? Supabase **interdit l'usage d'une clé secrète dans un
> navigateur** (« Forbidden use of secret API key in browser »). Une page web ne peut
> donc pas lire la table directement : il lui faut un mot de passe vérifié côté base.

---

## 4. Mettre le site en ligne (GitHub Pages)

1. Créez un dépôt GitHub, par exemple `mariage-desire-Valdine`.
2. Envoyez-y **le contenu de ce dossier** (pas le dossier parent) :

   ```bash
   cd "C:\Users\sevar\Desktop\Diane\mariage-site"
   git init
   git add .
   git commit -m "Site de mariage"
   git branch -M main
   git remote add origin https://github.com/sdkeny/mariage-desire-Valdine.git
   git push -u origin main
   ```

3. Sur GitHub : **Settings** → **Pages** → Source : `Deploy from a branch`,
   branche `main`, dossier `/ (root)` → **Save**.
4. Au bout d'une minute, le site est à
   `https://sdkeny.github.io/mariage-desire-Valdine/`.
   C'est ce lien que vous envoyez aux invités.

> ⚠️ **Attention** : `C:\Users\sevar` est déjà un dépôt Git relié à un GitHub public.
> Lancez bien `git init` **depuis le dossier `mariage-site`** (première ligne ci-dessus),
> jamais depuis `C:\Users\sevar`, sinon vous publieriez tout votre dossier utilisateur.

---

## Détails utiles

- Les questions 7 et 8 (nombre et noms des accompagnants) n'apparaissent que si l'invité
  répond « Oui » à « Seras-tu accompagné(e) ? », et deviennent obligatoires à ce moment-là.
- Un champ « Un mot pour les mariés » a été ajouté, facultatif, en fin de formulaire.
- Le message de remerciement s'adapte : chaleureux si la personne vient, compréhensif sinon.
- Le site fonctionne sur téléphone (la photo passe en haut), et s'imprime proprement
  (le formulaire et le compte à rebours sont masqués à l'impression).
