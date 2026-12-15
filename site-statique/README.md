# Site Me Retrouver — version statique (OVH)

Site 100 % HTML / CSS / JavaScript, généré avec [Eleventy](https://www.11ty.dev/) et prêt pour l'hébergement gratuit OVH.

- **`src/`** : les sources (c'est là qu'on modifie le site).
- **`dist/`** : le site généré, prêt à être envoyé sur OVH. Ce dossier est **recréé à chaque build** : ne le modifiez jamais à la main.

---

## 1. Générer le site statique

Prérequis : [Node.js](https://nodejs.org) 18 ou plus (vérifiez avec `node -v`).

Ouvrez un terminal (PowerShell) dans le dossier du projet :

```powershell
cd "C:\Users\Seb\Documents\Hypnose\SiteWeb\MeRetrouver\site-statique"
npm install        # une seule fois (télécharge Eleventy dans node_modules/)
npm run build      # génère le site complet dans dist/
```

`npm run build` commence par vider `dist/`, puis le régénère entièrement : une page supprimée dans `src/` disparaît donc aussi de `dist/`.

Pour travailler avec un aperçu en direct (la page se rafraîchit à chaque modification) :

```powershell
npm start          # puis ouvrir http://localhost:8080 — Ctrl+C pour arrêter
```

> Ouvrir directement `dist/index.html` dans le navigateur ne fonctionne pas correctement (les liens commencent par `/`). Utilisez `npm start`.

| Commande | Effet |
|---|---|
| `npm install` | installe les outils (une seule fois, ou après un changement de `package.json`) |
| `npm start` | aperçu local avec rafraîchissement automatique |
| `npm run build` | génère le site final dans `dist/` (à faire avant chaque mise en ligne) |
| `npm run clean` | supprime `dist/` |

## 2. Mettre en ligne sur OVH

1. `npm run build`
2. Envoyez **le contenu** du dossier `dist/` (pas le dossier lui-même) dans le dossier `www/` de l'hébergement (FTP ou gestionnaire de fichiers OVH). Écrasez les fichiers existants.
3. Vérifiez que le fichier caché **`.htaccess`** a bien été transféré.
4. Si vous avez supprimé une page, supprimez aussi son dossier sur OVH.
5. Quand le certificat SSL est actif : dans `src/.htaccess`, décommentez la redirection HTTPS (et HSTS), puis refaites un build et un envoi.

## 3. Où modifier quoi ?

Règle simple : **chaque information n'existe qu'à un seul endroit.**

| Je veux changer… | Je modifie… |
|---|---|
| E-mail, téléphone (laisser `""` tant qu'il n'y a pas de vrai numéro : il n'est alors affiché nulle part), adresse, lien de rendez-vous (`bookingUrl`), Google Analytics, menu (`nav`, 5 entrées), liens complémentaires du pied de page | `src/_data/site.json` |
| Tarifs, déroulement des séances (affiché sur Tarifs et sur L'hypnose), questions fréquentes, avantages d'une séance | `src/_data/pricing.json` |
| Textes des accompagnements (stress, phobies, TSPT) | `src/_data/services.json` |
| Témoignages (page masquée : hors menu, hors plan du site et `noindex`, tant que ce ne sont pas de vrais avis) | `src/_data/testimonials.json` |
| Page « Qui suis-je » (texte, photo, formation) | `src/_data/about.json` |
| Accueil : titre, texte, légende de la photo (la photo est celle de Qui suis-je), colonnes « Vous vous reconnaissez ? », texte « Ce qu'on ressent », exercice « Respirez avec moi » | `src/_data/home.json` (les signes listés sous chaque colonne viennent de `services.json`) |
| Page « L'hypnose » : explication, « Ce qu'on ressent », les trois peurs (version courte pour l'accueil, longue pour la page), « Ce que dit la recherche » et ses liens | `src/_data/hypnose.json` |
| Bloc « Vous avez déjà été vous-même… » (fin de page) | `src/_data/cta.json` |
| Questions et niveaux du test de stress | `src/_data/stressTest.json` |
| Mentions légales (éditeur, SIRET…) et politique de confidentialité | `src/_data/legal.json` |
| Texte libre d'une page (accueil, tarifs…) | `src/pages/<page>.njk` |
| Mise en page « à plat » (sections sans cadre blanc) d'une page | ligne `shell: shell--flat` dans l'en-tête de la page (utilisée par L'hypnose) ; réglages dans `main.css`, section 5 « Mise en page » |
| Ajouter une zone pleine largeur (bande bleue, crème ou sombre, avec vague) | `{% call band("cream", "b", "deep") %}…{% endcall %}` (voir `src/_includes/macros.njk`) : 1er paramètre = couleur de la zone, 2e = forme de la vague (a, b, c), 3e = couleur de la zone suivante |
| Texte de l'exercice « Respirez avec moi » (durées : 4 s / 6 s) | textes : `home.json`, section `breath` ; durées : `breathing.js` et `@keyframes inhale` dans `main.css` |
| Titre / description Google d'une page | en-tête (entre les `---`) de `src/pages/<page>.njk` |
| En-tête, pied de page, balises SEO | `src/_includes/partials/` |
| Couleurs, polices, espacements | `src/assets/css/main.css` (section 1 : Variables) |
| Règles Apache OVH (cache, sécurité, HTTPS) | `src/.htaccess` |

Après toute modification : `npm run build`, puis envoi de `dist/` sur OVH.

### Bouton « Prendre RDV » et tarifs

- **Bouton « Prendre RDV »** : tant que `bookingUrl` est vide (`""`) dans `src/_data/site.json`, tous les boutons mènent à la page Contact. Pour activer l'agenda en ligne, renseignez-y le lien (par exemple `"bookingUrl": "https://cal.com/meretrouver/rendez-vous"`) : les boutons ouvriront alors l'agenda dans un nouvel onglet.
- **Tarifs** (`src/_data/pricing.json`) : `"showPrices": true` affiche le prix de la séance (70 €, en bas de la page Tarifs, dans le titre et pour Google) ; `false` le masque partout. `"showPackage": true` affiche en plus le forfait de 4 séances (240 €) et son déroulé ; `false` le masque.
- **Page Tarifs** : le déroulement des séances (`process`), les questions fréquentes (`faq`), les bénéfices d'une séance et les lieux se modifient dans le même fichier.
- **Témoignages** : la page `/temoignages/` existe toujours mais n'apparaît ni dans le menu, ni dans `sitemap.xml`, et porte `noindex`. Pour la réactiver une fois de vrais témoignages (avec consentement écrit) saisis dans `testimonials.json` : supprimez la ligne `noindex: true` dans `src/pages/temoignages.njk` et ajoutez-la dans `nav` de `src/_data/site.json`.
- **Contact** : il n'y a plus de formulaire ; l'adresse e-mail affichée (lien `mailto:`) est celle de `email` dans `src/_data/site.json`.

## 4. Ajouter ou supprimer un article de blog

Créez un fichier `src/blog/mon-titre-en-minuscules.md` (le nom du fichier devient l'adresse de l'article) :

```markdown
---
title: "Titre de l'article"
date: "2026-12-10"
description: "Résumé de 120 à 160 caractères, affiché sur Google."
image: /assets/img/blog/mon-image.webp   # optionnel : image de partage
---

Votre texte en Markdown…

## Un sous-titre

![Description de l'image](/assets/img/blog/mon-image.webp)
```

- Brouillon : ajoutez `draft: true` dans l'en-tête, l'article n'est pas publié.
- Suppression : supprimez le fichier `.md` (et son image dans `src/assets/img/blog/`), puis `npm run build`.
- Vidéo YouTube : `{% youtube "IDENTIFIANT", "Titre de la vidéo" %}`
- Le blog, le sitemap et le fil d'Ariane se mettent à jour automatiquement.

## 5. Ajouter une page

1. Créez `src/pages/ma-page.njk` avec cet en-tête :
   ```
   ---
   layout: layouts/page.njk
   permalink: /ma-page/
   title: Titre de la page
   description: Description pour Google (120 à 160 caractères).
   ---
   ```
   (si le texte contient un deux-points `:`, mettez-le entre guillemets)
2. Écrivez le contenu en HTML en dessous.
3. Pour l'ajouter au menu : `src/_data/site.json`, rubrique `nav`.

La page est ajoutée automatiquement au `sitemap.xml`.

## 6. Images

Utilisez de préférence le format **WebP** et des tailles raisonnables (largeur 1200 px maximum pour une image d'article, 100–200 Ko). Outil gratuit : [squoosh.app](https://squoosh.app). Placez-les dans `src/assets/img/`.

## 7. Ce qui est automatique

- **SEO** : balises title/description/canonical/Open Graph par page, données structurées Schema.org (cabinet, tarifs, articles, fil d'Ariane), `sitemap.xml` et `robots.txt` générés à chaque build.
- **Performance** : polices (DM Sans et Newsreader) hébergées sur le site, respect du réglage « réduire les animations », images optimisées, CSS/JS versionnés (`?v=empreinte`) avec cache d'un an, pages revalidées à chaque visite, préchargement des pages au survol et transitions fluides entre pages (navigateurs récents).
- **Accessibilité** : lien d'évitement, navigation clavier, menu mobile, respect de « réduire les animations ».

## 8. En cas de problème

| Symptôme | Solution |
|---|---|
| `npm` n'est pas reconnu | Installez Node.js (version LTS) puis rouvrez le terminal |
| Erreur au build mentionnant `---` ou `YAML` | Un en-tête de page ou d'article est mal formé (souvent un `:` à entourer de guillemets) |
| Le site en ligne ne change pas | Videz le cache du navigateur (Ctrl+F5) et vérifiez que `dist/` a bien été envoyé dans `www/` |
| Une ancienne page est toujours en ligne | Supprimez-la aussi sur OVH : l'envoi n'efface rien |

## Structure

```
site-statique/
├─ src/                 sources du site
│  ├─ _data/            contenus (JSON)               ← le plus souvent modifié
│  ├─ pages/            une page = un fichier .njk
│  ├─ blog/             un article = un fichier .md
│  ├─ _includes/        gabarits (layouts, en-tête, pied de page, macros)
│  ├─ assets/           css/, js/, fonts/, img/
│  ├─ favicon.ico, apple-touch-icon.png    (copiés à la racine du site)
│  └─ .htaccess
├─ lib/schema.js        génération du JSON-LD
├─ eleventy.config.js   configuration (filtres, collections, SEO)
├─ package.json         commandes npm
└─ dist/                site final à envoyer sur OVH (généré, ne pas modifier)
```
