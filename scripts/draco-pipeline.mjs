/**
 * NEXUS static-room Draco optimization. Usage:
 *   npm run optimize:draco               # produce previews in .nexus-draco-previews
 *   npm run optimize:draco -- --apply     # backup originals and replace after validation
 *
 * glTF Transform is installed on demand by npx on a machine with npm access.
 * This file deliberately excludes hassen-avatar.glb: a skinned, animated model
 * needs separate skeleton, binding and animation QA after any optimization.
 * It also leaves pre-baked room collider maps unchanged; collision acceptance
 * tests + browser QA are required after geometry compression.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, copyFileSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const sourceDir = join(root, 'public', 'models');
const previewDir = join(root, '.nexus-draco-previews');
const backupDir = join(root, '.nexus-asset-backups');
const apply = process.argv.includes('--apply');
const rooms = ['sala-1.glb', 'nexus-analytics-platform-web.glb', 'nexus-analytics-holograms-web.glb', 'nexus-warm-web.glb'];
const MB = 1048576;

function glbJSON(path) {
  const bytes = readFileSync(path);
  if (bytes.toString('ascii', 0, 4) !== 'glTF') throw new Error(`Invalid GLB: ${path}`);
  const byteLength = bytes.readUInt32LE(8);
  if (byteLength !== bytes.length) throw new Error(`GLB length mismatch: ${path}`);
  const jsonLength = bytes.readUInt32LE(12);
  if (bytes.toString('ascii', 16, 20) !== 'JSON') throw new Error(`JSON chunk missing: ${path}`);
  return JSON.parse(bytes.toString('utf8', 20, 20 + jsonLength));
}
function dracoPrimitives(doc) {
  return (doc.meshes ?? []).flatMap(mesh => mesh.primitives ?? [])
    .filter(primitive => Boolean(primitive.extensions?.KHR_draco_mesh_compression)).length;
}
function runCLI(source, output) {
  const windows = process.platform === 'win32';
  const command = windows ? 'npx.cmd' : 'npx';
  const args = ['--yes', '@gltf-transform/cli', 'draco', source, output, '--method', 'edgebreaker'];
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit', shell: windows });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`glTF Transform exited ${result.status} for ${source}`);
}

mkdirSync(previewDir, { recursive: true });
console.log(`[NEXUS] Draco geometry compression — ${apply ? 'APPLY' : 'PREVIEW'} mode`);
console.log('Using glTF Transform. Decoder assets are prepared before dev/build.');
const conversions = [];
for (const filename of rooms) {
  const input = join(sourceDir, filename);
  const output = join(previewDir, filename);
  if (!existsSync(input)) throw new Error(`Missing room source: ${input}`);
  const before = glbJSON(input);
  runCLI(input, output);
  const after = glbJSON(output);
  const compressed = dracoPrimitives(after);
  const totalPrimitives = (after.meshes ?? []).reduce((n, mesh) => n + (mesh.primitives?.length ?? 0), 0);
  if (!compressed || compressed !== totalPrimitives) throw new Error(`Draco extension absent/incomplete for ${filename}`);
  if ((before.animations?.length ?? 0) !== (after.animations?.length ?? 0)) throw new Error(`Animation count changed for ${filename}`);
  const originalBytes = statSync(input).size;
  const compressedBytes = statSync(output).size;
  console.log(`  ${filename}: ${(originalBytes/MB).toFixed(2)} → ${(compressedBytes/MB).toFixed(2)} MiB, ${compressed}/${totalPrimitives} primitives Draco`);
  conversions.push({ filename, input, output });
}
if (apply) {
  mkdirSync(backupDir, { recursive: true });
  for (const item of conversions) {
    // Repeated runs never overwrite a pre-Draco original backup.
    const backup = join(backupDir, item.filename);
    if (!existsSync(backup)) copyFileSync(item.input, backup);
    copyFileSync(item.output, item.input);
  }
  console.log('Applied. Originals backed up locally in .nexus-asset-backups/ (git-ignored).');
  console.log('NEXT: npm run check && npm run dev; verify visuals, Walking/Running and colliders.');
} else {
  console.log('Preview only — no production GLBs were changed.');
  console.log('Compare visual quality before applying with: npm run optimize:draco -- --apply');
}
