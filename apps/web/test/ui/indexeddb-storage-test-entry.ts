import { IndexedDbLyricsStorage } from '@web-platform/IndexedDbLyricsStorage';

declare global {
  interface Window {
    createIndexedDbLyricsStorageForTests: () => IndexedDbLyricsStorage;
  }
}

window.createIndexedDbLyricsStorageForTests = () =>
  new IndexedDbLyricsStorage();
