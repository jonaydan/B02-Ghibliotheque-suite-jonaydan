// import express
import express from "express";

// /!\ NOTE : si on ne met pas "type": "module" dans package .json
// nos fichiers js doivent avoir l'extension .mjs

// import des données
import movies from "./data/movies.mjs";
// console.log(movies);

// on crée une application express
const app = express();

// configuration EJS
app.set("view engine", "ejs");
// on indique aussi le dossier de vues
app.set("views", "./views");

// fichiers statiques (images, CSS, JS (front), etc...).
app.use(express.static('public'));

// route /
app.get("/", (req, res) => {
  // les 3 premiers films
  const movieList = movies.slice(0, 3);
  res.render("home", { movieList }); // "home" => "./views/home.ejs"
});

// liste des films
app.get("/movies", (req, res) => {
  // tous films
  res.render("movies", { movieList: movies }); // "movies" => "./views/movies.ejs"
});

// fiche film
app.get("/movies/:id", (req, res) => {
  // on récupère l'id du film à afficher
  const id = Number(req.params.id); // ou parseInt(req.params.id)
  // console.log(typeof id);
  // on va chercher le film correspondant l'id recherché
  const movie = movies.find(m => m.id === id);
  // => ceal retourne un objet ou undefined

  // si film non trouvé (undefined), 404
  if(!movie) {
    res.status(404).render("404");
  } else {
    // si film trouvé, on l'affiche
    // on dynamise la vue
    res.render("movie", { movie }); // { movie: movie }
  }
})

// démarrer un serveur Web
app.listen(3000, () => {
  console.log(`Server listening on http://localhost:3000`);
});