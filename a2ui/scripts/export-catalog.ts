// Writes the Pippa catalog as the JSON document agents receive: catalogs/pippa/v1/catalog.json.
// Generated from the code (src/catalog), so the schema agents see and the components we render can't drift apart.
// Run: npm run catalog
import {writeFileSync, mkdirSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

// The components import the Design System icon registry (js/icons.js), which expects a browser window.
(globalThis as any).window = globalThis;

const {pippaCatalog} = await import('../src/catalog/catalog');
const {pippaDescriptions} = await import('../src/catalog/components');
const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, '../catalogs/pippa/v1/catalog.json');
mkdirSync(dirname(out), {recursive: true});
const json = pippaCatalog.toJson() as any;
for (const [name, description] of Object.entries(pippaDescriptions)) {
  if (json.components?.[name] && description) json.components[name] = {description, ...json.components[name]};
}
writeFileSync(out, JSON.stringify(json, null, 2) + '\n');
const names = Object.keys((json as any).components ?? {});
console.log(`Wrote ${out}\n${names.length} components: ${names.join(', ')}`);
