#!/usr/bin/env node

const Ajv = require("ajv");
const fs = require("fs");
const path = require("path");

// Determine project root: either provided as first argument or current working directory
const projectRoot = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();

// Canonical OpenSpec governance locations
const schemaDir = path.join(projectRoot, ".openspec", "schemas");
const specsDir = path.join(projectRoot, ".openspec", "specs");
const governanceDir = path.join(projectRoot, ".openspec", "governance");
const statePath = path.join(projectRoot, ".openspec", "workflow-state.json");

const ajv = new Ajv({ allErrors: true });

/**
 * Validate a single JSON file against a schema file.
 * For required governance files, missing files are treated as failures.
 */
function validateRequiredFile(schemaPath, dataPath, label) {
  if (!fs.existsSync(dataPath)) {
    console.log(`❌ ${label} is missing. This file is required.`);
    return false;
  }

  if (!fs.existsSync(schemaPath)) {
    console.log(`❌ Schema for ${label} not found: ${schemaPath}`);
    return false;
  }

  let schema;
  try {
    schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  } catch (err) {
    console.log(`❌ Schema for ${label} is not valid JSON: ${err.message}`);
    return false;
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  } catch (err) {
    console.log(`❌ ${label} is not valid JSON: ${err.message}`);
    return false;
  }

  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (valid) {
    console.log(`✅ ${label} is valid.`);
    return true;
  } else {
    console.log(`❌ ${label} is INVALID:`);
    // Improved human-readable error output
    validate.errors.forEach(err => {
      const path = err.instancePath || "root";
      console.log(`   → ${path}: ${err.message}`);
    });
    return false;
  }
}

let failed = false;

// 1. Collect feature names from lifecycle directories
const lifecycleFolders = ["backlog", "ongoing", "completed"];
const featureNames = new Set();

for (const lifecycle of lifecycleFolders) {
  const lifecycleDir = path.join(specsDir, lifecycle);
  if (!fs.existsSync(lifecycleDir)) continue;

  const featureDirs = fs.readdirSync(lifecycleDir, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);

  featureDirs.forEach((feature) => featureNames.add(feature));
}

if (featureNames.size === 0) {
  console.log("⚠️  No feature directories found under .openspec/specs/backlog, ongoing, or completed.");
} else {
  // 2. Validate governance JSON files for each feature
  for (const feature of featureNames) {
    console.log(`\n📁 Validating governance for feature: ${feature}`);

    const featureGovDir = path.join(governanceDir, feature);

    failed |= !validateRequiredFile(
      path.join(schemaDir, "spec.schema.json"),
      path.join(featureGovDir, "spec.json"),
      `${feature}/spec.json`
    );

    failed |= !validateRequiredFile(
      path.join(schemaDir, "plan.schema.json"),
      path.join(featureGovDir, "plan.json"),
      `${feature}/plan.json`
    );

    failed |= !validateRequiredFile(
      path.join(schemaDir, "tasks.schema.json"),
      path.join(featureGovDir, "tasks.json"),
      `${feature}/tasks.json`
    );

    failed |= !validateRequiredFile(
      path.join(schemaDir, "traceability.schema.json"),
      path.join(featureGovDir, "traceability.json"),
      `${feature}/traceability.json`
    );
  }
}

// 3. Validate workflow state
console.log("\n📁 Validating workflow state");
failed |= !validateRequiredFile(
  path.join(schemaDir, "workflow-state.schema.json"),
  statePath,
  "workflow-state.json"
);

// 4. Report final result
console.log("\n" + "=".repeat(50));
if (failed) {
  console.log("❌ Governance validation FAILED. See errors above.");
  process.exit(1);
} else {
  console.log("✅ Governance validation complete. All files are valid.");
  process.exit(0);
}



// Make sure Ajv is installed at the project root (where node_modules is accessible). If not, run:
// npm install ajv
// node .github/scripts/validate-governance.js