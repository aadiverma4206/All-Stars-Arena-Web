/**
 * Centralized, safe browser storage utilities (localStorage & sessionStorage)
 * with in-memory fallback. Handles SSR, private browsing / SecurityError,
 * QuotaExceededError, and malformed JSON gracefully.
 */

export const STORAGE_KEYS = {
  THEME_PREFERENCE: 'all_stars_arena_theme_preference',
};

export const SESSION_KEYS = {
  SUPPORT_UI_STATE: 'all_stars_arena_support_ui',
  SUPPORT_CHAT_MESSAGES: 'all_stars_arena_support_messages',
};

const createSafeStorage = (storageType) => {
  const memoryFallback = new Map();

  const getNativeStorage = () => {
    if (typeof window === 'undefined') return null;
    try {
      const target = window[storageType];
      if (!target) return null;
      const testKey = `__asa_${storageType}_test__`;
      target.setItem(testKey, '1');
      target.removeItem(testKey);
      return target;
    } catch {
      return null;
    }
  };

  const getItem = (key) => {
    if (!key) return null;
    const storage = getNativeStorage();
    if (storage) {
      try {
        return storage.getItem(key);
      } catch {
        return memoryFallback.get(key) ?? null;
      }
    }
    return memoryFallback.get(key) ?? null;
  };

  const setItem = (key, value) => {
    if (!key) return false;
    const stringValue = String(value);
    memoryFallback.set(key, stringValue);

    const storage = getNativeStorage();
    if (storage) {
      try {
        storage.setItem(key, stringValue);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  };

  const removeItem = (key) => {
    if (!key) return;
    memoryFallback.delete(key);

    const storage = getNativeStorage();
    if (storage) {
      try {
        storage.removeItem(key);
      } catch {
        // Ignore storage access errors
      }
    }
  };

  const getJSON = (key, fallback = null) => {
    const raw = getItem(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  };

  const setJSON = (key, value) => {
    try {
      return setItem(key, JSON.stringify(value));
    } catch {
      return false;
    }
  };

  const zustandAdapter = {
    getItem: (name) => getItem(name),
    setItem: (name, value) => {
      setItem(name, value);
    },
    removeItem: (name) => {
      removeItem(name);
    },
  };

  return {
    getItem,
    setItem,
    removeItem,
    getJSON,
    setJSON,
    zustandAdapter,
  };
};

export const localStore = createSafeStorage('localStorage');
export const sessionStore = createSafeStorage('sessionStorage');

export const safeGetItem = localStore.getItem;
export const safeSetItem = localStore.setItem;
export const safeRemoveItem = localStore.removeItem;
export const safeGetJSON = localStore.getJSON;
export const safeSetJSON = localStore.setJSON;

export const zustandSafeStorage = localStore.zustandAdapter;
export const zustandSafeSessionStorage = sessionStore.zustandAdapter;
