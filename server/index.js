import express from "express";
import cors from "cors";
import gamesRouter from "./src/routes/games.js";
import { Pool } from "pg";
import "dotenv/config";

const app = express();

app.use(express.json());

app.use(cors());

export const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

const checkDbConnection = async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Connected to PostgreSQL database");
    client.release();
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
  }
};

checkDbConnection();

app.use("/games", gamesRouter);

app.use((_req, res) => {
  return res.status(404).json({
    message: "This endpoint does not exist",
  });
});

const PORT = process.env.PORT || PORT;

app.listen(PORT, () => {
  console.log(`Server started om port: ${PORT}`);
});
