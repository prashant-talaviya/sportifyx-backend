const pool = require("../config/db");

exports.getGames = async (req, res) => {
  try {
    const { sport } = req.query;

    let query = "SELECT * FROM games";
    let values = [];

    if (sport) {
      query += " WHERE sport=$1";
      values.push(sport);
    }

    const games = await pool.query(query, values);
    res.json(games.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
