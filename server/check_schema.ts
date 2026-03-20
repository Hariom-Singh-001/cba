// server/check_schema.ts
import { db } from "./db";

async function check() {
  try {
    const tables = ['users', 'blood_donations', 'campaigns', 'equipment_requests', 'stories'];
    for (const table of tables) {
      console.log(`--- Schema for ${table} ---`);
      const [columns]: any = await db.query(`DESCRIBE ${table}`);
      console.table(columns);
    }
    process.exit(0);
  } catch (error) {
    console.error("Schema check failed:", error);
    process.exit(1);
  }
}

check();
