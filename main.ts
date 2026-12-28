// The Cat Knows It — for u-jackxyz72-forgot-your-password-again-the-one-line-99715355.
// Security went up, access went to the cat, who is not sharing.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const passwordLine =
  'I changed it after the breach scare to something unforgettable, then forgot it; only my cat, who walked on the keyboard, knows it now.';

// Fail fast if the line ever drifts past its single-line allowance.
const limit = 140;
if ([...passwordLine].length > limit || passwordLine.includes('\n')) {
  throw new Error(`line exceeds the ${limit}-character one-line allowance`);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'entry.txt'), passwordLine, 'utf8');
