/**
 * @file scripts/dev.js
 * @description Root-level launcher that starts the LOADOUT Express backend and
 * Expo Metro bundler together in one command (`npm run dev`).
 */

const { spawn } = require('child_process');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const backendDir = path.join(rootDir, 'backend');

const backend = spawn('node', ['server.js'], {
  cwd: backendDir,
  stdio: 'inherit',
  shell: true,
});

const expo = spawn('npx', ['expo', 'start', '-c'], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true,
});

function shutdown() {
  backend.kill();
  expo.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
