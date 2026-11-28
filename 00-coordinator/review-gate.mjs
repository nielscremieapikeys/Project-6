// Read-only preflight. Never merges, approves, publishes or writes model files.
const owners = ['shared','01-front','02-side-and-doors','03-roof-and-glass','04-rear-and-spoiler','05-wheels','06-interior','07-materials','08-animations','09-assembly'];
const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const safe = path => typeof path === 'string' && !path.includes('\\') && !path.split('/').some(p => !p || p === '.' || p === '..');
export function reviewScope({baseRef, headRef, reviewedHead, currentHead, reviewedBase, currentBase, files, expectedFileCount}) {
  const reasons = [];
  const owner = typeof headRef === 'string' && headRef.startsWith('parts/') ? headRef.slice(6) : '';
  if (baseRef !== 'main' || !owners.includes(owner)) reasons.push('invalid-branch');
  if (!sha(reviewedHead) || reviewedHead !== currentHead) reasons.push('head-changed-or-invalid');
  if (!sha(reviewedBase) || reviewedBase !== currentBase) reasons.push('base-changed-or-invalid');
  if (!Array.isArray(files) || !Number.isInteger(expectedFileCount) || expectedFileCount < 1 || files.length !== expectedFileCount) reasons.push('incomplete-file-list');
  const seen = new Set();
  for (const file of Array.isArray(files) ? files : []) {
    const p = file?.filename;
    const old = file?.previous_filename;
    const inScope = path => safe(path) && path.startsWith(owner + '/');
    if (!inScope(p) || (old !== undefined && old !== null && !inScope(old)) || (file?.status === 'renamed' && !old)) reasons.push('out-of-scope:' + String(p));
    if (seen.has(p)) reasons.push('duplicate-path:' + String(p));
    seen.add(p);
  }
  return {owner, status: reasons.length ? 'blocked' : 'manual-review-required', reasons, mergeAuthorized: false};
}
export function reviewApprovalRegistry(registry) {
  const reasons = [];
  const active = [], candidates = [];
  if (registry?.total !== 150 || !Array.isArray(registry?.approved)) reasons.push('invalid-register');
  const seen = new Set();
  for (const a of Array.isArray(registry?.approved) ? registry.approved : []) {
    const id = a?.id;
    const revision = a?.activeRevision ?? a?.revision;
    const entry = a?.activeEntry ?? a?.entry ?? `${id}.js`;
    if (!/^\d{3}$/.test(id) || Number(id) < 1 || Number(id) > 150 || seen.has(id) || !Number.isInteger(revision) || revision < 1 || !safe(entry) || entry.includes('/')) reasons.push('invalid-active:' + String(id));
    seen.add(id);
    active.push({id, revision, entry});
  }
  for (const c of [registry?.current, registry?.current?.relatedRevision].filter(Boolean)) {
    const entry = c.entry ?? `${c.id}.js`;
    if (c.status !== 'awaiting-review' || !/^\d{3}$/.test(c.id) || Number(c.id) < 1 || Number(c.id) > 150 || !safe(entry) || entry.includes('/')) reasons.push('invalid-candidate:' + String(c.id));
    if (active.some(a => a.id === c.id && a.entry === entry)) reasons.push('candidate-active:' + c.id);
    candidates.push({id:c.id, entry, status:c.status});
  }
  return {status:reasons.length ? 'blocked' : 'manual-review-required', reasons, active, candidates, mergeAuthorized:false};
}
