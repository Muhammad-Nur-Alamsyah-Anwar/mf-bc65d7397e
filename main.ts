import { mkdirSync, writeFileSync } from 'node:fs';

const entry =
  'I mistook monthly for minutely and ran it 43,200 times. Sorry: the apology is on a cron too, every minute.';

if (entry.trim().length === 0 || [...entry].length > 140) {
  throw new Error('entry must be 1 to 140 characters of text');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
