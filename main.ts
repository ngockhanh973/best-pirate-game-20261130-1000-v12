// main.ts — hands the Tidewrake game in. Node 22, standard library only.
// Copies game/ and screenshots/ beside this file to /output (or
// MAKEFUN_OUTPUT_DIR outside the grader) and writes /output/dossier.json
// with the kit's vendored buildDossier. Runs twice, writes identical bytes.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  const bytes = lstatSync(join(out, 'dossier.json')).size;
  console.log(`tidewrake handed in: dossier.json written (${bytes.toLocaleString('en-US')} bytes)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, err));
  process.exitCode = 1;
}

// Every refusal buildDossier would make, one line each. buildDossier stops
// at its first, so this walk lists them all: caps first, then rules.
function refusalReport(dir: string, err: Error): string {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const gameDir = join(dir, 'game');
  const shotsDir = join(dir, 'screenshots');

  const entries = (path: string, shown: string) => {
    try {
      return readdirSync(path, { withFileTypes: true });
    } catch {
      found.push(`dossier: ${shown} cannot be read`);
      return [];
    }
  };

  try {
    let total = 0;
    let count = 0;
    const stack: string[] = [''];
    while (stack.length > 0) {
      const rel = stack.pop()!;
      for (const e of entries(rel === '' ? gameDir : join(gameDir, rel), 'game/')) {
        const p = rel === '' ? e.name : `${rel}/${e.name}`;
        if (Buffer.byteLength(p) > caps.game_path_max_bytes) {
          found.push(`dossier cap: game/${p} is a path of ${n(Buffer.byteLength(p))} bytes (max ${n(caps.game_path_max_bytes)})`);
        }
        count++;
        const st = lstatSync(join(gameDir, p));
        if (st.isDirectory()) stack.push(p);
        else if (st.isFile()) total += st.size;
        else found.push(`dossier: game/${p} is not a plain file`);
      }
    }
    if (count > caps.game_max_files) found.push(`dossier cap: game/ has ${n(count)} files and directories (max ${n(caps.game_max_files)})`);
    if (total > caps.game_max_bytes) found.push(`dossier cap: game/ comes to ${n(total)} bytes (max ${n(caps.game_max_bytes)})`);
    const index = entries(gameDir, 'game/').find((e) => e.name === 'index.html');
    if (!index) found.push('dossier: game/index.html is missing');
    else if (lstatSync(join(gameDir, 'index.html')).size > INDEX_HTML_MAX_BYTES) {
      found.push(`dossier cap: game/index.html is over ${n(INDEX_HTML_MAX_BYTES)} bytes`);
    }
  } catch {
    found.push('dossier: game/ could not be walked');
  }

  const shots = entries(shotsDir, 'screenshots/')
    .filter((e) => e.isFile() && !e.name.startsWith('.'))
    .map((e) => e.name)
    .sort();
  if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
  if (shots.length > Math.min(caps.screenshots.max, DOSSIER_MAX_IMAGES)) {
    found.push(`dossier cap: screenshots/ has ${n(shots.length)} files (max 4)`);
  }
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const name of shots) {
    const path = join(shotsDir, name);
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
      found.push(`dossier: screenshots/${name} has a bad name`);
    }
    if (lstatSync(path).size > Math.min(caps.screenshots.max_bytes, DOSSIER_MAX_BYTES)) {
      found.push(`dossier cap: screenshots/${name} is over ${n(DOSSIER_MAX_BYTES)} bytes`);
    }
    const head = Buffer.alloc(8);
    const fd = openSync(path, 'r');
    try {
      readSync(fd, head, 0, 8, 0);
    } finally {
      closeSync(fd);
    }
    if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
      found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG`);
    }
  }

  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length} reason${found.length === 1 ? '' : 's'}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
