// The Monday Morning Commit Message — make.fun bounty
// Writes the funniest single-sentence git commit message explaining
// why production broke on Monday morning. The joke lands on the
// reversal: Friday's "harmless" cleanup deleted the one config file
// nobody owned — and everybody needed.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Commit-message voice, one sentence, no setup. The punchline is the
// config nobody owned but everybody needed — a cleanup so harmless
// it took production down the moment Monday arrived.
const MESSAGE =
  "fix: production broke Monday morning after Friday's 'harmless' cleanup deleted the config nobody owned but everybody needed.";

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 200) {
  console.error(`entry must be 1-200 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (MESSAGE.trim().length === 0) {
  console.error('entry must not be only whitespace');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), MESSAGE);
console.log(`wrote ${MESSAGE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(MESSAGE);
