// server/test_db.ts
import { db } from "./db";

async function test() {
  try {
    console.log("Testing database connection...");
    const [rows]: any = await db.query("SELECT 1 + 1 AS result");
    console.log("Connection successful! Result:", rows[0].result);
    
    const [tables]: any = await db.query("SHOW TABLES");
    console.log("Tables in database:", tables);
    
    const [col_users]: any = await db.query("DESCRIBE users");
    console.log("Columns in users table:", col_users);

    const [col_donations]: any = await db.query("DESCRIBE blood_donations");
    console.log("Columns in blood_donations table:", col_donations);

    const [col_campaigns]: any = await db.query("DESCRIBE campaigns");
    console.log("Columns in campaigns table:", col_campaigns);

    const [col_equipment]: any = await db.query("DESCRIBE equipment_requests");
    console.log("Columns in equipment_requests table:", col_equipment);

    const [col_stories]: any = await db.query("DESCRIBE stories");
    console.log("Columns in stories table:", col_stories);
    
    process.exit(0);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

test();
