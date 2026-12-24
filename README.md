# Publications en Théorie des Nombres

Site statique de publications scientifiques en théorie des nombres.  
Prêt à être déployé sur **GitHub Pages**.

## Contenu du site

- **Accueil** : présentation + 3 derniers articles
- **Publications** : liste complète avec recherche et filtres par thèmes
- **Article** : page détail avec rendu mathématique (KaTeX)
- **À propos** : description et instructions d’ajout d’articles

## Structure des fichiers

```
site-theorie-nombres/
├── index.html
├── publications.html
├── article.html
├── about.html
├── css/style.css
├── js/main.js
├── data/articles.json
└── README.md
```

## Déploiement sur GitHub Pages (méthode recommandée)

### 1. Créer un dépôt GitHub

1. Allez sur [github.com](https://github.com) et connectez-vous.
2. Cliquez sur **New repository**.
3. Nommez-le par exemple `theorie-nombres` (ou `username.github.io` si vous voulez l’adresse racine).
4. Laissez-le **Public**.
5. Ne cochez pas “Add a README” (nous avons déjà les fichiers).
6. Cliquez sur **Create repository**.

### 2. Envoyer les fichiers

**Option A – En ligne de commande** (recommandé) :

```bash
cd site-theorie-nombres
git init
git add .
git commit -m "Premier commit : site théorie des nombres"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/theorie-nombres.git
git push -u origin main
```

**Option B – Interface GitHub** :
- Sur la page du dépôt vide, cliquez sur “uploading an existing file”.
- Glissez-déposez tous les fichiers et dossiers du projet.
- Cliquez sur “Commit changes”.

### 3. Activer GitHub Pages

1. Dans le dépôt, allez dans **Settings** → **Pages** (menu de gauche).
2. Sous **Source**, choisissez **Deploy from a branch**.
3. Branch : `main` — dossier : `/ (root)`.
4. Cliquez sur **Save**.

Après 1 à 2 minutes, le site sera accessible à l’adresse :

```
https://VOTRE-USERNAME.github.io/theorie-nombres/
```

(Si le dépôt s’appelle `username.github.io`, l’adresse sera simplement `https://username.github.io/`)

### 4. Vérifier

Ouvrez l’URL. Vous devriez voir la page d’accueil avec les formules mathématiques correctement affichées.

## Ajouter un nouvel article

Éditez `data/articles.json` et ajoutez un objet comme celui-ci :

```json
{
  "id": "mon-nouvel-article",
  "title": "Titre avec formules $E/\\mathbb{Q}$",
  "authors": ["A. Auteur", "B. Coauteur"],
  "date": "2024-11-15",
  "year": 2024,
  "themes": ["courbes-elliptiques", "l-fonctions"],
  "abstract": "Résumé de l’article…",
  "keywords": ["mot-clé1", "mot-clé2"],
  "pdf": "https://lien-vers-le-pdf.pdf",
  "content": "<p>Texte de l’article avec formules $L(E,s)$ ou $$\\zeta(s) = \\sum n^{-s}.$$</p>"
}
```

Thèmes disponibles (clés) :
- `courbes-elliptiques`
- `formes-modulaires`
- `l-fonctions`
- `theorie-analytique`
- `geometrie-arithmetique`
- `approximation-diophantienne`

Après modification, faites un `git add` + `git commit` + `git push`. GitHub Pages se met à jour automatiquement.

## Personnalisation rapide

- **Nom du site** : modifier le texte dans les balises `<a class="logo">` de chaque fichier HTML.
- **Couleurs** : éditer les variables CSS dans `css/style.css` (`--primary`, `--accent`, etc.).
- **PDF** : placez vos fichiers PDF dans un dossier `assets/pdf/` et mettez le chemin relatif dans le champ `"pdf"`.

## Licence

Vous êtes libre d’utiliser et modifier ce code pour votre propre site de publications.
