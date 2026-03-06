#!/usr/bin/env node
/**
 * Reorganizes Framer/inspect export into human-editable src/ layout.
 * - Copies files to src/ with names from FILENAME_MAPPING.json
 * - Rewrites import paths to use new relative paths
 *
 * Run from project root: node scripts/reorganize-to-src.js
 */

const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const mappingPath = path.join(projectRoot, "FILENAME_MAPPING.json");
const config = JSON.parse(fs.readFileSync(mappingPath, "utf8"));

const sourceDir = path.join(projectRoot, config.sourceDir);
const targetDir = path.join(projectRoot, config.targetDir);
const files = config.files;

// old filename -> new path under targetDir (e.g. "core/react.mjs")
const oldToNew = { ...files };

// Build set of target dirs to create
const dirs = new Set();
Object.values(oldToNew).forEach((p) => dirs.add(path.join(targetDir, path.dirname(p))));
dirs.forEach((d) => fs.mkdirSync(d, { recursive: true }));

function rewriteImports(content, fromFileNewPath) {
  const fromDir = path.dirname(path.join(targetDir, fromFileNewPath));
  let out = content;
  // Replace from "./OldName.Hash.mjs" or from './...' with relative path to new file
  for (const [oldName, newPath] of Object.entries(oldToNew)) {
    const toFull = path.join(targetDir, newPath);
    const rel = path.relative(fromDir, toFull).replace(/\\/g, "/");
    const escapedOld = oldName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re1 = new RegExp(`from\\s*["']\\.\\/${escapedOld}["']`, "g");
    const re2 = new RegExp(`import\\(\\s*["']\\.\\/${escapedOld}["']\\s*\\)`, "g");
    out = out.replace(re1, `from "${rel}"`);
    out = out.replace(re2, `import("${rel}")`);
  }
  return out;
}

let copied = 0;
for (const [oldName, newPath] of Object.entries(oldToNew)) {
  const src = path.join(sourceDir, oldName);
  const dest = path.join(targetDir, newPath);
  if (!fs.existsSync(src)) {
    console.warn("Skip (missing):", oldName);
    continue;
  }
  let content = fs.readFileSync(src, "utf8");
  content = rewriteImports(content, newPath);
  fs.writeFileSync(dest, content, "utf8");
  copied++;
  console.log(oldName, "->", newPath);
}

console.log("\nDone. Copied", copied, "files to", targetDir);
