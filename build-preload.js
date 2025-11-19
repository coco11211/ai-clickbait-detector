const { build } = require('esbuild');
const path = require('path');

build({
  entryPoints: ['src/electron/preload.ts'],
  bundle: true,
  platform: 'node',
  target: 'node18',
  outfile: 'dist/electron/preload.js',
  external: ['electron'],
  format: 'cjs',
}).catch(() => process.exit(1));
