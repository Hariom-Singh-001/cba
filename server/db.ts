// server/db.ts
import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Singh@8423179917", // Ideally, put this in a .env file
  database: process.env.DB_NAME || "bloodbank",
  connectionLimit: 10
});