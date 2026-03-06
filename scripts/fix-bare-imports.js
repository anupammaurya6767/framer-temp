#!/usr/bin/env node
/**
 * Fixes bare module names (no ./ or ../) in src/ so imports resolve.
 * Run from project root: node scripts/fix-bare-imports.js
 */

const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const srcDir = path.join(projectRoot, "src");

const componentNames = [
  "NavOrMenu",
  "TextScrollReveal",
  "ImageParallaxVerticalNoize",
  "ImageParallaxBlock",
  "CardOrBlock",
  "StylesOrLayout",
  "FooterOrLayout",
  "NumberFlowOrCounter",
  "StoriesOrList",
  "Animator_Basic_With_Scroll",
  "ArticleOrContent",
  "BlockComponent",
  "HomepageHero",
  "IconLeaf",
  "NumberFlowComponent",
  "ServicesPageContent",
  "TextIndent",
];

function walk(dir, fn) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, fn);
    else if (/\.mjs$/.test(name)) fn(full);
  }
}

let count = 0;
walk(srcDir, (file) => {
  const rel = path.relative(srcDir, file);
  const dir = path.dirname(rel);
  let content = fs.readFileSync(file, "utf8");

  if (dir === "components") {
    for (const name of componentNames) {
      const bare = `from "${name}.mjs"`;
      const fixed = `from "./${name}.mjs"`;
      if (content.includes(bare)) {
        content = content.split(bare).join(fixed);
        count++;
      }
    }
  }

  if (dir === "pages") {
    for (const name of ["page-book-a-session", "page-stories"]) {
      const bare = `from "${name}.mjs"`;
      const fixed = `from "./${name}.mjs"`;
      if (content.includes(bare)) {
        content = content.split(bare).join(fixed);
        count++;
      }
    }
  }

  if (dir === "core") {
    for (const name of ["rolldown-runtime", "react", "motion", "framer"]) {
      const bare = `from "${name}.mjs"`;
      const fixed = `from "./${name}.mjs"`;
      if (content.includes(bare)) {
        content = content.split(bare).join(fixed);
        count++;
      }
    }
  }

  fs.writeFileSync(file, content, "utf8");
});

console.log("Fixed", count, "bare imports.");
