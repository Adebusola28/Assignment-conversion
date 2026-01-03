export function loadFromStorage(key: string, fallback = ""): string {
  try {
    const v = localStorage.getItem(key);
    return v != null && v.trim() !== "" ? v : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage(key: string, value: string): void {
  try {
    const trimmed = value.trim();
    if (trimmed) {
      localStorage.setItem(key, trimmed);
    } else {
      localStorage.removeItem(key);
    }
  } catch {
  }
}
