/**
 * Resilient local persistence helper.
 * Uses browser localStorage when available (RN Web / web shims)
 * and safely falls back to an in-memory map on bare React Native without
 * requiring extra native linking.
 */

interface WebStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const memoryStore = new Map<string, string>();

const getWebStorage = (): WebStorageLike | null => {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      const candidate = (
        globalThis as unknown as { localStorage?: WebStorageLike }
      ).localStorage;
      if (candidate && typeof candidate.getItem === 'function') {
        return candidate;
      }
    }
    return null;
  } catch {
    return null;
  }
};

export const storage = {
  async getItem<T>(key: string, fallback: T): Promise<T> {
    try {
      const webStorage = getWebStorage();
      const raw = webStorage
        ? webStorage.getItem(key)
        : memoryStore.get(key) ?? null;
      if (!raw) {
        return fallback;
      }
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  },

  async setItem<T>(key: string, value: T): Promise<void> {
    try {
      const serialized = JSON.stringify(value);
      const webStorage = getWebStorage();
      if (webStorage) {
        webStorage.setItem(key, serialized);
      }
      memoryStore.set(key, serialized);
    } catch {
      // Ignore storage quota or serialization errors safely
    }
  },
};
