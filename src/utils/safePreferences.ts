export interface PreferenceStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Access localStorage only inside a try block; browsers can deny even the getter. */
export function getPreferenceStorage(): PreferenceStorage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readStoredChoice<T extends string>(
  storage: PreferenceStorage | null,
  key: string,
  allowedValues: readonly T[],
  fallback: T,
): T {
  try {
    const value = storage?.getItem(key);
    return allowedValues.includes(value as T) ? value as T : fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredChoice(
  storage: PreferenceStorage | null,
  key: string,
  value: string,
): void {
  try {
    storage?.setItem(key, value);
  } catch {
    // Reading controls remain usable for this session when storage is blocked.
  }
}
