#!/usr/bin/env node
/**
 * Replaces all framerusercontent.com image URLs in src/ (and optionally
 * index.html) with local paths: assets/images/<readable-name>.
 * Run after download-assets.js.
 *
 * Run from project root: node scripts/use-local-assets.js
 */

const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const mappingPath = path.join(projectRoot, "ASSET_MAPPING.json");
const config = JSON.parse(fs.readFileSync(mappingPath, "utf8"));

// Path used in output: from project root, e.g. src/assets/images/name.ext
const localPrefix = "src/" + config.localBasePath + "/";

function replaceUrls(content) {
  let out = content;
  // Match base URL + id (with optional ?query) so we can replace with local path
  const re = new RegExp(
    "https://framerusercontent\\.com/images/([A-Za-z0-9_-]+\\.(?:png|jpg|jpeg|gif|webp|svg))(?:\\?[^\"']*)?",
    "g"
  );
  out = out.replace(re, (match, filename) => {
    const localName = config.images[filename];
    return localName ? localPrefix + localName : match;
  });
  // Also replace bare baseUrl+id (no extension in capture - already have it)
  return out;
}

const srcDir = path.join(projectRoot, "src");
const files = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full);
    else if (/\.(mjs|js|html|css|json)$/.test(name)) files.push(full);
  }
}
walk(srcDir);

let count = 0;
for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  const next = replaceUrls(content);
  if (next !== content) {
    fs.writeFileSync(file, next, "utf8");
    count++;
    console.log(path.relative(projectRoot, file));
  }
}

// Optionally update index.html if it exists
const indexPath = path.join(projectRoot, "clearpath-template.framer.website", "index.html");
if (fs.existsSync(indexPath)) {
  let content = fs.readFileSync(indexPath, "utf8");
  const next = replaceUrls(content);
  if (next !== content) {
    fs.writeFileSync(indexPath, next, "utf8");
    count++;
    console.log("clearpath-template.framer.website/index.html");
  }
}

console.log("\nUpdated", count, "files to use local asset paths.");
