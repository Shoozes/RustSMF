import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const autosave = 'rustsmf-autosave.rsproj';
const generations = new Set([autosave, autosave + '.bak1', autosave + '.bak2']);

// Mirrors Get-RecoveryState in installed-test-session.ps1. An absent folder
// still produces a snapshot, so two missing snapshots cannot prove equality.
function assertRecoverySnapshot(state) {
  assert.ok(typeof state?.exists === 'boolean' && Array.isArray(state.files), 'Recovery snapshot required');
  assert.ok(state.exists || state.files.length === 0, 'Recovery snapshot lists files in an absent folder');
  const seen = new Set();
  for (const file of state.files) {
    assert.ok(generations.has(file?.name) && !seen.has(file.name), 'Unexpected or duplicate recovery file');
    seen.add(file.name);
    assert.ok(Number.isSafeInteger(file.bytes) && file.bytes >= 0, 'Recovery file length required');
    assert.match(file.ticks, /^\d+$/, 'Recovery file modification ticks required');
    assert.match(file.sha256, /^[a-f0-9]{64}$/, 'Recovery file SHA-256 required');
  }
}

export function assertInstalledIsolation(r) {
  assert.equal(r.cleanup.activeJobProcesses, 0);
  for (const key of ['jobTerminated', 'jobHandleClosed', 'workerHandleClosed', 'desktopClosed', 'inputHandleClosed']) {
    assert.equal(r.cleanup[key], true, key);
  }
  assert.equal(r.inputDesktopChanged, false);
  assert.equal(r.inputDesktopOwnedPickers, 0);
  const recovery = r.protectedRecovery;
  assert.equal(recovery?.kind, 'canonical-known-folder', 'Canonical native recovery guard required');
  assert.equal(recovery.unchanged, true, 'Default native recovery must remain unchanged');
  assert.equal(recovery.error, null, 'Protected recovery error');
  assertRecoverySnapshot(recovery.before);
  assert.deepEqual(recovery.after, recovery.before, 'Protected recovery metadata');
  assert.equal(r.nativeProfile?.schema, 'rustsmf.profile-session.v1', 'Native profile attestation required');
  assert.ok(Number.isSafeInteger(r.probe.pid) && r.probe.pid > 0, 'Tested process ID required');
  assert.equal(r.nativeProfile.pid, r.probe.pid, 'Profile belongs to the tested app');
  assert.ok(Number.isSafeInteger(r.inputDesktopSamples) && r.inputDesktopSamples > 0, 'Input desktop samples required');
  assertRecoverySnapshot(r.privateRecovery);
  assert.ok(r.privateRecovery.files.some(file => file.name === autosave), 'Actual private autosave required');
}

export function verifyInstalledProfile(r, root) {
  const profile = path.join(root, 'profile');
  const recovery = path.join(profile, 'native', 'rustsmf-recovery');
  for (const [actual, expected] of [
    [r.profile, profile],
    [r.nativeProfile.root, profile],
    [r.nativeProfile.nativeRecovery, recovery],
    [r.nativeProfile.webview, path.join(profile, 'webview')],
  ]) {
    assert.equal(path.resolve(actual).toLowerCase(), expected.toLowerCase(), 'Native profile ownership');
  }
  for (const file of r.privateRecovery.files) {
    const bytes = fs.readFileSync(path.join(recovery, file.name));
    assert.equal(bytes.length, file.bytes, 'Retained private recovery length');
    assert.equal(createHash('sha256').update(bytes).digest('hex'), file.sha256, 'Retained private recovery bytes');
  }
}
