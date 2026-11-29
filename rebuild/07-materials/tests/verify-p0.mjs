import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = path => readFileSync(join(root, path));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const gitBlobSha1 = bytes => createHash('sha1')
  .update(Buffer.concat([Buffer.from('blob ' + bytes.length + '\0'), bytes]))
  .digest('hex');

function parseManifest(buffer, escapedSeparators = false) {
  const text = buffer.toString('utf8');
  const lines = escapedSeparators && text.includes('\\n') && !text.includes('\n')
    ? text.split('\\n')
    : text.split(/\r?\n/);
  return lines.map(line => line.trim()).filter(Boolean).map(line => {
    const fields = line.split(/\s+/);
    return { hash: fields[0], path: fields.slice(1).join(' ') };
  });
}

const atlas = JSON.parse(read('shared/references/ATLAS.json'));
const originalManifest = parseManifest(read('shared/references/original/SHA256SUMS'));
assert.equal(atlas.images.length, 6);

for (const photo of atlas.images) {
  const bytes = read('shared/references/original/' + photo.file);
  const expected = originalManifest.find(entry => entry.path === photo.file);
  assert.ok(expected, 'missing original checksum: ' + photo.file);
  assert.equal(sha256(bytes), expected.hash, 'original SHA-256: ' + photo.file);
  assert.equal(gitBlobSha1(bytes), photo.sourceBlob, 'original Git blob SHA-1: ' + photo.file);
}

const atlasRoot = 'shared/references/component-visibility-v3/';
const index = JSON.parse(read(atlasRoot + 'component_visibility_index.json'));
const measurements = JSON.parse(read(atlasRoot + 'measurements.json'));
const manifest = parseManifest(read(atlasRoot + 'SHA256SUMS.txt'), true);
const manifestMap = new Map(manifest.map(entry => [entry.path, entry.hash]));
const features = measurements.frames.flatMap(frame => frame.features);

assert.equal(measurements.frames.length, 16);
assert.equal(index.frames.length, 16);
assert.equal(Object.keys(index.feature_index).length, 45);
assert.equal(Object.values(index.feature_index).reduce((sum, rows) => sum + rows.length, 0), 247);
assert.equal(features.length, 263);
assert.equal(features.reduce((sum, feature) => sum + feature.segments.length, 0), 1220);
assert.equal(features.reduce((sum, feature) => sum + feature.corners.length, 0), 1001);
assert.equal(Object.keys(measurements.cross_view_index).length, 46);

for (let i = 0; i < 16; i++) {
  const relative = 'source/frame_' + String(i + 1).padStart(2, '0') + '.png';
  const bytes = read(atlasRoot + relative);
  assert.equal(sha256(bytes), measurements.frames[i].source_sha256, 'V3 source frame: ' + relative);
  assert.equal(manifestMap.get(relative), measurements.frames[i].source_sha256, 'V3 manifest frame: ' + relative);
}

for (const entries of Object.values(index.feature_index)) {
  for (const entry of entries) {
    assert.ok(existsSync(join(root, atlasRoot, entry.file)), 'missing crop: ' + entry.file);
    assert.ok(manifestMap.has(entry.file), 'crop not in checksum manifest: ' + entry.file);
  }
}

assert.equal(manifest.length, 319);
assert.equal(manifest.filter(entry => entry.path === 'README.md').length, 1);
let verifiedFiles = 0;
for (const entry of manifest) {
  if (entry.path === 'README.md') continue; // archived package README; canonical coordinator README is preserved
  const bytes = read(atlasRoot + entry.path);
  assert.equal(sha256(bytes), entry.hash, 'V3 asset checksum: ' + entry.path);
  verifiedFiles++;
}
assert.equal(verifiedFiles, 318);

const csvRows = path => read(path).toString('utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/).length - 1;
assert.equal(csvRows(atlasRoot + 'features.csv'), 263);
assert.equal(csvRows(atlasRoot + 'segments.csv'), 1220);
assert.equal(csvRows(atlasRoot + 'corners.csv'), 1001);
assert.equal(csvRows(atlasRoot + 'component_visibility_index.csv'), 247);

console.log(JSON.stringify({
  originalPhotos: 6,
  originalPhotoHashes: 6,
  v3Frames: 16,
  featureIds: 45,
  crops: 247,
  featureInstances: 263,
  segments: 1220,
  corners: 1001,
  crossViewKeys: 46,
  v3ManifestVerifiedFiles: verifiedFiles,
  archivedReadmeSkipped: 1
}, null, 2));
