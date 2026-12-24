
import { expect, test } from './fixtures';

declare global {
  interface Window {
    createIndexedDbLyricsStorageForTests: () => {
      list: () => Promise<
        { id: string; lastModified: number }[]
      >;
      read: (id: string) => Promise<ArrayBuffer>;
      write: (
        id: string,
        data: ArrayBuffer,
        lastModified?: number,
      ) => Promise<void>;
      delete: (id: string) => Promise<void>;
    };
  }
}

test.describe('IndexedDB lyrics storage', () => {
  test('writes, lists, reads and deletes lyrics records', async ({
    page,
  }) => {
    const id = 'playwright-indexeddb-storage-test.lyrics';

    await page.addScriptTag({
      url: '/indexedDbStorageTest.renderer.js',
    });

    const written = await page.evaluate(async (recordId) => {
      const storage = window.createIndexedDbLyricsStorageForTests();
      const data = new Uint8Array([0, 1, 2, 127, 255]);

      await storage.delete(recordId);
      await storage.write(
        recordId,
        data.buffer as ArrayBuffer,
        123456789,
      );

      const entries = await storage.list();
      const readData = await storage.read(recordId);

      return {
        entry: entries.find(({ id }) => id === recordId),
        bytes: Array.from(new Uint8Array(readData)),
      };
    }, id);

    expect(written.entry).toEqual({
      id,
      lastModified: 123456789,
    });

    expect(written.bytes).toEqual([0, 1, 2, 127, 255]);

    await page.reload();

    await page.addScriptTag({
      url: '/indexedDbStorageTest.renderer.js',
    });

    const persisted = await page.evaluate(async (recordId) => {
      const storage = window.createIndexedDbLyricsStorageForTests();
      const data = await storage.read(recordId);

      await storage.delete(recordId);

      const remaining = await storage.list();

      return {
        bytes: Array.from(new Uint8Array(data)),
        stillListed: remaining.some(({ id }) => id === recordId),
      };
    }, id);

    expect(persisted.bytes).toEqual([0, 1, 2, 127, 255]);
    expect(persisted.stillListed).toBe(false);
  });
});
