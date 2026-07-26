import { useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';

/**
 * Универсальный хук: ведёт себя как useState, но автоматически
 * читает начальное значение из LocalStorage и сохраняет туда
 * каждое изменение. Используется для тем, и является основой
 * для useMovies.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => loadFromStorage(key, initialValue));

  useEffect(() => {
    saveToStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}
