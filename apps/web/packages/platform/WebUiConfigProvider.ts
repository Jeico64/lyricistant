
import { provideUiConfig as provideBaseUiConfig } from '@lyricistant/core-dom-platform/platform/UiConfigProvider';
import { UiConfigProvider } from '@lyricistant/common-platform/ui/UiConfigProviders';

let persistentStorageGranted = false;

export const setPersistentStorageGranted = (granted: boolean): void => {
  persistentStorageGranted = granted;
};

export const provideWebUiConfig: UiConfigProvider = () => ({
  ...provideBaseUiConfig(),
  showNotebook: persistentStorageGranted,
  showImport: false,
});
