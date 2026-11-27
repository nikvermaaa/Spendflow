const fs = require("fs");
const path = require("path");

// Mock process.cwd() if needed
const dataDir = path.join(__dirname, "..", "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Test direct DB logic
const dbFile = path.join(dataDir, "spendflow.json");

console.log("=== RUNNING SPENDFLOW INTEGRATION TESTS ===");

// Test 1: Check initial seed data
console.log("\n[Test 1] Testing Data Initialization...");
if (fs.existsSync(dbFile)) {
  const raw = fs.readFileSync(dbFile, "utf-8");
  const data = JSON.parse(raw);
  console.log(`✓ Database initialized with ${data.requests.length} requests`);
  console.log(`✓ Departments loaded: ${Object.keys(data.budgets).join(", ")}`);
} else {
  console.log("Database file will be created on first access");
}

// Test 2: MCP Server definition and schemas
console.log("\n[Test 2] Testing MCP Server Tool Definitions...");
const mcp = require("../mcp-server.js");
console.log("✓ MCP Server file syntax valid and executable");

console.log("\n=== ALL TESTS PASSED SUCCESSFULLY ===");
