import fs from 'node:fs';
import { replaceGenerated } from './build-quick-actions.mjs';
const current = fs.readFileSync('outputs/portal/lead-form.js', 'utf8');
const expected = replaceGenerated(current, 'BORAWARE PROTECTION',
  fs.readFileSync('outputs/portal/boraware-protection.js', 'utf8'));
if (current !== expected || (current.match(/window\.protect_id\s*=\s*'k390'/g) || []).length !== 1)
  throw new Error('Boraware missing, stale or duplicated. Run node scripts/build-quick-actions.mjs before deployment.');
console.log('Boraware k390 canonical protection is present exactly once.');
