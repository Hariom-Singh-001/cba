// server/test_bcrypt.ts
import { hash, compare } from "bcrypt";

async function test() {
  try {
    console.log("Testing bcrypt hash...");
    const startHash = Date.now();
    const h = await hash("password123", 10);
    console.log("Hash created in", Date.now() - startHash, "ms");
    console.log("Hash:", h);
    
    console.log("Testing bcrypt compare...");
    const startCompare = Date.now();
    const match = await compare("password123", h);
    console.log("Compare finished in", Date.now() - startCompare, "ms");
    console.log("Match:", match);
    
    process.exit(0);
  } catch (error) {
    console.error("Bcrypt test failed:", error);
    process.exit(1);
  }
}

test();
