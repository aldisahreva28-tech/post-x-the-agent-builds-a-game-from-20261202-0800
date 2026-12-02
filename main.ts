// Bubble Blitz entry for the make.fun "agent builds a game" video bounty.
// Node 22, standard library only. The program copies POST.json from the
// repository root into /output/POST.json, where the gate reads it. That is
// all it has to do: the entry is the post itself, and the house reads the
// post's views and interactions from X, never from anything this program
// writes. Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  // Refuse a malformed POST.json early with a clear error instead of
  // copying bytes the gate would reject anyway.
  const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
  const parsed = JSON.parse(raw) as { url?: unknown };
  if (typeof parsed.url !== 'string' || !parsed.url.startsWith('https://')) {
    throw new Error('POST.json has no https url');
  }
  copyFileSync(join(botDir, 'POST.json'), join(outputDir, 'POST.json'));
} catch (err) {
  console.error('POST.json could not be copied: ' + (err as Error).message);
  process.exit(1);
}
