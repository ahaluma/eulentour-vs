// Spielt alle Tests in einer anderen Sprache und meldet, was dort noch deutsch ist: Sätze ohne Übersetzung
// und gesprochene Sätze mit deutschen Wörtern (etwa aus Wörtern, die eine Station selbst zusammensetzt).
// Die Tests selbst schlagen dabei fehl, weil sie deutsche Sätze erwarten; es zählt nur der Bericht.
//   node werkzeuge/sprachprobe.mjs en
import { spawnSync } from 'node:child_process';
import { readFileSync, rmSync } from 'node:fs';

const code = process.argv[2] ?? 'en';
const datei = `/tmp/sprachprobe-${code}.jsonl`;
rmSync(datei, { force: true });
spawnSync(process.execPath, ['--import', new URL('./sprachprobe/vorab.mjs', import.meta.url).pathname, '--test'], {
  cwd: new URL('../', import.meta.url).pathname, env: { ...process.env, SPRACHPROBE: code, SPRACHPROBE_DATEI: datei }, stdio: 'ignore',
});
const zeilen = readFileSync(datei, 'utf8').trim().split('\n').map((z) => JSON.parse(z));
const fehlt = new Set(zeilen.flatMap((z) => z.fehlt));
const DEUTSCH = /[äöüßÄÖÜ]|(?<![\p{L}])(der|die|das|und|ist|ich|nicht|ein|eine|einen|wir|du|sind|hier|noch|mit|auf|zu|den|dem|sie|es)(?![\p{L}])/u;
const LATEIN = /[A-Za-z]{3,}/;
const verdaechtig = new Set(zeilen.flatMap((z) => z.gehoert).filter((s) => (code === 'ne' ? LATEIN.test(s.replace(/\b(Mia|Ben|Lea|Tom|Ali)\b/g, '')) : DEUTSCH.test(s))));
console.log(`Ohne Übersetzung (${fehlt.size}):`);
for (const s of [...fehlt].sort()) console.log(`  ${s}`);
console.log(`\nGesprochen, aber verdächtig (${verdaechtig.size}):`);
for (const s of [...verdaechtig].sort()) console.log(`  ${s}`);
