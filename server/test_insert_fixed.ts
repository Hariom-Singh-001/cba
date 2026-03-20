// server/test_insert_fixed.ts
import { db } from "./db";
import crypto from "crypto";

async function test() {
  try {
    console.log("Testing insert into users (fixed)...");
    const username = "testuser_" + Date.now();
    const id = crypto.randomUUID();
    const [rows]: any = await db.query(
      `INSERT INTO users (id, username, email, password, phone, blood_type, full_name) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, username, "test@example.com", "password", "1234567890", "A+", username]
    );
    console.log("Insert successful! Result:", rows);
    
    process.exit(0);
  } catch (error) {
    console.error("Insert failed:", error);
    process.exit(1);
  }
}

test();
