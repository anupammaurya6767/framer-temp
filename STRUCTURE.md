# ClearPath — Name and structure overview

This document describes the **human-editable** layout created from the saved Framer/inspect resources.

## Folder structure

| Folder        | Purpose |
|---------------|--------|
| `src/core/`   | React, Framer, motion, rolldown runtime, shared-lib, code-component runtime |
| `src/components/` | UI components (text scroll reveal, parallax, nav, footer, number flow, etc.) |
| `src/pages/`  | Page modules (Home, About, Services, Stories, Journal, Book a session) |
| `src/entry/`  | Main script and app shell |

## Filename mapping (original → human-editable)

### Core
| Original | New path |
|----------|----------|
| `rolldown-runtime.D1deASqF.mjs` | `core/rolldown-runtime.mjs` |
| `react.DJ3-bv_y.mjs` | `core/react.mjs` |
| `motion.Cn9xs1ca.mjs` | `core/motion.mjs` |
| `framer.Crf3aOVz.mjs` | `core/framer.mjs` |
| `shared-lib.Dp2Ge4-k.mjs` | `core/shared-lib.mjs` |
| `ssg-sandbox_shims.js` | `core/ssg-sandbox_shims.js` |
| `Yg35KMxfO.BQiumeZD.mjs` | `core/framer-code-component-runtime.mjs` |

### Entry
| Original | New path |
|----------|----------|
| `script_main.DPLdzs1n.mjs` | `entry/script_main.mjs` |
| `KjHjgHLSk9QBUk6OYHxRqLxhhcf3djlZqD6BArW55so.sOatZUGr.mjs` | `entry/app-main.mjs` |

### Components (readable names)
| Original | New path |
|----------|----------|
| `TextScrollReveal.CVITfXCV.mjs` | `components/TextScrollReveal.mjs` |
| `TextIndent.BWhnbzJd.mjs` | `components/TextIndent.mjs` |
| `ImageParallaxVerticalNoize.BwpHa8fh.mjs` | `components/ImageParallaxVerticalNoize.mjs` |
| `Animator_Basic_With_Scroll.5eNc7Huo.mjs` | `components/Animator_Basic_With_Scroll.mjs` |
| `r_AbvBOaB.42Xst1Zl.mjs` | `components/IconLeaf.mjs` |
| `QBj4g69NY.CVp-tfCF.mjs` | `components/StylesOrLayout.mjs` |
| `PNyRsgvYz.-mD4PkGQ.mjs` | `components/NavOrMenu.mjs` |
| `CpWYpPTbn.D09SRC9V.mjs` | `components/CardOrBlock.mjs` |
| `FRbQ3ExVo.Cd9PXDBB.mjs` | `components/ImageParallaxBlock.mjs` |
| `G2XDwTXUy.Dme-ObUp.mjs` | `components/HomepageHero.mjs` |
| `H10xW8r4G.RhNbWCuY.mjs` | `components/NumberFlowOrCounter.mjs` |
| `DAqIf75oI.9bLgSBZK.mjs` | `components/StoriesOrList.mjs` |
| `TWbK7EWRw.DxRnE9w9.mjs` | `components/FooterOrLayout.mjs` |
| `W5vJAOUL4.CDSNGMc8.mjs` | `components/ServicesPageContent.mjs` |
| … (see FILENAME_MAPPING.json for full list) | |

### Pages (by page role)
| Original | New path | Page |
|----------|----------|------|
| `augiA20Il.C-bghaoc.mjs` | `pages/page-home.mjs` | Home |
| `SENpfkTNW.J1Bu5Wgl.mjs` | `pages/page-about.mjs` | About |
| `lyJ_vNc6e.iwz9qXDK.mjs` | `pages/page-services.mjs` | Services |
| `yXcf8livs.C3BeNnKu.mjs` | `pages/page-services-meta.mjs` | Services (meta) |
| `QQ7iXJ3ER.D-tdaNs8.mjs` | `pages/page-stories.mjs` | Stories |
| `mOP4qjxd0.BNDa-Ych.mjs` | `pages/page-journal.mjs` | Journal |
| `JQqwjslgT.DhmwAfEj.mjs` | `pages/page-book-a-session.mjs` | Book a session |
| `WeQKRrCBzhjoYjUaPL2wuHQJZrmpnCDbArY-fCWdPH8.BVnz3toS.mjs` | `pages/page-booking.mjs` | Booking |

## How to change names or layout

1. Edit **FILENAME_MAPPING.json** (project root): add/rename entries under `files`.
2. Run: `node scripts/reorganize-to-src.js`
3. The script recreates `src/` with the new paths and rewrites all imports.

You can rename files inside `src/` by hand too; if you do, update any `import` paths that reference them, or add the new names to the mapping and re-run the script after copying from the original export again.
