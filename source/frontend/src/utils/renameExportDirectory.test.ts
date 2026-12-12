import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import test from 'node:test';
import { renameExportDirectory } from './renameExportDirectory';

function failure(code: string) {
  return Object.assign(new Error(code), { code });
}

test('only Windows retries transient locks on the same staged directory', async t => {
  const locks = ['EPERM', 'EBUSY'];
  const rename = t.mock.method(fs, 'rename', async () => {
    const code = locks.shift();
    if (code) throw failure(code);
  });
  t.mock.method(fs, 'lstat', async () => { throw failure('ENOENT'); });
  const result = renameExportDirectory('staged', 'final');
  if (process.platform === 'win32') {
    await result;
    assert.equal(rename.mock.callCount(), 3);
  } else {
    await assert.rejects(result, { code: 'EPERM' });
    assert.equal(rename.mock.callCount(), 1);
  }
  for (const call of rename.mock.calls) assert.deepEqual(call.arguments, ['staged', 'final']);
});

test('a competing export or an inaccessible destination stops directory retries', async t => {
  const lock = failure('EPERM');
  const rename = t.mock.method(fs, 'rename', async () => { throw lock; });
  const probe = t.mock.method(fs, 'lstat', async () => ({}));
  await assert.rejects(renameExportDirectory('staged', 'final'), lock);
  probe.mock.mockImplementation(async () => { throw failure('EACCES'); });
  await assert.rejects(renameExportDirectory('staged', 'final'), lock);
  assert.equal(rename.mock.callCount(), 2);
  assert.equal(probe.mock.callCount(), process.platform === 'win32' ? 2 : 0);
});

test('permanent rename errors fail immediately and a persistent Windows lock has a finite retry limit', async t => {
  const rename = t.mock.method(fs, 'rename', async () => { throw failure('EPERM'); });
  rename.mock.mockImplementationOnce(async () => { throw failure('EXDEV'); });
  t.mock.method(fs, 'lstat', async () => { throw failure('ENOENT'); });
  await assert.rejects(renameExportDirectory('staged', 'final'), { code: 'EXDEV' });
  assert.equal(rename.mock.callCount(), 1);
  await assert.rejects(renameExportDirectory('staged', 'final'), { code: 'EPERM' });
  assert.equal(rename.mock.callCount(), process.platform === 'win32' ? 8 : 2);
});

test('cancellation stops publication before the next rename', async t => {
  const controller = new AbortController();
  const rename = t.mock.method(fs, 'rename', async () => {
    process.nextTick(() => controller.abort());
    throw failure('EBUSY');
  });
  t.mock.method(fs, 'lstat', async () => { throw failure('ENOENT'); });
  await assert.rejects(renameExportDirectory('staged', 'final', controller.signal),
    process.platform === 'win32' ? { name: 'AbortError' } : { code: 'EBUSY' });
  assert.equal(rename.mock.callCount(), 1);
});
