const Movie = require("../models/movies-model.js");
const express = require("express")
const router = express.Router() // allows use to attach a group of routes

// I.N.D.U.C.E.S

// Index - GET /movies - render all the Movies
router.get("/", async (req, res) => {
  const allMovies = await Movie.find();
  res.render("movies/index.ejs", { allMovies });
});

// New - GET /movies/new - render the new movie form
router.get("/new", (req, res) => {
  res.render("movies/new.ejs");
});

// Delete - Delete /movies/:movieId - Delete a specific movie from the DB
router.delete("/:movieId", async (req, res) => {
  await Movie.findByIdAndDelete(req.params.movieId);
  res.redirect("/movies");
});

// Update - PUT /movies/:movieId (req.body) - Update a specific movie using req.body
router.put("/:movieId", async (req, res) => {
  req.body.kindaGoesHard = req.body.kindaGoesHard === "on" ? true : false;
  await Movie.findByIdAndUpdate(req.params.movieId, req.body)
  res.redirect(`/movies/${req.params.movieId}`);
});

// Create - POST /moviess - Use the req.body to create a new Movie
router.post("/", async (req, res) => {
  console.log(req.body);
  req.body.kindaGoesHard = req.body.kindaGoesHard === "on";

  await Movie.create(req.body);

  res.redirect("/movies/");
});

// Edit - GET /movies/:MovieId/edit - render a pre populated form to edit the movie
router.get("/:movieId/edit", async (req, res) => {
  const movie = await Movie.findById(req.params.movieId);
  res.render("movies/edit.ejs", { movie });
});

// Show - GET /movies/:movieId - Render a specific movie from the database
router.get("/:movieId", async (req, res) => {
  // const movies = await movies.findById(req.params.fruitId)
  const movie = await Movie.findOne({ _id: req.params.movieId });
  res.render("movies/show.ejs", { movie });
});

module.exports = router;