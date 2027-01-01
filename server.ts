import fs from 'node:fs';
import path from 'node:path';

// Entry point for EDUNLS AI server
// - In development ('npm run dev' via tsx): Loads server.core.ts directly for hot-reloading.
// - In production deployment (Cloud Run via 'node server.ts'): Loads pre-bundled server.bundle.js with native Node ESM.

const isTsx = process.execArgv.some((arg) => arg.includes('tsx')) || process.env.npm_lifecycle_event === 'dev';
const bundlePath = path.resolve('server.bundle.js');

if (!isTsx) {
  if (!fs.existsSync(bundlePath)) {
    console.log('[EDUNLS AI] server.bundle.js not found, generating bundle on-the-fly with esbuild...');
    const { execSync } = await import('node:child_process');
    execSync('npx esbuild server.core.ts --bundle --platform=node --format=esm --packages=external --outfile=server.bundle.js', { stdio: 'inherit' });
  }
  await import('./server.bundle.js');
} else {
  await import('./server.core.ts');
}
