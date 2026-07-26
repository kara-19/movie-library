/**
 * Генерирует достаточно уникальный id без внешних библиотек.
 * Используется для фильмов и других сущностей.
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
