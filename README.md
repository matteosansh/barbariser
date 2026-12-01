# <img src="docs/img/icone.svg" width="40" alt=""> Barbariser

**Une compétence (skill) pour Claude qui transforme n'importe quel cours en jeu de révision.**

Donne à Claude le lien de ton cours sur Moodle et/ou tes fichiers (CM, TD, TP), dis-lui « barbarise mon cours », et tu obtiens **Barbare : Nom du cours**, un jeu complet qui te fait réviser tout le programme jusqu'à le maîtriser.

![Écran titre](docs/img/titre.png)

👉 **[Jouer à la démo](https://matteosansh.github.io/barbariser/)** (un petit cours de probabilités inventé pour l'exemple)

## Ce que contient le jeu

| | |
|---|---|
| **Chapitres** | un par document : les CM sont des chapitres, les TD et TP des boss. Chaque chapitre a une fiche « à retenir » puis un défi. |
| **3 difficultés** | Facile (QCM, 3 vies), Normale (tu écris ta réponse puis tu la compares à la correction, 3 vies), Hardcore (une seule vie). Sans vie, le chapitre n'est pas validé. |
| **3 rythmes** | Express (1 jour), Normal (7 jours), Tunnel (2 semaines) : le jeu planifie les chapitres du jour. |
| **Sessions** | chaque combinaison difficulté × rythme garde sa propre progression ; on passe de l'une à l'autre depuis la case en haut à droite. |
| **Vraie maîtrise** | une question n'est maîtrisée qu'après 3 bonnes réponses sur 3 jours différents ; chaque bonne réponse fait déjà monter la jauge d'un tiers. Chaque jour, toutes les questions vues reviennent. |
| **Wiki du cours** | tout le cours, avec les formules et les corrections. Les mots en gras mènent à leur définition, et le bouton « Voir le cours » de chaque question ouvre la bonne section. |
| **Jeu** | XP, combos, 30 rangs de Gueux à Barbare suprême (jusqu’à 56 200 XP, annoncés à l’écran) puis un prestige infini « Barbare éternel ★ », 48 succès en 6 catégories avec barres de progression, carnet d'erreurs, examen blanc final. |
| **Classement de la promo** | optionnel : chacun choisit un pseudo, et tous ceux qui jouent avec le même lien apparaissent dans un classement (XP, maîtrise, chapitres), avec un onglet Total et un onglet par difficulté, filtrable par rythme. Base gratuite Supabase, sans compte pour les joueurs. |
| **Exercices générés** | les calculs (matrices, distances, arbres, régressions…) ont de nouvelles valeurs à chaque partie, avec un schéma à côté de la question. La bonne réponse change de place à chaque fois, et les propositions se resserrent quand tu maîtrises la question. |
| **Schémas** | courbes, nuages de points, marges, arbres… dans les énoncés quand il le faut, avec la correction et dans le wiki du cours. |
| **Calculatrice scientifique** | animée, sur chaque question de calcul : ln, exp, log, √, puissances, π, e, factorielle, Ans et historique. Un bouton copie le résultat dans ta réponse (Ctrl+K pour l'ouvrir). |
| **Image d'accueil** | une illustration originale propre à chaque cours (dés et courbe en cloche pour les probabilités, frontière de décision pour l'apprentissage automatique…), aux couleurs du thème. |
| **Barbarimon** | la mascotte du jeu, en icône d'onglet, aux couleurs du thème choisi. |
| **Confort** | 8 thèmes de couleurs, animations activées par défaut (réglables : Auto, Réduites), entièrement jouable au clavier (flèches, Entrée, A à D, Échap). |

| Sessions | Sommaire | Question | Wiki |
|---|---|---|---|
| ![](docs/img/sessions.png) | ![](docs/img/sommaire.png) | ![](docs/img/question.png) | ![](docs/img/wiki.png) |

Le jeu est **un seul fichier HTML** : il s'ouvre dans n'importe quel navigateur, sans installation ni compte. La progression est enregistrée dans le navigateur de l'appareil.

## Installation

Télécharge [`barbariser.zip`](https://github.com/matteosansh/barbariser/raw/main/dist/barbariser.zip), ou prends le dossier [`skills/barbariser`](skills/barbariser).

- **Claude (web, bureau, mobile)** : dans les paramètres de Claude, va dans la section des compétences (Skills) et importe `barbariser.zip`. L'exécution de code doit être activée.
- **Claude Code** : copie le dossier dans tes compétences :
  ```bash
  git clone https://github.com/matteosansh/barbariser.git
  cp -r barbariser/skills/barbariser ~/.claude/skills/
  ```

## Utilisation

> Barbarise mon cours de thermodynamique : https://moodle.mon-universite.fr/course/view.php?id=1234

ou

> Barbarise ces fichiers (en joignant les PDF des CM, TD et TP)

Claude :
1. récupère le cours, depuis Moodle via ton navigateur (tu dois être connecté) ou depuis les fichiers et dossiers ;
2. écrit les fiches, les questions (calculs vérifiés), le wiki complet et le glossaire cliquable ;
3. assemble le jeu à partir du moteur fourni, le vérifie et le teste ;
4. te livre « Barbare : Nom du cours ».

L'accès à Moodle passe par une extension de navigateur pour Claude (Claude in Chrome, qui fonctionne aussi dans Brave). Sans elle, donne simplement les fichiers.

## Classement multijoueur

Pour qu'un classement réunisse tous ceux qui jouent avec ton lien :
1. Crée un projet gratuit sur [Supabase](https://supabase.com) (connexion avec GitHub possible).
2. Dans son **SQL Editor**, exécute une fois [`supabase-classement.sql`](skills/barbariser/assets/supabase-classement.sql). Un seul projet suffit pour tous tes cours.
3. Ajoute à `META` l'adresse du projet et sa clé **publique** (`sb_publishable_…`, jamais la clé secrète) :
   `board:{url:"https://xxxx.supabase.co",key:"sb_publishable_…"}`
4. Héberge le jeu sur une page web classique (GitHub Pages par exemple) et partage le lien.

Claude fait tout ça pour toi quand tu demandes un classement. Les scores sont protégés : chaque joueur reçoit un secret enregistré dans son navigateur, et personne d'autre ne peut modifier son score.

## Contenu du dépôt

```
skills/barbariser/
├── SKILL.md                     # les instructions suivies par Claude
├── assets/
│   ├── template.html            # le moteur du jeu (avec le cours d'exemple)
│   ├── supabase-classement.sql  # base du classement multijoueur (à exécuter une fois)
│   └── demo-data.js             # exemple complet du format des données d'un cours
└── scripts/
    ├── assemble.py              # injecte data.js dans le moteur → barbare.html
    ├── validate.mjs             # vérifie la syntaxe et la cohérence des données
    ├── smoke_test.py            # joue une partie dans un navigateur sans interface (Playwright)
    └── moodle_pdf_extract.js    # lit le texte des PDF directement dans une page Moodle
docs/                            # démo jouable (GitHub Pages) et captures
```

Tu peux aussi l'utiliser à la main :

```bash
cd skills/barbariser
python3 scripts/assemble.py mon-cours.js barbare.html
node scripts/validate.mjs barbare.html
python3 scripts/smoke_test.py barbare.html   # nécessite : pip install playwright && playwright install chromium
```

## Bon à savoir

- Les formules des PDF sont souvent des images : Claude les reconstitue à partir du contexte. Relis-les.
- Les quiz Moodle ne sont repris que si leur relecture est autorisée.
- Les jeux ne contiennent jamais le nom ni les coordonnées des enseignants : la compétence les retire et le validateur les signale.
- Les supports de cours appartiennent à leurs auteurs. Réfléchis avant de publier un cours en public.

## Licence

[MIT](LICENSE)
