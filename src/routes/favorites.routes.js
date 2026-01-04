const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const {
  addFavorite,
  removeFavorite,
  getFavorites
} = require("../controllers/favorites.controller");

router.post("/:gameId", auth, addFavorite);
router.delete("/:gameId", auth, removeFavorite);
router.get("/", auth, getFavorites);

module.exports = router;
