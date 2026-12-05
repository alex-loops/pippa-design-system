// Runs every sample through the Pippa catalog, as the app would, and reports validation errors.
// Usage: npm run validate [-- <folder-or-file> ...]   (default: samples/, samples/a2ui-official/, samples/a2ui-pippa/)
import {readdirSync, readFileSync, statSync, existsSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

(globalThis as any).window = globalThis; // the components import the Design System icon registry

const {MessageProcessor} = await import('@a2ui/web_core');
const {pippaCatalog} = await import('../src/catalog/catalog');
const {PIPPA_CATALOG_ID} = await import('../src/catalog/ids');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const targets = (args.length ? args : ['samples', 'samples/a2ui-official', 'samples/a2ui-pippa']).map(t => resolve(root, t)).filter(existsSync);
const files = targets.flatMap(t => (statSync(t).isDirectory() ? readdirSync(t).filter(f => f.endsWith('.json')).map(f => join(t, f)) : [t]));

let bad = 0;
for (const f of files) {
  const s = JSON.parse(readFileSync(f, 'utf8'));
  const msgs = s.messages.map((m: any) => (m?.createSurface ? {...m, createSurface: {...m.createSurface, catalogId: PIPPA_CATALOG_ID}} : m));
  try {
    new MessageProcessor([pippaCatalog]).processMessages(msgs);
  } catch (e: any) {
    bad++;
    console.log(`✗ ${f.replace(root + '/', '')}: ${e.message}`);
  }
}
console.log(`${files.length - bad} of ${files.length} samples valid`);
process.exit(bad ? 1 : 0);
