// server/test_insert.ts
import { db } from "./db";

async function test() {
  try {
    console.log("Testing insert into users...");
    const username = "testuser_" + Date.now();
    const [rows]: any = await db.query(
      `INSERT INTO users (username, email, password, phone, bloodType) 
       VALUES (?, ?, ?, ?, ?)`,
      [username, "test@example.com", "password", "1234567890", "A+"]
    );
    console.log("Insert successful! Result:", rows);
    console.log("Insert ID:", rows.insertId);
    
    process.exit(0);
  } catch (error) {
    console.error("Insert failed:", error);
    process.exit(1);
  }
}

test();
