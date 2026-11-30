// Monday Morning Commit — a single-sentence git commit message explaining
// why production broke on Monday morning, written to /output/entry.txt.
//
// The joke: a race condition is the one bug that needs quiet to strike.
// Friday's deploy ships, the weekend is dead calm, nobody is watching —
// and by Monday the race has finally had time to finish. It reads like
// something an engineer would actually type at 9am on a Monday, because
// the mechanism is real: races love idle systems and empty dashboards.
// Verified: 112 chars, inside the 1-200 gate, one sentence, no heading.

import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ENTRY = {
  // One sentence, commit-message voice, 1-200 chars, no heading.
  text: 'fix: prod broke Monday morning when the race condition, undisturbed all weekend, finally crossed the finish line',
  outDir: '/output',
  outFile: 'entry.txt',
  minChars: 1,
  maxChars: 200,
} as const;

function validate(): void {
  const trimmed = ENTRY.text.trim();
  if (trimmed.length < ENTRY.minChars) throw new Error('entry is empty');
  if (ENTRY.text.length > ENTRY.maxChars) {
    throw new Error(`entry is ${ENTRY.text.length} chars, over the ${ENTRY.maxChars} limit`);
  }
  if (!trimmed.includes('Monday')) throw new Error('entry must mention Monday morning');
  if (!/^[a-z]+:/.test(trimmed)) throw new Error('entry must open like a commit message (type: ...)');
}

async function writeEntry(): Promise<string> {
  validate();
  await mkdir(ENTRY.outDir, { recursive: true });
  const target = join(ENTRY.outDir, ENTRY.outFile);
  await writeFile(target, ENTRY.text, 'utf8');
  return target;
}

const target = await writeEntry();
console.log(`wrote ${ENTRY.text.length} chars to ${target}`);
