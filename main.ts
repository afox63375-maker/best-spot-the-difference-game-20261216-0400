// main.ts — hands Miro's Double Atlas in: copies game/ and screenshots/
// from this repository to the output directory and writes dossier.json with
// buildDossier from the kit's vendor/makefun-game.ts. Node standard library
// only; deterministic, so both grader runs write the same bytes.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

// The caps mirror the gate's: 160 KiB of dossier text, at most 4
// screenshots of 256 KiB, game/ within 993 entries and 48 MiB. Only
// text_max_bytes shapes the dossier bytes; the rest refuse early, exactly
// where the scorer would.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('Miro\u2019s Double Atlas handed in: game/, screenshots/, dossier.json -> ' + outputDir);
