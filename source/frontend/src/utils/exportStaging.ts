import { randomBytes } from 'node:crypto';
import fs, { type FileHandle } from 'node:fs/promises';
import path from 'node:path';

function describe(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export async function removeExportStaging(staging: string, failure: unknown, signal?: AbortSignal): Promise<void> {
  try {
    await fs.rm(staging, { recursive: true, force: true, maxRetries: 3, retryDelay: 50 });
  } catch (cleanup) {
    const cancelled = signal?.aborted || (failure instanceof Error && failure.name === 'AbortError');
    const status = cancelled ? 'cancelled before publication' : 'not published';
    const error = new Error(`Export ${status}: ${describe(failure)}. Could not remove staging at ${staging}: ${describe(cleanup)}`);
    if (cancelled) error.name = 'AbortError';
    throw error;
  }
}

async function writeAndClose(handle: FileHandle, bytes: Uint8Array): Promise<void> {
  try {
    await handle.writeFile(bytes);
    await handle.sync();
  } finally {
    await handle.close();
  }
}

export async function writeFresh(filePath: string, bytes: Uint8Array): Promise<void> {
  await writeAndClose(await fs.open(filePath, 'wx'), bytes);
}

export async function replaceCurrentPointer(filePath: string, bytes: Uint8Array): Promise<void> {
  const details = await fs.lstat(filePath).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (details && !details.isFile()) {
    throw new Error(`Current pointer must be a regular file or absent: ${filePath}`);
  }
  const temporary = path.join(
    path.dirname(filePath),
    `.${path.basename(filePath)}.${process.pid}.${randomBytes(6).toString('hex')}.tmp`,
  );
  // Only a successful exclusive open gives this attempt ownership of the file.
  const handle = await fs.open(temporary, 'wx');
  try {
    await writeAndClose(handle, bytes);
    await fs.rename(temporary, filePath);
  } catch (failure) {
    try {
      await fs.rm(temporary, { force: true });
    } catch (cleanup) {
      throw new Error(`${describe(failure)}. Could not remove temporary pointer at ${temporary}: ${describe(cleanup)}`);
    }
    throw failure;
  }
}
