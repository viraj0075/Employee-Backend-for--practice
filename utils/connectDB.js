import pg from "pg";
import env from "dotenv";
env.config();

const requireEnvVars = [
  "PG_USER",
  "PG_HOST",
  "PG_DATABSE",
  "PG_PORT",
  "PG_PASSWORD",
];

requireEnvVars.forEach((envVar) => {
  if (!process.env[envVar]) {
    console.log("Missing env vars", envVar);
    process.exit(1);
  }
});

const db = new pg.Pool({
  user: process.env.PG_USER,
  port: process.env.PG_PORT,
  host: process.env.PG_HOST,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABSE,
});

db.connect()
  .then(() => {
    console.log("Connected to database");
  })
  .catch((err) => {
    console.log("Connection error", err);
    process.exit(1);
  });

// Error After Connection
db.on("error", (err) => {
  console.log("Database Error", err);
});

export const query = (text, params) => db.query(text, params);
