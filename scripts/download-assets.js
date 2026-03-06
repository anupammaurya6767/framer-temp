#!/usr/bin/env node
/**
 * Downloads all images from ASSET_MAPPING.json into src/assets/images/
 * with human-readable filenames. Requires network.
 *
 * Run from project root: node scripts/download-assets.js
 */

const fs = require("fs");
const path = require("path");
const https = require("https");

const projectRoot = path.resolve(__dirname, "..");
const mappingPath = path.join(projectRoot, "ASSET_MAPPING.json");
const config = JSON.parse(fs.readFileSync(mappingPath, "utf8"));

const outDir = path.join(projectRoot, "src", config.localBasePath);
fs.mkdirSync(outDir, { recursive: true });

const baseUrl = config.baseUrl.replace(/\/$/, "");
const images = config.images;

function download(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return download(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        reject(new Error(`${url} → ${res.statusCode}`));
        return;
      }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve(Buffer.concat(chunks)));
      res.on("error", reject);
    }).on("error", reject);
  });
}

(async () => {
  for (const [remoteName, localName] of Object.entries(images)) {
    const url = `${baseUrl}/${remoteName}`;
    const dest = path.join(outDir, localName);
    try {
      const buf = await download(url);
      fs.writeFileSync(dest, buf);
      console.log(localName, "←", remoteName);
    } catch (e) {
      console.warn("Skip", remoteName, e.message);
    }
  }
  console.log("\nDone. Assets in", outDir);
})();
