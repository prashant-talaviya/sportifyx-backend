require("dotenv").config();
const pool = require("../config/db");

const games = [
  { sport: "Cricket", league: "IPL", team_a: "MI", team_b: "CSK" },
  { sport: "Football", league: "EPL", team_a: "Arsenal", team_b: "Chelsea" },
  { sport: "Tennis", league: "ATP", team_a: "Nadal", team_b: "Djokovic" }
];

(async () => {
  for (let g of games) {
    await pool.query(
      "INSERT INTO games (sport, league, team_a, team_b, start_time) VALUES ($1,$2,$3,$4,NOW())",
      [g.sport, g.league, g.team_a, g.team_b]
    );
  }
  console.log("Games seeded");
  process.exit();
})();
