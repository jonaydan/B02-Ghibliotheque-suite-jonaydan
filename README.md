# 🎬 Ghibliothèque 🏯

Le studio Ghibli a produit des films d'animation extraordinaires, mais nous n'avons pas encore de site pour les mettre en valeur !

Créons ensemble un site de présentation élégant pour ces merveilleux films d'animation japonais. ✨.

## 🚀 Étape 1 : Mise en place serveur Express

### Instructions détaillées

1. Initialisez NPM dans le projet (`npm init -y`)
2. Autoriser la syntaxe ESM (`"type": "module"`)
3. Installez Express (`npm install express`)
4. Empêcher le versionnement des `node_modules` (`.gitignore`)
5. Créez un fichier `index.js` à la racine du projet 
6. Dans ce fichier, importez Express et configurez un serveur de base
7. Déclarer une route `/` qui renvoie un message de test (par exemple `res.send("Home")`)
8. Démarrez le serveur (port 3000 par exemple) avec un message de confirmation
9. Lancer ce serveur, en mode `watch` et tester son bon fonctionnement à l'aide d'un navigateur
10. (Optionel) Ajouter un scripts NPM `dev` qui stock la commande de lancement
11. (Optionel) Installer et configurer ESLint


<details>
<summary>💡 Indice</summary>

La documentation d'Express fournie le code de base d'une application Express si besoin.

Penser à commit régulièrement entre les étapes.
</details>



## 📁 Étape 2 : Mise en place d'un dossier statique

### Instructions détaillées

1. Créez un dossier `public` à la racine de votre projet
2. À l'intérieur, créez deux sous-dossiers : `css` et `img`
3. Placez les fichiers CSS fournis dans le dossier `assets/css`
4. Placez les images fournies dans le dossier `assets/img`
5. Dans votre fichier `index.js`, configurez Express pour qu'il serve les fichiers statiques placés dans ce dossier `public`
6. Testez que vos fichiers statiques sont accessibles, par exemple en visitant `http://localhost:3000/css/style.css` dans votre navigateur

<details>
<summary>💡 Indice</summary>

Express possède une méthode intégrée pour servir des fichiers statiques.
Vous devez utiliser `app.use()` avec la fonction middleware appropriée.
Cette fonction prend en paramètre le chemin relatif vers le dossier contenant vos fichiers statiques (`public`).

Cette configuration doit se trouver **avant** la configuration des routes.

Cherchez dans la documentation Express comment configurer les "static files".
</details>

## 🖌️ Étape 3 : Mise en place de EJS et du dossier views

### Instructions détaillées

1. Installez EJS avec `npm install ejs`
2. Créez un dossier `views` à la racine de votre projet
3. Placez-y les fichiers HTML fournis, à renommer avec l'extension `.ejs`
4. Dans votre fichier `index.js`, configurez Express pour qu'il utilise EJS comme moteur de template
5. Indiquez à Express où trouver les fichiers de vue (dans le dossier `views`)
6. Modifier la route principale (`/`) afin qu'elle renvoie la vue EJS correspondante.

<details>
<summary>💡 Indice</summary>

Pour configurer EJS, vous devez utiliser deux méthodes `app.set()` :
- une pour définir le moteur de template à utiliser (`ejs`)
- une autre pour définir la localisation du dossier des vues 

Cette configuration doit se trouver **avant** la configuration des routes.

Les noms des propriétés à configurer sont documentés dans Express.
</details>


## 📊 Étape 4 : Intégration des données

### Instructions détaillées

1. Examinez le fichier `data/movies.js` fourni pour comprendre sa structure et les données à manipuler
2. Importez ce fichier dans votre `index.js`
3. Vérifiez que les données sont correctement importées en les affichant dans la console

<details>
<summary>💡 Indice</summary>

Pour importer un module local contenant un `export default`, on peut utiliser la syntaxe : 
- `import nomDeVariableAChoisir from "./chemin_relatif_du_fichier.js"` sans oublier l'extension

</details>

## 🏠 Étape 5 : Amélioration de la page d'accueil

### Instructions détaillées

1. Examinez le fichier `home.ejs` fourni pour comprendre sa structure
2. Identifiez les données dynamiques dont cette vue aura besoin.
3. Dans le callback de la route `/`, créer une variable contenant 3 films du studio (ceux de votre choix... ou les 3 premiers de la liste... ou les 3 plus récents par exemple...)
4. Fournir cette variable à la vue lors du `res.render()`
5. Afficher les données dans la vue aux endroits appropriés
6. Testez la route en visitant la page d'accueil dans votre navigateur et vérifier que tous les éléments s'affichent correctement

<details>
<summary>💡 Indice</summary>

Dans le callback de cette route, utilisez `res.render()` avec le nom de votre template et un objet contenant les données à passer au template.

Pour récupérer seulement 3 films depuis la liste complète des films, on peut utiliser la fonction [`.slice()`](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)

Pour trier les films par date de sortie, on peut utiliser la fonction [`toSorted`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)

Dans votre template EJS, vous pouvez accéder aux variables passées avec la syntaxe `<%= nomVariable %>`.

Dans votre template EJS, vous pouvez utiliser un boucle à l'aide de la syntaxe `<% array.forEach(element => %>` ... `<% }) %>`

</details>

## 🎞️ Étape 6 : Création de la page liste des films

### Instructions détaillées

1. Examinez le fichier `movies.ejs` fourni pour comprendre sa structure
2. Identifiez les données dont cette vue aura besoin (ie, la liste complète des films)
3. Dans `index.js`, créez une route pour la page de liste des films (`/movies`)
4. Cette route doit rendre le template `movies.ejs` avec les données des films
5. Modifier la vue pour afficher les données aux emplacements appropriés
6. Testez la route en visitant la page dans votre navigateur et vérifier que tous les films s'affichent


<details>
<summary>💡 Indice</summary>

Pour parcourir un tableau dans EJS, utilisez la syntaxe :
```
<% movies.forEach(movie => { %>
  <!-- HTML pour chaque film -->
<% }); %>
```

</details>

## 🔍 Étape 7 : Création de la route paramétrée

### Instructions détaillées :
1. Examinez le fichier `movie.ejs` fourni pour comprendre sa structure
2. Identifiez les données spécifiques dont cette vue aura besoin
3. Dans `index.js`, créez une route paramétrée pour les détails d'un film (`/movies/:id`)
4. Dans cette route, récupérez l'ID du film depuis les paramètres de la requête
5. Utilisez cet ID pour trouver le film correspondant dans votre tableau de données
6. Passez les données de ce film spécifique à la vue et les afficher
7. Testez la route avec différents IDs de films

<details>
<summary>💡 Indice</summary>

Pour créer une route paramétrée, utilisez `app.get('/movies/:id', callback)`.

Dans le callback, récupérez l'ID avec `req.params.id`. ⚠️ On pense à transformer cette valeur en `number` !

Pour trouver un film spécifique dans le tableau, vous pouvez utiliser la méthode `find()` :

```js
const film = tableauDeFilms.find(f => f.id === idRecherché);
```
</details>

## ⚙️ Étape 8 : Gestion des erreurs pour la route paramétrée

### Instructions détaillées

1. Améliorez la route `/movies/:id` pour gérer le cas où l'ID ne correspond à aucun film
2. Examinez le fichier `404.ejs` fourni
3. Si le film n'est pas trouvé, renvoyez une réponse avec le statut 404
4. Rendez le template d'erreur 404 avec un message approprié
5. Testez cette fonctionnalité en visitant une URL avec un ID de film invalide
6. Assurez-vous que l'utilisateur comprend pourquoi la page n'a pas été trouvée

<details>
<summary>💡 Indice</summary>

Dans votre route paramétrée, ajoutez une condition :

```js
if (LE_FILM_EST_BIEN_TROUVÉ) {
  // Faire le rendu de la vue du film
} else {
  // Définir le statut 404 et faire le rendu de la vue 404
}
```

Pour définir le statut de la réponse, utilisez `res.status(404)` avant `res.render()`.

</details>

## 🧩 Factorisation avec des partials

### Instructions détaillées
1. Identifiez les éléments communs à toutes vos pages (header, navigation, footer)
2. Créez un dossier `partials` dans votre dossier `views`
3. Créez des fichiers séparés pour chaque élément commun (`header.ejs`, `footer.ejs`, ...)
4. Déplacez le code HTML correspondant dans ces fichiers
5. Utilisez la directive `include` d'EJS pour intégrer ces partials dans vos templates
6. Assurez-vous que les données nécessaires (comme le titre) sont correctement passées aux partials
7. Testez que toutes vos pages fonctionnent toujours correctement

<details>
<summary>💡 Indice</summary>

La syntaxe pour inclure un partial dans EJS est :
```
<%- include('chemin/vers/partial', { données }) %>
```

Le chemin est relatif au fichier qui fait l'inclusion.

Vous pouvez passer des données au partial en les incluant dans un objet en second paramètre.

</details>


## 🧩 Bonus - Compléments

Si vous en êtes là... **félicitations** ! Très bon travail 👏

Les bonus suivants ne sont pas guidés, certains peuvent donc demander plus de créativité et/ou de réflexions !

Pensez à commit avant de vous lancer éperduement dans leur réalisation !

### Instructions détaillées

1. Dans la barre de navigation, à côté du lien de navigation "Films", afficher entre parenthèse le nombre total de films dans la bibliothèque (par exemple `Films (22)`).
2. Afficher la durée des films avec le format `H:mm` plutôt que le nombre total de minute.
3. Sur la page de détail d'un film, si le film proposé date d'après 2010, rajouter un symbole "🆕" à côté de la date (oui on sait, ça commence à dater, mais c'est pour l'exemple).
4. Sur la page d'accueil et celle de la liste des films, n'afficher que les 60 premiers caractères de la description.
5. La structure d'un `<article>` est la même sur la page d'accueil que sur la page contenant la liste complète des films. Ne serait-il pas possible de factoriser ? 

---

Bonne chance dans votre voyage au pays des films Ghibli ! 🐉✨


