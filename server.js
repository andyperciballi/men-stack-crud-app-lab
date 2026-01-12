const express = require("express");
const app = express();
const Movie = require("./models/movies-model");
const morgan = require("morgan");
const methodOverride = require("method-override");
// grab all our Movies router
const moviesController = require("./controllers/MoviesController");
// Middlewares
require("./db/connection"); // Load in this JS and connect to MongoDB
// Allow my app to use form data - adds formdata to req.body
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev")); // logs request  details to the console
app.use(express.static("public")); // Serve static files from public folder
/* 
  MethodOverride checks the url for a query param of method and will process the reques
  as the methods we provide
  /fruits/12345?_method=PUT
*/
app.use(methodOverride("_method")); // Overrides Request so we can use Put or Delete
// Landing Page
app.get("/", (req, res) => {
  res.render("home.ejs");
});
// Attach all the routes from the controller to our app.
app.use("/movies", moviesController);

app.get("/*splat", (req, res) => {
  res.render("404.ejs", { url: req.url });
});

//Port 
app.listen(3000, () => {
  console.log('The Show Starts on port 3000');
});
