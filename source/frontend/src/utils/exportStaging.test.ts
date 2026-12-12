import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { replaceCurrentPointer } from './exportStaging';

test('a pointer filename collision leaves the existing temporary file untouched', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'pointer-owner-'));
  const pointer = path.join(root, 'current.json');
  const open = fs.open;
  let other = '';
  try {
    await fs.writeFile(pointer, 'prior');
    t.mock.method(fs, 'open', async (file: string, flags: string) => {
      other = file;
      await fs.writeFile(file, 'other writer', { flag: 'wx' });
      return open(file, flags);
    });
    await assert.rejects(replaceCurrentPointer(pointer, new Uint8Array([1])), { code: 'EEXIST' });
    assert.equal(await fs.readFile(other, 'utf8'), 'other writer');
    assert.equal(await fs.readFile(pointer, 'utf8'), 'prior');
  } finally {
    t.mock.restoreAll();
    await fs.rm(root, { recursive: true, force: true });
  }
});

test('pointer replacement cleans its own file or reports both errors and the remaining path', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'pointer-failure-'));
  const pointer = path.join(root, 'current.json');
  const replace = () => replaceCurrentPointer(pointer, new Uint8Array([2]));
  try {
    await fs.writeFile(pointer, 'prior');
    t.mock.method(fs, 'rename', async () => { throw new Error('rename refused'); });
    await assert.rejects(replace(), /rename refused/);
    assert.deepEqual(await fs.readdir(root), ['current.json']);
    t.mock.method(fs, 'rm', async () => { throw new Error('busy file'); });
    await assert.rejects(replace(), /rename refused.*Could not remove temporary pointer at .*\.tmp.*busy file/);
    assert.equal(await fs.readFile(pointer, 'utf8'), 'prior');
    assert.equal((await fs.readdir(root)).filter(name => name.endsWith('.tmp')).length, 1);
  } finally {
    t.mock.restoreAll();
    await fs.rm(root, { recursive: true, force: true });
  }
});
