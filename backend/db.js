const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function initDB() {
  const connection = await pool.getConnection();

  await connection.query(`
    CREATE TABLE IF NOT EXISTS mood_logs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      mood_input TEXT,
      ai_response TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  connection.release();
}

module.exports = { pool, initDB };