import { createRequire } from 'node:module';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { pwaOptions } from '../pwa.config';

const require = createRequire(import.meta.url);
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8')) as {
  packages: Record<string, { dependencies?: Record<string, string> }>;
};
const filelistConsumers = Object.entries(lock.packages)
  .filter(([, pkg]) => pkg.dependencies?.filelist)
  .map(([path]) => createRequire(resolve(path, 'package.json'))('filelist'));
const fixtures: string[] = [];

function fixture() {
  const directory = mkdtempSync(join(tmpdir(), 'super-perps-dependencies-'));
  fixtures.push(directory);
  for (const file of [
    'assets/app.js',
    'assets/app.css',
    'assets/app.js.map',
    'brand/mark.svg',
    'markets/BTC.svg',
    'icons/app.png',
    'offline.html',
    'account.json',
  ]) {
    mkdirSync(dirname(join(directory, file)), { recursive: true });
    writeFileSync(join(directory, file), file);
  }
  return directory;
}

afterEach(() => {
  for (const directory of fixtures.splice(0)) rmSync(directory, { recursive: true, force: true });
});

// These exercise the consuming packages, not just a top-level overridden copy.
// Keep them while the temporary overrides in package.json are necessary.
describe('dependency override compatibility', () => {
  it('keeps the real Workbox manifest limited to configured public static files', async () => {
    const workbox = require('workbox-build');
    const result = await workbox.getManifest({
      globDirectory: fixture(),
      ...pwaOptions.injectManifest,
    });
    expect(result.warnings).toEqual([]);
    expect(result.manifestEntries.map((entry: { url: string }) => entry.url).sort()).toEqual([
      'assets/app.css',
      'assets/app.js',
      'brand/mark.svg',
      'icons/app.png',
      'markets/BTC.svg',
      'offline.html',
    ]);
  });

  it('preserves filelist inclusion and exclusion through its minimatch dependency', () => {
    const directory = fixture();
    expect(filelistConsumers.length).toBeGreaterThan(0);
    for (const { FileList } of filelistConsumers) {
      const files = new FileList();
      files.include(join(directory, '**/*.{js,css,svg}'));
      files.exclude(join(directory, 'brand/**'));
      expect(files.toArray().sort()).toEqual(
        ['assets/app.css', 'assets/app.js', 'markets/BTC.svg'].map((file) => join(directory, file)),
      );
    }
  });
});
