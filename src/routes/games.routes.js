const express = require("express");
const router = express.Router();
const { getGames } = require("../controllers/games.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/", auth, getGames);

module.exports = router;
