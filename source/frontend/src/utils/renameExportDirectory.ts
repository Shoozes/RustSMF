import fs from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const retryDelaysMs = [10, 20, 40, 80, 160, 320];

// Windows can briefly hold a file open after staging. Retry only the atomic
// directory rename, never the artifact writes or the current pointer update.
export async function renameExportDirectory(staging: string, directory: string, signal?: AbortSignal): Promise<void> {
  for (let attempt = 0; ; attempt++) {
    signal?.throwIfAborted();
    try {
      await fs.rename(staging, directory);
      return;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (process.platform !== 'win32' || (code !== 'EPERM' && code !== 'EBUSY') || attempt >= retryDelaysMs.length) {
        throw error;
      }

      await delay(retryDelaysMs[attempt], undefined, { signal });
      // Another exporter may have claimed this ID while we waited.
      try {
        await fs.lstat(directory);
      } catch (probe) {
        if ((probe as NodeJS.ErrnoException).code === 'ENOENT') continue;
      }
      throw error;
    }
  }
}
