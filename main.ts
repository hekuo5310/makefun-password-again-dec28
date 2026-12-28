// The Cat Knows It — entry for u-jackxyz72-forgot-your-password-again-the-one-line-99715355.
// Unforgettable password, remembered only by the cat.
// Security improved; access now belongs to the cat.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'I changed it after the breach scare to something unforgettable, then forgot it; only my cat, who walked on the keyboard, knows it now.';

const cap = 140;
if ([...line].length > cap || line.includes('\n')) {
  throw new Error(`line breaks the ${cap}-character one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
