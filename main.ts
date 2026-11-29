// America by the Numbers — the program that hands the site in.
//
// The site is plain static files in app/ (HTML, CSS and JavaScript, no
// build step, no network), and its screenshots are in screenshots/.
// This program copies both into the output directory the grader
// provides and writes dossier.json there, the summary the judge reads —
// its screenshots, its first load's files and bytes, and its source —
// using the vendored make.fun library, exactly as the kit's starter
// does. Leave vendor/makefun-frontend.ts as it is: the scorer rebuilds
// the dossier with its own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It is deterministic: the same repository always produces the same
// /output, byte for byte — no clock, no randomness, no network.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyInto(target) {
  mkdirSync(target, { recursive: true });
  cpSync(join(root, "app"), join(target, "app"), { recursive: true });
  const shots = join(target, "screenshots");
  mkdirSync(shots, { recursive: true });
  const mine = join(root, "screenshots");
  if (existsSync(mine)) cpSync(mine, shots, { recursive: true });
}

copyInto(dest);

// The scorer's own caps (reference/gate.json): only text_max_bytes
// shapes the bytes; the others refuse an entry the scorer would refuse
// (more than 4 screenshots or one over 256 KiB; more than 993 files and
// directories in app/ or 16 MiB of app files: app/ counts beside
// /output's own 1000-entry cap, its screenshots/ and dossier.json).
const dossier = buildDossier(dest, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(dest, "dossier.json"), dossier);
