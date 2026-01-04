const pool = require("../config/db");

exports.addFavorite = async (req, res) => {
  try {
    const { gameId } = req.params;

    await pool.query(
      "INSERT INTO favorites (user_id, game_id) VALUES ($1,$2)",
      [req.userId, gameId]
    );

    res.json({ message: "Added to favorites" });
  } catch (err) {
    // Handle unique constraint (already favorited)
    if (err.code === "23505") {
      return res.status(400).json({ message: "Already in favorites" });
    }
    console.error("Error adding favorite:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const { gameId } = req.params;
    await pool.query(
      "DELETE FROM favorites WHERE user_id=$1 AND game_id=$2",
      [req.userId, gameId]
    );
    res.json({ message: "Removed from favorites" });
  } catch (err) {
    console.error("Error removing favorite:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const favs = await pool.query(
      `SELECT g.* FROM games g
       JOIN favorites f ON g.id = f.game_id
       WHERE f.user_id=$1`,
      [req.userId]
    );
    res.json(favs.rows);
  } catch (err) {
    console.error("Error fetching favorites:", err);
    res.status(500).json({ error: err.message });
  }
};
