/** Copy the exact Three.js Draco decoder bundled with our installed Three. */
import { existsSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const source = join(root, 'node_modules', 'three', 'examples', 'jsm', 'libs', 'draco', 'gltf');
const destination = join(root, 'public', 'draco');
if (!existsSync(source)) {
  console.error(`Three.js Draco decoder files not found at ${source}. Run npm install first.`);
  process.exitCode = 1;
} else {
  mkdirSync(destination, { recursive: true });
  for (const name of readdirSync(source)) {
    if (name.endsWith('.wasm') || name.endsWith('.js')) copyFileSync(join(source, name), join(destination, name));
  }
  console.log('[NEXUS] Installed self-hosted Draco decoder assets in public/draco/');
}
