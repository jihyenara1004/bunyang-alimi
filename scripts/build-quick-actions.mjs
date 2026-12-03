// Run from the repository root: node scripts/build-quick-actions.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export function replaceGenerated(current, name, source) {
  const begin = `// BEGIN GENERATED ${name}`;
  const end = `// END GENERATED ${name}`;
  const start = current.indexOf(begin);
  const block = `${begin}\n${source.trimEnd()}\n${end}`;
  if (start < 0) return `${current.trimEnd()}\n\n${block}\n`;
  const finish = current.indexOf(end, start);
  if (finish < 0 || current.indexOf(begin, start + begin.length) >= 0)
    throw new Error(`Malformed generated section: ${name}`);
  return current.slice(0, start) + block + current.slice(finish + end.length);
}

export function build(current, ui, protection) {
  const result = replaceGenerated(
    replaceGenerated(current, 'SHARED QUICK ACTIONS', ui),
    'BORAWARE PROTECTION', protection
  );
  new vm.Script(result);
  return result;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const file = 'outputs/portal/lead-form.js';
  const result = build(fs.readFileSync(file, 'utf8'),
    fs.readFileSync('outputs/portal/quick-actions.js', 'utf8'),
    fs.readFileSync('outputs/portal/boraware-protection.js', 'utf8'));
  fs.writeFileSync(file, result);
  console.log('Built shared quick actions and Boraware protection; surrounding code retained.');
}
