---
titre: Me Retrouver, choix de design, UX, UI et motion design
projet: S_web (site meretrouver.fr)
date: 2026-12-04
statut: site publié, version « B3 Crépuscule »
tags: [design, ux, ui, motion, seo, accessibilité, hypnothérapie, eleventy]
---

# Me Retrouver : choix de design, UX, UI et motion design

Note de référence du site **https://meretrouver.fr** (Eleventy + Nunjucks, statique, hébergé chez OVH).
Chaque choix est relié à sa **raison** et à sa **source**. Les sources sont classées par solidité :

| Niveau | Nature | Poids à lui accorder |
|---|---|---|
| **A** | Norme, documentation officielle, organisme public | Fort |
| **B** | Revue scientifique relue par des pairs | Fort, dans son périmètre |
| **C** | Blogs d'agences et de designers (pratiques de métier) | Faible : opinions concordantes, pas des preuves |
| **D** | Décision de conception sans source externe | À assumer comme un parti pris |

> **Limite à garder en tête.** Aucune étude ne démontre qu'une palette ou une police fait venir plus de patients. Les choix visuels reposent sur des conseils de métier (niveau C) et sur le retour direct de Sébastien. Les choix techniques (performance, accessibilité) reposent, eux, sur des normes (niveau A).

---

## 1. Le problème de départ

- **Contexte :** remplacer un site Next.js par un site statique très simple à maintenir, sans doublons de code, pour un hébergement OVH gratuit. Voir la section 7 pour la mise en œuvre.
- **Crainte exprimée par Sébastien :** que le style donne une image de « cadre supérieur » (carré, classique, corporate) et pas assez « hypnose », alors qu'il manque d'expérience en hypnose et vient d'un passé « carré ».
- **Réponse :** un univers de crépuscule (bleu nuit, pêche, cuivre, mauve) qui reste crédible (bleu profond, typographie sobre) mais chaleureux et un peu onirique. La carte « cadre sup / 100 personnes » ajoutée dans une maquette intermédiaire a été retirée.
- **Maquettes :** exploration dans un artefact Design (cartes A, B, C, Animations, B2 « Nuit adoucie », B3 « Crépuscule »). B3 est la direction retenue : https://claude.ai/artifact/AutMENtPBijc9W8b1rAkAi

---

## 2. Principes directeurs

| # | Principe | Pourquoi | Source |
|---|---|---|---|
| P1 | Un site de thérapie doit **paraître chaleureux, pas clinique ni corporate** | Les guides de métier convergent : typographie « approchable », pas « corporate » ; couleurs douces plutôt que clinique blanc et bleu | C : [Kijo](https://kijo.london/blog/website-design-for-therapists), [Contra](https://contra.com/community/NUqZxaQ2-therapist-website-design-a-warm-and) |
| P2 | **Vrai visage, vraie photo** | Une photo réelle de la personne crée la confiance avant le premier contact ; les photos de banque d'images sont perçues comme impersonnelles | C : [Kijo](https://kijo.london/blog/website-design-for-therapists), [Lowcode](https://www.lowcode.agency/blog/therapy-website-redesign), [eSEOspace](https://eseospace.com/blog/best-website-design-practices-for-therapists-in-2025/) |
| P3 | Une présentation **personnelle** plutôt qu'une liste de diplômes | La page « à propos » doit montrer personnalité, valeurs et style thérapeutique, au-delà des titres | C : [Azurodigital](https://azurodigital.com/psychologist-web-design-tips/) |
| P4 | **Le bleu rassure, mais seul il banalise** | Le bleu évoque calme, confiance et autorité ; les teintes bleues et vertes calmes sont si courantes qu'on risque de se fondre dans la masse | C : [WebFX](https://www.webfx.com/blog/healthcare/therapist-web-design-guide/), [GetResponse](https://getresponse.com/blog/therapist-website-design) |
| P5 | **Clarté de la prochaine étape** | Savoir quoi faire ensuite est l'un des changements les plus rentables d'un site de thérapie, sans travail de design | C : [Lowcode](https://www.lowcode.agency/blog/therapy-website-redesign) |
| P6 | **Mouvement doux, jamais envahissant**, et toujours désactivable | Des animations subtiles et apaisantes sont recommandées ; le mouvement peut provoquer vertiges et nausées chez certaines personnes | C : [Azurodigital](https://azurodigital.com/psychologist-web-design-tips/) ; A : [WCAG 2.3.3](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions) |
| P7 | **Rapidité perçue** : le premier écran doit apparaître vite | Un bon Largest Contentful Paint est de 2,5 s ou moins | A : [web.dev LCP](https://web.dev/articles/lcp) |

**Comment la tension P4 a été résolue** : bleu nuit profond (confiance, sérieux) **associé** à des accents chauds pêche et cuivre et à une touche de mauve, pour ne pas ressembler à un site médical ou d'entreprise. C'est un parti pris de niveau D, appuyé sur P1 et P4.

---

## 3. UI : identité visuelle

### 3.1 Palette (variables CSS dans `src/assets/css/main.css`, section 1)

| Rôle | Couleur | Valeur |
|---|---|---|
| Nuit (fond le plus sombre) | night | `#0d2c40` |
| Marine | navy | `#123a52` |
| Pétrole | petrol | `#14435c` |
| Pêche (accent principal, boutons) | peach | `#f0cda8` |
| Pêche douce | peach-soft | `#f6dcc0` |
| Cuivre | copper | `#d99a73` |
| Mauve | mauve | `#9a86b8` |
| Ciel | sky | `#2a7391` |
| Terre cuite (liens sur fond clair) | terracotta | `#a64b2f` |
| Papier (fond crème) | paper | `#f8f1e7` |
| Carte | card | `#fffbf5` |
| Filet | line | `#e8d9c3` |
| Pied de page | footer | `#0a2433` |

- **Pourquoi :** nuit et pétrole pour la confiance (P4) ; pêche, cuivre et crème pour la chaleur et éviter le clinique (P1) ; mauve pour la touche onirique « hypnose » (D).
- **Mode sombre / clair par contexte :** les bandes sombres redéfinissent les variables (`--heading`, `--ink-soft`, `--accent`, `--link`, `--btn-*`) ; les cartes claires posées dessus les rétablissent. Un seul jeu de composants sert donc pour les deux contextes.
- **Lisibilité :** les liens sur fond clair utilisent la terre cuite et non la pêche, pour garder du contraste. À revérifier avec un outil de contraste si la palette change (D).

### 3.2 Typographie

| Usage | Police | Détail |
|---|---|---|
| Titres | **Newsreader** (axe optique `opsz` + graisse, plus italique) | Serif chaleureux, plus serré en grande taille grâce à l'axe optique |
| Texte | **DM Sans** (graisse variable) | Sans-serif lisible, « approchable » |

- **Pourquoi :** une serif douce pour la voix personnelle, une sans-serif pour la lecture ; ni sec ni corporate (P1, niveau C). Le choix précis de ces deux polices est un parti pris (D).
- **Technique :** polices hébergées sur le site (environ 256 Ko au total, licences OFL dans `assets/fonts/`), préchargées dans `head.njk` : pas d'appel à Google Fonts. Cela évite une requête externe et sert la performance (P7).
- **Détails de rendu :** `text-wrap: balance` sur les titres (pas de mot orphelin), l'accent italique du titre d'accueil ne se coupe jamais (`white-space: nowrap`), taille du titre d'accueil `clamp(2.5rem, 6.6vw, 3.75rem)`.

### 3.3 Structure en bandes et vagues

- **Principe :** la page est une suite de **bandes** pleine largeur (`.band--dusk | cream | deep | closing`), séparées par des **vagues** (masque CSS avec SVG en data-URI, variantes `a`, `b`, `c`).
- **Pourquoi :** passer du crépuscule (accueil) au crème (lecture) puis au bleu profond et à la bande finale, sans coupure franche, crée un parcours **doux et continu**, cohérent avec l'univers de l'hypnose (D). Aucune source externe : c'est le cœur du parti pris B3.
- **Mise en œuvre :** `shell` en grille avec une colonne centrale de contenu ; une bande s'étend en pleine largeur. La macro `band(tone, wave, to)` évite de dupliquer le code de chaque section. Voir le README du projet.

### 3.4 Composants

- **Photo ronde** avec trois anneaux (`.portrait`, taille `min(62vw, 22.5rem)`) : choix de Sébastien, repris de la direction B. Appuyée par P2.
- **Légende sous la photo :** « Hypnothérapeute à domicile autour de Pessac, ou en visio » (texte fourni par Sébastien : « à domicile » préféré à « chez vous »).
- **Trois colonnes « Vous vous reconnaissez ? »** : colonnes ouvertes, sans cartes, pour alléger la page (D).
- **Cartes de couleur** `card--peach | mauve | blue` (remplacent les anciennes `gold | burgundy | emerald`).
- **Repères chiffrés** (`.proofs` / `.proof`) pour la section « Ce que dit la recherche » (voir section 6).

---

## 4. UX : parcours et navigation

### 4.1 Page d'accueil (5 zones)

1. **Héros (crépuscule)** : promesse (« Un endroit où le corps et l'esprit peuvent enfin se poser »), texte, deux boutons (« Prendre RDV » vers `/contact/`, « Estimer mon niveau de stress »), pastilles (première séance d'1 h · 70 €, Pessac et environs), portrait.
2. **« Vous vous reconnaissez ? » (crème)** : trois situations (Un corps qui ne suit plus, Une peur plus forte que vous, Des souvenirs qui reviennent) reprises depuis `services.json`.
3. **« Ce qu'on ressent » (bleu profond)** : texte, courte liste, lien « Comprendre l'hypnose », puis l'exercice **Respirez avec moi**.
4. **Bande finale** : « Vous avez déjà été vous-même. Vous pouvez le redevenir. »

- **Pourquoi cet ordre :** reconnaissance de la situation, explication, puis action unique. Le bouton principal reste le même partout (P5).
- **Éléments retirés à la demande de Sébastien :** la section « Je connais ce monde où… » (récit personnel) ; le lien « Ce que dit la recherche » de l'accueil (à l'époque sans preuve solide à montrer) ; le doublon « Hypnothérapie à Pessac » au-dessus du grand titre (il subsiste, masqué, dans le `h1` pour le SEO et les lecteurs d'écran).
- **Éléments évités volontairement :** la carte « cadre supérieur / 100 personnes » (renvoyait l'image « cadre sup »), les photos de banque d'images (P2).

### 4.2 En-tête et navigation

- **Transparent sur la bande bleue**, puis **barre sombre fixe floutée** après 140 px de défilement (classe `is-stuck` dans `main.js`) : la navigation reste accessible sans gêner le héros.
- Marque en **texte seul** (« Me Retrouver · Hypnothérapie · Pessac ») : comme dans la maquette B3. Le fichier logo existe toujours.
- Menu court (5 liens + « Prendre RDV ») : « clarté d'abord, pas d'astuce de navigation » (C : [Kijo](https://kijo.london/blog/website-design-for-therapists)).
- **Menu mobile** à bouton unique, testé en 390 px.

### 4.3 Exercice « Respirez avec moi »

- **Placement :** le bouton est **juste sous le cercle**, pas plus bas. Sinon, après le clic, l'animation sortirait de l'écran (retour de Sébastien). Si la carte n'est pas entièrement visible, la page défile pour la ramener au centre (`keepInView()` dans `breathing.js`).
- **Rythme :** inspiration 4 s, expiration 6 s, soit un cycle de 10 s, environ **6 respirations par minute**.
- **Pourquoi ce rythme :** la respiration lente proche de 6 cycles par minute est celle étudiée pour la réduction du stress. Une méta-analyse de 31 études et 1 133 participants porte sur ce type de respiration (B : [Springer 2023](https://link.springer.com/article/10.1007/s12671-023-02294-2)), et une revue systématique de 15 articles couvre la respiration lente, moins de 10 respirations par minute (B : [Zaccaro et al. 2018](https://pubmed.ncbi.nlm.nih.gov/30245619/)).
- **Portée :** c'est un **outil d'apaisement** démonstratif, pas un traitement ni une preuve d'efficacité de l'hypnose.
- **Accessibilité :** libellé de phase dans une zone `role="status" aria-live="polite"` ; l'exercice s'arrête si l'onglet est masqué ; la carte est cachée sans JavaScript.

### 4.4 Autres pages

- Chaque page de contenu (`/hypnose/`, `/qui-suis-je/`, `/tarifs/`, `/accompagnements/`, blog, contact, test de stress, légal, 404) reprend le même en-tête de bande (macro `pageHeader`) et la même bande finale d'appel à l'action (macro `ctaBlock`) : zéro duplication.
- **`/hypnose/`** garde un fond à plat (`shell--flat`) pour la lecture longue (D).
- **`/accompagnements/`** : les blocs « En chiffres » sont **masqués** car sans source (rangés sous `statsASourcer` dans `services.json`). Voir la section 9.

---

## 5. Motion design

### 5.1 Catalogue

| Élément | Comportement | Raison | Source |
|---|---|---|---|
| Texte du héros | Légère montée à l'apparition, **uniquement `transform`**, jamais d'opacité de départ à 0 | Les éléments d'opacité 0 sont ignorés par le calcul du LCP ; démarrer à 0 retarderait le premier affichage mesuré | A : [web.dev LCP](https://web.dev/articles/lcp) (liste des exclusions, version espagnole : https://web.dev/i18n/es/lcp/) |
| Anneaux autour du portrait | Respiration lente en boucle (`scale` + `opacity`) | Évoque le souffle sans distraire (D) | C : [Azurodigital](https://azurodigital.com/psychologist-web-design-tips/) (animations subtiles) |
| Orbe de respiration | `inhale` / `halo` synchronisés avec 4 s / 6 s | Guide visuel de l'exercice | voir 4.3 |
| Apparition au défilement (`.reveal`) | Fondu doux des sections | Rythme de lecture progressif | D |
| En-tête qui se fixe | Apparition glissée après 140 px | Continuité de navigation | D |
| Transitions entre pages | View transitions du navigateur | Fluidité perçue (consigne projet) | D |
| Survol des colonnes `.sign` | Léger soulèvement | Retour visuel discret | D |

### 5.2 Accessibilité du mouvement

- Règle globale `prefers-reduced-motion: reduce` : l'apparition au défilement passe à l'opacité 1 immédiatement, et la durée d'animation des anneaux tombe à environ 0 (vérifié).
- **Fondement :** `prefers-reduced-motion` détecte si la personne a demandé à son système de réduire les animations (A : [MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)), et permet de proposer une variante réduite à celles et ceux qui subissent le mouvement, jusqu'au mal des transports (A : [web.dev](https://web.dev/articles/prefers-reduced-motion)).
- **WCAG 2.3.3 « Animation from Interactions »** (niveau AAA) : un mouvement déclenché par une interaction doit pouvoir être désactivé, sauf s'il est essentiel ; la technique suffisante C39 s'appuie sur la requête `prefers-reduced-motion` (A : [W3C](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions), [technique C39](https://w3c.github.io/wcag/understanding/animation-from-interactions)).
- **Point de vigilance, voir section 9 :** les anneaux tournent en boucle sans bouton de pause. La norme 2.2.2 « Pause, Stop, Hide » (niveau A) vise le contenu animé qui démarre tout seul (A : [W3C 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)).

---

## 6. Contenu de preuve (section « Ce que dit la recherche », `/hypnose/`)

Objectif de Sébastien : rassurer sans mentir. Trois repères, tous vérifiés :

| Repère | Ce que dit la source | Source |
|---|---|---|
| **79 %** | Méta-analyse de 17 essais : la personne traitée par hypnose a réduit son anxiété davantage qu'environ 79 % du groupe témoin (effet 0,79) ; au suivi le plus long, 7 essais donnent un effet de 0,99. Résultats meilleurs quand l'hypnose est **associée à d'autres interventions psychologiques** | B : [Valentine et al. 2019](https://pubmed.ncbi.nlm.nih.gov/31251710/) |
| **54 %** | Synthèse de 49 méta-analyses (261 études) : 25,4 % des effets sont moyens et 28,8 % forts, soit plus de la moitié ; les effets vont de −0,04 à 2,72 ; seules 9 méta-analyses sont de haute qualité méthodologique | B : [Frontiers in Psychology 2023](https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1330238), [PMC10807512](https://pmc.ncbi.nlm.nih.gov/articles/PMC10807512/) |
| **Inserm** | Rapport 2015 : intérêt thérapeutique pour l'anesthésie et la douleur ; intérêt **potentiel** dans le syndrome du côlon irritable ; données **insuffisantes** pour le sevrage tabagique et la douleur de l'accouchement | A : [Santé.fr, d'après l'Inserm](https://www.sante.fr/etat-des-lieux-lhypnose) |
| Lien « cerveau » | Revue systématique de 40 articles (Wolf et al., *Brain Sciences*, 2022) : changements fonctionnels de l'activité cérébrale sous hypnose, malgré des études hétérogènes. Montre que l'état est mesurable, **pas** une efficacité thérapeutique | B : [MDPI](https://www.mdpi.com/2076-3425/12/1/108) |

**Règles de rédaction retenues**
- Pas de comparaison avec d'autres pratiques (aucune source ne l'autorise).
- Pas de résultat revendiqué pour phobies, burn-out ou stress post-traumatique : les chiffres portent sur l'anxiété, la douleur et l'anesthésie.
- Phrase finale vraie pour Sébastien : accompagnement en plusieurs séances (confirmé), « chacun y répond à son rythme », première séance pour voir si cela convient.
- À corriger si on veut coller au texte de l'Inserm : « intérêt thérapeutique reconnu » devrait devenir « démontré pour la douleur et l'anesthésie, prometteur pour le côlon irritable ».

---

## 7. Performance, SEO et technique

| Choix | Détail | Source |
|---|---|---|
| Site statique | Eleventy 3 + Nunjucks, contenu en JSON dans `src/_data`, sortie dans `dist/`, aucune dépendance côté visiteur | Consigne du projet |
| Polices locales + préchargement | Pas de requête tierce, pas de saut de mise en page | A : [web.dev LCP](https://web.dev/articles/lcp) |
| Photo du héros | WebP 480 px, `fetchpriority="high"`, hors `loading="lazy"` | A : [web.dev LCP](https://web.dev/articles/lcp) |
| Mesure | LCP d'environ 0,34 s sur l'accueil en ligne (une mesure sur ordinateur, le 4 déc. 2026, pas une donnée de terrain). Seuil « bon » : 2,5 s ou moins | A : [web.dev LCP](https://web.dev/articles/lcp) |
| Cache | CSS, JS et polices : 1 an, `immutable`, appelés avec `?v=<empreinte>` ; HTML revalidé à chaque visite | D, bonnes pratiques usuelles |
| Une seule adresse officielle | `http` et `www` redirigés en 301 vers `https://meretrouver.fr` ; canonical, sitemap et robots alignés | D |
| HSTS | `max-age` de 6 mois, sans sous-domaines | D |
| Titres de page | Titre court facultatif `seoTitle` (moins de 46 caractères avant le suffixe) pour éviter la coupure dans les résultats | D |
| Données structurées | Fichier `lib/schema.js` ; l'adresse factice « À définir » est exclue | D |
| Sécurité | En-têtes et CSP dans `.htaccess` | D |

---

## 8. Journal des décisions (retours de Sébastien)

| Demande | Décision |
|---|---|
| Essayer B « adoucie » | B2 « Nuit adoucie » créé |
| Reprendre la photo ronde comme dans B ; soigner les transitions (menu, zone bleue) | Photo ronde + anneaux ; vagues entre bandes ; en-tête transparent puis fixe |
| Vérifier que le style ne fait pas « cadre sup » ; manque d'expérience en hypnose | Audit du style, carte « cadre sup » retirée ; B3 « Crépuscule » ; ton chaleureux |
| Retirer « Je connais ce monde où… » ; bouton de respiration sous l'image | Section retirée ; bouton sous le cercle ; défilement automatique |
| « À domicile » ou « chez vous » | « à domicile » retenu dans la légende |
| Retirer le lien « Ce que dit la recherche » | Lien retiré de l'accueil ; ajout d'une idée d'étude 2022, reportée (« on verra après ») |
| Appliquer B3 à tout le site | Fait sur toutes les pages |
| Corriger « Un corps qui ne lâche plus » | « Un corps qui ne suit plus » |
| Section recherche plus rassurante, sans mentir | Repères chiffrés sourcés (section 6) |
| Supprimer le doublon « Hypnothérapie à Pessac » | Masqué visuellement, conservé pour le SEO |

---

## 9. Points ouverts

1. **Chiffres de la page Accompagnements** : non sourcés, dont une allégation d'efficacité (« 70 % des personnes accompagnées par hypnose… »). Masqués. À sourcer avant de les réafficher (renommer `statsASourcer` en `stats`).
2. **Anneaux animés sans pause** : voir 5.2. Piste : les arrêter après quelques cycles ou ajouter un bouton de pause.
3. **`site.json` à compléter** : adresse, téléphone, identifiant Google Analytics. Vérifier aussi les horaires déclarés (« Lundi à vendredi, 9 h à 18 h »).
4. **Contraste** : refaire un contrôle systématique des couleurs sur toutes les bandes.
5. **Sources du design à enrichir** : les sources de niveau C sont des guides d'agences ; elles sont concordantes mais ne sont pas des preuves. Aucune étude A/B propre à ce site n'a été faite.
6. **Mockup de la page Accompagnements** : proposé, pas réalisé.

---

## 10. Références

**Normes et documentation (A)**
- W3C, WCAG 2.1, 2.3.3 Animation from Interactions : https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions
- W3C, WCAG 2.2, 2.2.2 Pause, Stop, Hide : https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide
- MDN, `prefers-reduced-motion` : https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
- web.dev, `prefers-reduced-motion` : https://web.dev/articles/prefers-reduced-motion
- web.dev, Largest Contentful Paint : https://web.dev/articles/lcp
- Santé.fr, État des lieux : l'hypnose (d'après le rapport Inserm 2015) : https://www.sante.fr/etat-des-lieux-lhypnose

**Recherche (B)**
- Valentine et al. 2019, hypnose et anxiété, méta-analyse : https://pubmed.ncbi.nlm.nih.gov/31251710/
- Synthèse de 49 méta-analyses, *Frontiers in Psychology* 2023 : https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1330238 (texte intégral : https://pmc.ncbi.nlm.nih.gov/articles/PMC10807512/)
- Wolf et al. 2022, activité cérébrale sous hypnose, *Brain Sciences* : https://www.mdpi.com/2076-3425/12/1/108
- Zaccaro et al. 2018, respiration lente, *Frontiers in Human Neuroscience* : https://pubmed.ncbi.nlm.nih.gov/30245619/
- Méta-analyse 2023 sur la respiration lente (31 études), *Mindfulness* : https://link.springer.com/article/10.1007/s12671-023-02294-2

**Pratiques de métier (C), à lire avec recul**
- WebFX, guide de design pour thérapeutes : https://www.webfx.com/blog/healthcare/therapist-web-design-guide/
- GetResponse, design de site de thérapeute : https://getresponse.com/blog/therapist-website-design
- eSEOspace, bonnes pratiques 2025 : https://eseospace.com/blog/best-website-design-practices-for-therapists-in-2025/ et https://eseospace.com/blog/calming-client-friendly-website-for-therapy-practice/
- Kijo, 11 conseils : https://kijo.london/blog/website-design-for-therapists
- Lowcode Agency, refonte de site de thérapie : https://www.lowcode.agency/blog/therapy-website-redesign
- Azurodigital, conseils pour psychologues : https://azurodigital.com/psychologist-web-design-tips/
- Contra, exemple de site chaleureux : https://contra.com/community/NUqZxaQ2-therapist-website-design-a-warm-and

**Projet**
- Maquettes (artefact Design) : https://claude.ai/artifact/AutMENtPBijc9W8b1rAkAi
- Site en ligne : https://meretrouver.fr
- Code et README : dossier `site-statique` (variables de design dans `src/assets/css/main.css`, textes dans `src/_data/*.json`)

> **Note sur les sources de la phase de recherche initiale.** Les adresses exactes des articles consultés lors de la toute première recherche de design (avant les maquettes) n'ont pas été conservées. Les recommandations correspondantes (typographie chaleureuse, récit personnel, imagerie authentique, bleu rassurant) ont été **re-sourcées** dans la section 2 avec les articles ci-dessus, vérifiés le 4 décembre 2026.
