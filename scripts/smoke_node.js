const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");

const expectedVersion = fs
  .readFileSync(path.join(projectRoot, ".nvmrc"), "utf8")
  .trim()
  .replace(/^v/, "");

const checks = {
  node_version: process.version === `v${expectedVersion}`,
  basic_calculation: [10, 20, 30].reduce(
    (total, value) => total + value,
    0
  ) === 60,
  json_serialization:
    JSON.parse(JSON.stringify({ status: "PASS" })).status === "PASS",
  project_structure: fs.existsSync(
    path.join(projectRoot, "frontend")
  ),
};

console.log("SMART COMMERCE - NODE.JS SMOKE TEST");
console.log(`Node.js: ${process.version}`);
console.log(`Executable: ${process.execPath}`);

for (const [name, passed] of Object.entries(checks)) {
  console.log(`${name}: ${passed ? "PASS" : "FAIL"}`);
}

const success = Object.values(checks).every(Boolean);

console.log(`RESULT: ${success ? "PASS" : "FAIL"}`);

process.exitCode = success ? 0 : 1;
