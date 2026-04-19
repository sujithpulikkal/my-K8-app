const express = require("express");
const { Pool } = require("pg");
const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || "db-service",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "myappdb",
});

app.get("/api/messages", async (req, res) => {
  const result = await pool.query("SELECT text FROM messages");
  res.json(result.rows);
});

app.post("/api/messages", async (req, res) => {
  await pool.query("INSERT INTO messages(text) VALUES($1)", [req.body.text]);
  res.sendStatus(201);
});

app.listen(5000, () => console.log("Backend running on port 5000"));
