/**
 * Тонкая обёртка над LocalStorage с защитой от ошибок
 * (приватный режим браузера, переполнение хранилища и т.д.).
 * Все остальные модули работают ТОЛЬКО через эти функции —
 * это единственное место, которое нужно будет заменить,
 * если однажды появится облачная синхронизация.
 */

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Не удалось прочитать "${key}" из LocalStorage:`, error);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Не удалось сохранить "${key}" в LocalStorage:`, error);
    return false;
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.warn(`Не удалось удалить "${key}" из LocalStorage:`, error);
  }
}
