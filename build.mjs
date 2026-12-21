import { readFileSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const files = ['index.html', 'manifest.json', 'icon.png', 'README.md', 'sw.js'];
const assets = files.map(file => [file,readFileSync(file)]);
const hash = createHash('sha256');
for (const [name,data] of assets) hash.update(name).update(data);
const version = hash.digest('hex').slice(0,16);
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist');
for (const [file,data] of assets) {
  writeFileSync('dist/'+file,file==='sw.js' ? data.toString().replace('werewolf-local','werewolf-'+version) : data);
}
