import { storage } from 'wxt/utils/storage';

export interface Settings {
  enabled: boolean;
  speed: number;
}

export const settingsStorage = storage.defineItem<Settings>('local:settings', {
  defaultValue: {
    enabled: true,
    speed: 1.0,
  },
});
