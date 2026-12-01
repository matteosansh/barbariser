---
name: barbariser
description: Transforme un cours (lien Moodle et/ou dossiers de CM, TD, TP) en jeu de révision « Barbare : Nom du cours » avec chapitres, QCM, questions-réponses, mode hardcore, planning de révision et wiki complet cliquable.
---

# Barbariser un cours

« Barbariser » = transformer un cours en jeu de révision **Barbare**. Le moteur du jeu est fourni dans `assets/template.html` et ne se réécrit pas : on écrit uniquement le bloc de données du cours, on assemble, on vérifie, on livre.

Si les dossiers `assets/` et `scripts/` ne sont pas à côté de ce fichier (compétence enregistrée sans ses fichiers), récupère-les : `git clone --depth 1 https://github.com/matteosansh/barbariser` ; ils sont dans `barbariser/skills/barbariser/`.

Le jeu obtenu contient :
- un écran titre « BARBARE » + nom du cours, 8 thèmes de couleurs (engrenage), animations réglables (Activées par défaut, même si l'appareil réduit les animations ; Auto ou Réduites au choix) ;
- des sessions séparées par combinaison difficulté × rythme (case en haut à droite) :
  - difficultés : Facile (QCM, 3 vies), Normale (réponses écrites puis auto-évaluation, 3 vies), Hardcore (1 vie). Dans tous les modes, perdre toutes ses vies = K.O. : le chapitre n'est pas validé, le suivant reste verrouillé, les erreurs vont au carnet (le message le dit clairement) ;
  - rythmes : Express (1 jour), Normal (7 jours), Tunnel (2 semaines) ;
- un chapitre par document (CM = chapitre, TD et TP = boss), avec fiche de cours puis défi, XP, combos, 30 rangs (0 à 56 200 XP, annonce animée à chaque nouveau rang, tableau des rangs dans Succès) puis prestige infini « Barbare éternel ★n » tous les 5 000 XP, 48 succès (progression, exploits, maîtrise, assiduité, curiosité, horde), carnet d'erreurs et examen blanc final ;
- des schémas (FIG) dans les énoncés, dans les corrections et dans le wiki ;
- une calculatrice scientifique animée (entrée en coup de lame, touches qui claquent, résultat qui jaillit, secousse sur erreur, envoi animé vers la réponse ; suit le réglage Animations) intégrée sur chaque question de calcul (bouton « Calculatrice », Ctrl+K ou touche ²) : ln, exp, log, √, puissances, π, e, factorielle, Ans, historique, virgule acceptée, et bouton « Mettre le résultat dans ma réponse ». Elle s'affiche automatiquement pour toute question numérique `n` (aucune donnée à ajouter) et se range à droite de la question sur grand écran, en bas sur téléphone ;
- une maîtrise par question : +1 par jour (par heure en Express), 3/3 = maîtrisée. Le pourcentage de maîtrise compte chaque cran (1/3 d'une question = 1/3 de point), donc il monte dès le premier chapitre réussi. Chaque jour, toutes les questions déjà vues reviennent en révision ;
- un wiki contenant **tout** le cours : mots en gras cliquables vers leur définition, recherche, bouton « Voir le cours » dans chaque question ;
- une navigation entièrement au clavier : flèches, Entrée, A à D ou 1 à 4, Échap ;
- l'icône d'onglet **Barbarimon** (mascotte originale : brute à cornes et à crête, fond transparent, aux couleurs du thème), intégrée au moteur. Elle est la même pour tous les jeux barbarisés : ne la remplace pas, et n'utilise jamais de personnage existant (Pokémon, mangas, jeux…) comme icône.

Parle à l'utilisateur dans sa langue (le jeu est en français). Tiens une liste de tâches visible.

**Règle absolue : aucune information sur les enseignants.** Le jeu peut être partagé en public. N'écris jamais, nulle part (META, fiches, questions, wiki, README, titres), le nom d'un enseignant ni de tout intervenant, ni leur e-mail, téléphone, bureau, photo ou autre donnée personnelle. Supprime aussi les noms d'étudiants, les identifiants et les adresses Moodle. Mets `META.credit:""`. Si un support cite un enseignant (« d'après M. X »), réécris la phrase sans le nom.

## 1. Récupérer le cours

Si l'utilisateur ne donne ni lien ni fichier, demande-lui le lien Moodle (ou d'une autre plateforme) et/ou les fichiers.

### Dossiers ou fichiers (le plus fiable)
- Fichiers joints : lis-les avec les outils adaptés au format (PDF, PPTX, DOCX).
- Dossier sur l'ordinateur de l'utilisateur : demande l'accès, copie les fichiers dans ton espace de travail, puis extrais le texte avec `pdftotext -layout` ou `pypdf`.

### Lien Moodle
1. Ouvre le lien dans un nouvel onglet du navigateur de l'utilisateur (il est déjà connecté). Ne demande jamais son mot de passe.
2. Liste les ressources avec du JavaScript dans la page : les liens `a[href*="/mod/resource/"]`, `/mod/page/`, `/mod/folder/` et `/mod/quiz/`, avec leur texte et leur section (CM, TD, TP…).
3. Résous chaque fichier : `fetch('/mod/resource/view.php?id=ID&redirect=1')`, puis lis `r.url` et l'en-tête `content-type`.
4. Extrais le texte sans injecter de script distant dans la page :
   - pages Moodle : lecture du texte de la page ;
   - PDF : colle le contenu de `scripts/moodle_pdf_extract.js` dans la page Moodle, puis appelle `await pdfText(url)` ;
   - quiz : seulement si la relecture est autorisée, sinon signale-le.
5. Les sorties JavaScript longues sont tronquées, et les chaînes contenant `=`, `&` ou `;` peuvent être bloquées. Appelle plutôt `showText(titre, texte)`, qui écrit le texte dans la page, puis lis la page avec l'outil de lecture de texte. Un ou deux documents à la fois.
6. Ferme les onglets que tu as ouverts.

Les formules sortent souvent vides (images, polices mathématiques) : reconstitue-les à partir du contexte. Si un PDF reste illisible, demande le fichier ou l'accès au dossier.

## 2. Écrire `data.js`

Pars de `assets/demo-data.js` (un cours d'exemple complet) et remplace tout son contenu. Six constantes, dans cet ordre, avec la première ligne identique :

```js
/* ===== BARBARE : DONNÉES DU COURS (seul bloc à remplacer pour un autre cours) ===== */
const META={course:"La Thermodynamique",titleLines:["La","Thermodynamique"],key:"thermo",credit:"",sources:"tes CM, TD et TP"};
const LEVELS=[ /* chapitres */ ];
const EXTRA={};   // obligatoire, même vide : {idChapitre:[questions en plus]}
const WIKI=[ /* tout le cours */ ];
const GLOSS=[ /* ["terme","idSection"] */ ];
```

### META
- `course` : nom du cours avec son article. Le jeu s'appellera « Barbare : » suivi de ce nom.
- `titleLines` : 2 ou 3 morceaux affichés en grand sur l'écran titre ; le dernier est dessiné en contour.
- `key` : identifiant court, sans espace, propre à ce cours. Il sépare les sauvegardes. Ne le change jamais pour un jeu déjà diffusé.
- `credit` : toujours `""` (jamais de nom d'enseignant, voir la règle absolue).
- `sources` : par exemple « tes CM, TD et TP ».
- `board` (optionnel) : classement multijoueur, voir la section 4. Sans `board`, le jeu fonctionne seul, sans classement.
- `art` et `artLabel` : **l'illustration de l'écran d'accueil, obligatoire et propre au cours** (voir ci-dessous), avec sa description pour les lecteurs d'écran.

### L'illustration d'accueil (`META.art`)
Chaque cours a sa propre image d'accueil, dessinée par toi en SVG, qui montre l'idée centrale du cours. Par exemple :
- probabilités : des dés et une courbe en cloche ;
- thermodynamique : un piston et un cycle de Carnot ;
- apprentissage automatique : des points séparés par une frontière, une sigmoïde et un arbre de décision ;
- droit des contrats : un contrat signé et une balance ;
- biologie cellulaire : une cellule et son noyau.

`META.art` contient le **contenu** d'un SVG de `viewBox="0 0 480 500"`, sans la balise `<svg>`. Le moteur ajoute la balise et le décrit avec `artLabel`. Commence toujours par le cadre, puis dessine dans la carte (zone de x 60 à 430 et de y 40 à 470), éventuellement découpée :
```
<polygon class="slab" points="70,0 480,0 410,500 0,500"/><polygon class="card" points="96,34 448,26 392,470 40,478"/>
<g clip-path="url(#cl)"><clipPath id="cl"><polygon points="96,34 448,26 392,470 40,478"/></clipPath> … </g>
```
N'utilise que les classes du moteur, pour que l'image suive le thème choisi (pas de couleur écrite en dur) :
- remplissages : `ink-f`, `acid-f`, `paper-f` ;
- contours : `ink-s`, `acid-s`, `paper-s` (avec `stroke-width`) ;
- texte : `lbl` (grande police d'affichage) ;
- animations : `draw` pour un tracé qui se dessine, `pop` pour une forme qui apparaît (décale-la avec `style="animation-delay:…ms"`) ; `mg` pour une ligne pointillée.

Règles :
- 3 à 5 formes fortes, lisibles de loin, sans texte long (une étiquette `lbl` courte au maximum) ;
- une création **originale** : aucun personnage existant, aucun logo, aucune reprise d'une figure des supports ;
- aucun nom de personne ;
- les guillemets doubles du SVG sont échappés dans la chaîne JavaScript : utilise `json.dumps` pour l'écrire.

Vérifie le rendu sur la capture de l'écran titre faite par `smoke_test.py`.

### LEVELS : un chapitre par document

```js
{id:"cm1",code:"CM1",name:"Titre court",alt:"Sous-titre",boss:0,
 lesson:[["Titre de la carte","2 à 4 phrases claires, formules en Unicode."], …],
 qs:[ … ]}
```

- Un niveau par CM (`boss:0`) et un par TD ou TP (`boss:1`, avec un `alt` commençant par « Boss · »).
- L'ordre du tableau donne l'ordre de progression : place chaque TD ou TP juste après les CM dont il dépend. L'examen final est ajouté automatiquement.
- `lesson` : 4 à 6 cartes « à retenir », compréhensibles par un débutant.
- `qs` : 12 à 18 questions par chapitre, qui couvrent tout le document : définitions, formules, interprétations, pièges, exercices, code. Trois formes possibles :
  - **QCM** : `{q:"…",o:["bonne réponse","leurre","leurre","leurre"],e:"explication"}`.
    - La **première option est la bonne** ; les options sont mélangées à l'affichage.
    - Prévois 4 options (2 sont permises pour un choix binaire), avec des leurres plausibles.
    - La bonne réponse doit se comprendre seule : en mode Normale, elle est affichée comme « réponse attendue ».
    - **Chaque QCM doit aussi marcher en question ouverte** (modes Normale et Hardcore, où les propositions sont cachées). N'écris pas « Laquelle de ces… », « parmi les suivantes », « ci-dessous ». Si la question ne peut se poser qu'avec ses propositions, ajoute une version ouverte `qo` : `{q:"Laquelle de ces actions NE corrige PAS un sur-apprentissage ?",qo:"Cite une action qui NE corrige PAS un sur-apprentissage.",o:[…],e:"…"}`. Sans `qo`, le moteur affiche ces questions en QCM, même en mode Normale.
  - **Calcul** : `{q:"… (2 décimales)",n:0.917,t:0.002,e:"détail du calcul"}`.
    - `t` est la tolérance (0 pour un entier). Précise l'arrondi ou l'unité dans l'énoncé.
    - En mode Facile, le moteur génère lui-même les leurres numériques.
    - Recalcule chaque résultat avec du code avant de l'écrire.
  - **Vrai ou faux** : `{tf:true,q:"Vrai ou faux : …",e:"…"}`. À utiliser avec parcimonie.
- `e` : 1 ou 2 phrases qui expliquent pourquoi la réponse est la bonne, sans simplement la répéter.
- **Explications `e` : le pourquoi, le plus court possible.** Pas de reformulation de la réponse : dis *pourquoi* c'est vrai, en une phrase (≈ 25 mots max), souvent sous forme de chaîne « cause → conséquence ». Ex. « Seuil plus bas → on déclare « malin » plus souvent → moins de cancers ratés (rappel ↑) mais plus de fausses alertes (précision ↓). » Pour un calcul, mets la formule puis **une étape par ligne** avec `\n` : la 1re ligne s'affiche comme texte, les suivantes dans un encadré de calcul aligné (`"Gini = 1 − p₁² − p₂²\n= 1 − (3/8)² − (5/8)²\n= 1 − 0,141 − 0,391\n≈ 0,469"`). Mets les nombres négatifs entre parenthèses dans les produits et les carrés. Les générateurs suivent la même règle.
- **Code lisible.** Tout bout de code (fonction, paramètre, ligne Python, nom de colonne technique) va entre backticks : `` `np.linalg.inv(X.T @ X)` ``, `` `class_weight='balanced'` ``, `` `svc__C` ``. Le jeu l'affiche en police à chasse fixe avec coloration Python, dans les énoncés, les propositions, les corrections et le wiki. Si une proposition est entièrement du code, mets-la entière entre backticks. Dans le code, écris la syntaxe Python réelle (`test_size=0.2`, pas « test_size = 0,2 »). Dans le WIKI, les backticks d'un texte entre `` ` `` (gabarit JS) s'écrivent `` \` ``, et un bloc de code s'écrit ligne par ligne avec `> ` en tête ; coupe les lignes de plus de ~80 caractères comme en Python (parenthèse ouverte puis retour à la ligne indenté). Le validateur refuse les backticks non fermés.
- **Leurres aussi longs que la bonne réponse.** Sinon on devine la réponse à sa longueur. Chaque leurre est une erreur plausible (confusion classique, effet inversé, bonne idée mal appliquée), rédigé avec la même structure et le même niveau de détail que la bonne réponse (ex. « Marge plus étroite : risque de sur-apprentissage » face à « Marge plus large : le modèle tolère plus d'erreurs »). Garde la bonne réponse concise (le pourquoi va dans `e`). Au total, la bonne réponse ne doit être la plus longue que dans ~25 % des QCM : le validateur refuse au-delà de 35 % et signale les cas flagrants.
- **Chaque question doit être autonome.** Les questions sont mélangées : ne commence jamais par « Même matrice… », « Même exercice… ». Ne demande jamais une valeur « du TP » ou « du cours » sans la donner dans l'énoncé. Pas non plus de renvoi sans chiffres : « le découpage proposé en cours », « ce jeu de données », « les trois modèles », « au TP2 », noms de colonnes d'un jeu de données (AveRooms, worst area…) : décris la situation en clair (variables, effectifs, réglages) pour qu'un joueur qui n'a pas le TP sous les yeux puisse répondre. Le validateur refuse ces renvois, aussi dans les options et les explications. **Montre ce dont la question parle** : si elle porte sur une matrice, un tableau, un arbre ou un nuage de points précis (« la matrice de design X », « ce nœud »…), affiche-le en figure (`fig`, de préférence via un générateur qui tire des valeurs neuves) et décris-le dans l'énoncé. Pour une matrice : `'<div class="mx"><span class="mxl">X =</span>'+tab([...],rows)+'</div>'`.
- **Les exercices chiffrés sont générés au hasard** dès qu'ils s'y prêtent : calculs, lectures de tableau, de graphe ou d'arbre, petits algorithmes à la main. Ils ont de nouvelles valeurs à chaque partie, avec un schéma si besoin. Écris `{g:"nom",p:{…},q:"énoncé de secours",n:…,t:…,e:"…"}` et définis le générateur dans `GEN` (voir ci-dessous). Vise au moins 2 à 4 exercices générés par chapitre qui contient des calculs.
- **Leurres difficiles (optionnel).** `oh:["leurre proche","leurre proche"]` remplace des leurres d'un QCM quand la question est déjà maîtrisée à 2/3 : les propositions deviennent plus proches de la bonne réponse. Pour les calculs, le moteur resserre seul les propositions avec la maîtrise. La position de la bonne réponse est répartie automatiquement entre A, B, C et D, jamais deux fois de suite au même endroit.

### GEN : les exercices générés
Une constante facultative placée après GLOSS dans `data.js` :
```js
const GEN=(()=>{const R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
return {
  cond(p){ /* tire des valeurs */ return {q:"…", n:0.3, t:0.002, e:"détail du calcul", fig:"<table class='qtab'>…</table>", side:"right"}; }
};})();
```
- Le générateur renvoie un objet de question complet : `q`, `e` et la réponse (`n`+`t`, `o` dont la première option est la bonne, ou `tf`). Il peut aussi renvoyer `qo`.
- `fig` est un schéma optionnel en HTML ou en SVG, affiché à côté de la question : `side:"left"` ou `"right"`. Pour un tableau, utilise la classe `qtab`. Pour un SVG, ajoute la classe `qsvg` et les classes `fk` (encre), `fa` (couleur du thème), `fa-s` (trait de couleur), `ft` (texte), `grid`, `ax` (graduations). Pour un nœud d'arbre, utilise `.tree`, `.tk`, `.tn` et `.tlab` (étiquette), comme dans `assets/demo-data.js` et dans le jeu modèle (KNN avec nuage de points, matrice de confusion, Gini, SVM, Ridge/Lasso…).
- Les valeurs tirées doivent donner une réponse unique et propre : rejette et retire les tirages ambigus (égalités, divisions par zéro). Écris l'explication avec les valeurs réellement tirées.
- N'invente pas d'autre nom de classe : le moteur en utilise déjà beaucoup (`tl`, `q`, `opt`…), et un nom en double casse la mise en page.
- `validate.mjs` exécute chaque générateur 60 fois et refuse les sorties invalides.

### FIG : les schémas du cours

Beaucoup de notions se comprennent mieux avec un dessin : courbes (sigmoïde, ROC, erreur selon la complexité), géométrie (marge d'un SVM, losange du Lasso), découpages (train/test, K-Fold), arbres, nuages de points. Définis-les dans `const FIG={ nom(){ return '<svg …>' } }` à la fin de `data.js`, puis branche-les :

- `ek:"nom"` sur une question : le schéma s'affiche **avec la correction**. C'est le cas par défaut, pour ne pas donner la réponse (ex. « Quelle forme a le domaine Lasso ? » → `ek:"ridgelasso"`).
- `fk:"nom"` : le schéma s'affiche **dans l'énoncé**, quand il est nécessaire pour comprendre la question (ex. les données en croissants pour « que donne un SVM linéaire ? »). Ce schéma ne doit pas contenir la réponse ; fais-en une variante sans la solution si besoin (`moonsq` / `moons`).
- une ligne `!fig nom` dans une section du WIKI : le schéma s'insère à cet endroit du cours (deux lignes `!fig` côte à côte s'affichent l'une à côté de l'autre).

Règles de dessin : `viewBox` d'environ 320 × 210, classe `qsvg` sur le `<svg>`, et uniquement les classes du thème pour les couleurs — `fl` (trait), `fd` (pointillés), `fm` (repère discret), `fz` (zone colorée), `fz2` (zone grise), `fa` / `fa-s` (couleur du thème, plein / trait), `fk` / `fk2` (encre, plein / gris), `fbox` (cadre), `fsv` (cercle de mise en valeur), `ft` (texte), `ax` (texte d'axe). Toujours `text-anchor` explicite sur les textes. Une légende courte en dessous : `<p class="leg">…</p>` (pastilles `<i class="dot">`, `<i class="crs">×</i>`, `<i class="dia">`, `<i class="lna">`, `<i class="lnd">`, `<i class="lnk">`, `<i class="sq a">`, `<i class="sq k">`). Pas de couleur en dur, pas de script. Un nuage « aléatoire » doit être figé (graine fixe) pour que le schéma soit identique à chaque affichage.

Vise un schéma pour chaque notion visuelle du cours et, dans les questions, un `ek` dès que la correction se comprend mieux avec un dessin. `assets/figs-exemple-ml.js` contient 32 schémas d'apprentissage automatique réutilisables (biais-variance, découpage, K-Fold, descente de gradient, Ridge/Lasso, sigmoïde, entropie croisée, matrice de confusion, ROC, seuil, KNN, standardisation, SVM, hinge, C, noyau, γ, croissants, arbre en rectangles, Gini, profondeur, forêt, boosting…) ; `assets/demo-data.js` montre deux schémas simples (Venn, arbre de probabilités). Le validateur vérifie que chaque `fk`, `ek` et `!fig` désigne un schéma qui existe et s'affiche.

### WIKI : le cours entier
Une page par chapitre, **avec le même `id` que le niveau** : le bouton « Voir le cours » cherche la page de l'`id` du niveau.

```js
{id:"cm1",code:"CM1",title:"Titre complet",sections:[{id:"cm1-notion",h:"2. Notion",b:`texte`}, …]}
```

Dans `b`, chaque ligne forme un bloc :
- `## Sous-titre` : sous-titre ;
- `- élément` : élément de liste ;
- `$ formule` : formule encadrée, écrite en Unicode (β̂ = (XᵀX)⁻¹Xᵀy, Σ, √, ≤, ‖w‖, x², σ…) ;
- `> code` : ligne de code (les lignes consécutives sont regroupées) ;
- toute autre ligne non vide : paragraphe.

Le contenu doit être **fidèle et complet** : toutes les diapositives, tous les exercices avec leur correction, le code des TP, le tout réécrit proprement. N'invente rien qui sorte du cours. Prévois 6 à 15 sections par document, avec des ids uniques. N'utilise jamais d'accent grave (`) dans `b`.

### GLOSS : les mots cliquables
Ce sont des paires `["terme tel qu'il apparaît","idSection"]`. Prévois 100 à 160 entrées pour un cours complet :
- les notions, sigles, noms de méthodes et fonctions de code importantes ;
- leurs variantes (singulier et pluriel, sigle et nom long).

Le moteur met en gras la première occurrence de chaque terme dans une section, et ne fait jamais pointer une section vers elle-même.

## 3. Assembler, vérifier

```bash
python3 scripts/assemble.py data.js barbare.html          # injecte data.js dans assets/template.html
node scripts/validate.mjs barbare.html                    # syntaxe + cohérence des données
python3 scripts/smoke_test.py barbare.html --shots captures   # Playwright (ajoute --chrome CHEMIN si besoin)
```

`validate.mjs` vérifie :
- chaque niveau a une page de wiki du même id ;
- chaque terme du glossaire pointe vers une section qui existe ;
- les ids sont uniques ;
- les options des QCM et les nombres des calculs sont bien formés.

`smoke_test.py` joue une partie en Facile (questions, wiki, lien en gras), puis en Normale au clavier, sur ordinateur et sur mobile, et enregistre des captures. Regarde ces captures, puis corrige jusqu'à zéro erreur. Ne modifie ni le CSS ni le moteur.

## 4. Classement multijoueur (optionnel)

Le classement montre tous les joueurs qui ouvrent le même lien : pseudo, XP cumulés, maîtrise, chapitres. Pas de compte pour les joueurs : chacun choisit un pseudo dans le sommaire. Un secret, enregistré dans son navigateur, empêche les autres de modifier son score.

Il faut :
1. **Un projet Supabase gratuit.** L'utilisateur se connecte sur supabase.com (avec GitHub, par exemple) ; ne crée jamais de compte et n'entre jamais de mot de passe à sa place. Crée une organisation et un projet du plan gratuit. Pour le mot de passe de la base, utilise le bouton « Generate a password ».
2. **La base des scores.** Exécute `assets/supabase-classement.sql` une seule fois dans le SQL Editor du projet. Le script crée la table `barbare_scores`, illisible directement, et les fonctions `submit_score` et `get_board`. Un même projet sert à tous les cours : chaque cours est séparé par `META.key`.
3. **La configuration du jeu.** Dans les paramètres du projet (API Keys), récupère l'URL `https://xxxx.supabase.co` et la clé **publique** (`sb_publishable_…` ou `anon`), puis ajoute à META :
   ```js
   board:{url:"https://xxxx.supabase.co",key:"sb_publishable_…"}
   ```
   N'utilise jamais la clé secrète (`sb_secret_…` ou `service_role`) : `validate.mjs` la refuse.
4. **Un hébergement web classique**, par exemple GitHub Pages : crée un dépôt contenant le jeu en `index.html` (avec un fichier `.nojekyll` vide), puis active Pages depuis la branche `main`. Les pages publiées dans un lecteur qui bloque les connexions externes (comme les artifacts Claude) affichent « Classement indisponible » : pour elles, publie une copie sans `board`.
5. **Un test.** Ouvre la page en ligne, puis ouvre le classement : il doit afficher « Personne pour l'instant » ou la liste des joueurs. N'ajoute pas de faux joueurs.

Avant de mettre en ligne un cours en public, rappelle à l'utilisateur que tout le contenu sera visible par quiconque a le lien, et demande-lui s'il est d'accord.

## 5. Livrer

- Si tu peux publier une page web (artifact, hébergement), publie `barbare.html` sous le titre « Barbare : Nom du cours ».
- Sinon, livre le fichier `barbare.html` : il s'ouvre dans n'importe quel navigateur, sans installation.
- Pour une mise à jour, garde la même `META.key` et republie au même endroit.

Termine en quelques lignes :
- nombre de chapitres, de questions, de sections du wiki et de mots cliquables ;
- ce qui n'a pas pu être récupéré (quiz non relisibles, PDF illisibles, formules reconstituées) ;
- un rappel que la progression est sauvegardée dans le navigateur de l'appareil.
