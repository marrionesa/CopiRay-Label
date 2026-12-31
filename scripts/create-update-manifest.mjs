#!/usr/bin/env node

import {readFile, writeFile} from 'node:fs/promises';

const args = Object.fromEntries(process.argv.slice(2).reduce((pairs, value, index, values) => {
  if(!value.startsWith('--')) return pairs;
  pairs.push([value.slice(2), values[index + 1] ?? '']);
  return pairs;
}, []));

const required = ['version', 'url', 'signature', 'output'];
for(const name of required){
  if(!args[name]) throw new Error(`Falta --${name}`);
}

const manifest = {
  version: args.version,
  pub_date: args.date || new Date().toISOString(),
  url: args.url,
  signature: (await readFile(args.signature, 'utf8')).trim(),
  notes: args.notes || `CopiRay Label ${args.version}`
};

await writeFile(args.output, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Manifiesto generado: ${args.output}`);
