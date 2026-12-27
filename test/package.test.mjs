// Packs the package, installs the tarball into an empty project and imports it
// with plain Node, so that the test sees exactly what a consumer would get.
// Run with UPDATE_SNAPSHOT=1 to accept intentional changes to the token values.
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const snapshotPath = fileURLToPath(new URL('./package.snapshot.json', import.meta.url));
const { name } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const workDir = mkdtempSync(join(tmpdir(), 'tokens-package-'));

after(() => rmSync(workDir, { recursive: true, force: true }));

const run = (command, cwd) => execSync(command, { cwd, encoding: 'utf8', stdio: 'pipe' });

test('the packed package imports and matches the snapshot', () => {
  run(`npm pack --pack-destination "${workDir}"`, root);
  const tarball = readdirSync(workDir).find((file) => file.endsWith('.tgz'));

  writeFileSync(join(workDir, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
  run(`npm install --no-audit --no-fund "./${tarball}"`, workDir);
  writeFileSync(
    join(workDir, 'consumer.js'),
    `import * as tokens from '${name}';\nprocess.stdout.write(JSON.stringify(tokens));\n`
  );
  const tokens = JSON.parse(run('node consumer.js', workDir));

  if (process.env.UPDATE_SNAPSHOT) {
    writeFileSync(snapshotPath, `${JSON.stringify(tokens, null, 2)}\n`);
  }

  assert.deepEqual(tokens, JSON.parse(readFileSync(snapshotPath, 'utf8')));
});
