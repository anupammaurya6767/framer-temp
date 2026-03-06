#!/usr/bin/env node
/**
 * Creates re-export stub .mjs files in src/entry/ for every dynamic import
 * that script_main.mjs requests (./HASH.mjs). So the bundle can resolve
 * those paths to our reorganized src/ layout.
 *
 * Run from project root: node scripts/create-dynamic-import-stubs.js
 */

const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const mappingPath = path.join(projectRoot, "FILENAME_MAPPING.json");
const config = JSON.parse(fs.readFileSync(mappingPath, "utf8"));
const entryDir = path.join(projectRoot, "src", "entry");

// Dynamic imports found in script_main.mjs -> path relative to src/ (no leading src/)
const mapped = {
  "6CGSOOXh9ui8inU3UWVlGRL0WLxaKXYnWuqeFsW7DNg.C58F_l4G.mjs": "pages/page-6CGSOOXh.mjs",
  "EQBLxHpzcIdYzVNgHeiDYm-6iQe245bz6zZmkJ3PYIU.C174JQi-.mjs": "components/SectionEQBL.mjs",
  "KjHjgHLSk9QBUk6OYHxRqLxhhcf3djlZqD6BArW55so.sOatZUGr.mjs": "entry/app-main.mjs",
  "PX9hIOIVM.iYoKW2JN.mjs": "components/GenericComponent.mjs",
  "WeQKRrCBzhjoYjUaPL2wuHQJZrmpnCDbArY-fCWdPH8.BVnz3toS.mjs": "pages/page-booking.mjs",
  "bdvXAz87oqMegpMSrKBNMp2g-fJhJVPTDXKkF5AZ34s.BV5E64t8.mjs": "components/HeroOrLanding.mjs",
  "bngAcXZU3Patn-BD3jJU2ziZnkRs1scTHxUE6A_6744.BWwx9c_N.mjs": "components/BlockBngAc.mjs",
};

// Not in export; stub to a fallback so routes don't 404
const fallbacks = {
  "IFPFxw72t9Ch-ofFWi93fBqoBHgm3Rvvag545qMRHK4.QYzI4gTD.mjs": "pages/page-journal.mjs",
  "OktUFLuU7_K7rpTQ2vnyud-MePHMql9D7rqOek31IR0.BpA1vOCU.mjs": "pages/page-about.mjs",
  "Qa7o9jGUcm1eTcgf7EA826KgnTud8kM_eDNQ4pd36zM.DnJHEvIK.mjs": "pages/page-about.mjs",
  "XZPsi-Dr1ZkJSHHlZ4Tp2GjU1U-4PY1xAhq62xH77go.BJ1DI228.mjs": "pages/page-about.mjs",
  "djsBq_gfrJL6ZyTxDjBW9CjK4ylevbGDf7ZlZNFYNx0.DEA5RggR.mjs": "pages/page-about.mjs",
  "pAmDvuf_aez5vQT_YsZdIeVfoIjWMgjxcY8vzjWlHRU.CSJqmJJf.mjs": "pages/page-stories.mjs",
};

// Collection/utils modules: export empty utils so Ai[...]?.utils doesn't crash
const utilsStubs = [
  "W-x72wvWPkkfJ_PHy3CHbtw3I4yMG0MbegJQDT69lmg.B9wM8Nvp.mjs",
  "rJlKscYgAS8aWBL89YroO-L064Bq54_oUoY6N8a060g.I4W_JUZT.mjs",
];

function relFromEntry(targetPath) {
  // targetPath is e.g. "pages/page-6CGSOOXh.mjs" or "entry/app-main.mjs"
  const fromEntry = path.relative(entryDir, path.join(projectRoot, "src", targetPath));
  return fromEntry.replace(/\\/g, "/");
}

if (!fs.existsSync(entryDir)) fs.mkdirSync(entryDir, { recursive: true });

let created = 0;

for (const [hashedName, targetPath] of Object.entries(mapped)) {
  const rel = relFromEntry(targetPath);
  const content = `// Re-export for dynamic import: ${hashedName}
export { default } from "${rel}";
export * from "${rel}";
`;
  const dest = path.join(entryDir, hashedName);
  fs.writeFileSync(dest, content, "utf8");
  console.log(hashedName, "->", rel);
  created++;
}

for (const [hashedName, targetPath] of Object.entries(fallbacks)) {
  const rel = relFromEntry(targetPath);
  const content = `// Fallback stub (original chunk not in export): ${hashedName}
export { default } from "${rel}";
export * from "${rel}";
`;
  const dest = path.join(entryDir, hashedName);
  fs.writeFileSync(dest, content, "utf8");
  console.log(hashedName, "-> (fallback)", rel);
  created++;
}

for (const hashedName of utilsStubs) {
  const content = `// Utils stub (collection/runtime not in export): ${hashedName}
export const utils = {};
export default { utils };
`;
  const dest = path.join(entryDir, hashedName);
  fs.writeFileSync(dest, content, "utf8");
  console.log(hashedName, "-> (utils stub)");
  created++;
}

console.log("\nCreated", created, "stub(s) in src/entry/");
