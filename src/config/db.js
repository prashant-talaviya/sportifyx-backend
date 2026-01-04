const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    require: true,
    rejectUnauthorized: false
  },
  max: 5,                  // max connections
  idleTimeoutMillis: 30000, // close idle clients after 30s
  connectionTimeoutMillis: 20000,
  keepAlive: true
});

// Optional: log connection errors
pool.on("error", (err) => {
  console.error("Unexpected PG error", err);
});

module.exports = pool;
