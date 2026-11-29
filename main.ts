// America by the Numbers — staging the site for the grader.
//
// The site is static files in app/ (HTML, CSS, JavaScript; no build
// step, no network) plus screenshots in screenshots/. This program
// copies both into the output directory the grader provides and writes
// dossier.json there — the summary the judge reads, with screenshots,
// first-load files and bytes, and source — through the vendored
// make.fun library, exactly as the kit's starter does. Do not touch
// vendor/makefun-frontend.ts: the scorer rebuilds the dossier with its
// own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is deterministic: the same repository always produces
// the same /output, byte for byte — no clock, no randomness, no network.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's own caps (reference/gate.json): only text_max_bytes
// shapes the bytes; the others refuse an entry the scorer would refuse
// (more than 4 screenshots or one over 256 KiB; more than 993 files and
// directories in app/ or 16 MiB of app files: app/ counts beside
// /output's own 1000-entry cap, its screenshots/ and dossier.json).
const dossierOptions = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copySite(target) {
  // app/ first, then the screenshots beside it; a missing local
  // screenshots folder is fine — the dossier step handles that.
  mkdirSync(target, { recursive: true });
  cpSync(join(rootDir, "app"), join(target, "app"), { recursive: true });
  const shotDir = join(target, "screenshots");
  mkdirSync(shotDir, { recursive: true });
  const localShots = join(rootDir, "screenshots");
  if (existsSync(localShots)) cpSync(localShots, shotDir, { recursive: true });
}

copySite(destDir);

const dossier = buildDossier(destDir, dossierOptions);
writeFileSync(join(destDir, "dossier.json"), dossier);
