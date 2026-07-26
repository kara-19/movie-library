import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';

/**
 * Управляет темой сайта (☀ светлая / 🌙 тёмная).
 * Значение сохраняется в LocalStorage и применяется как
 * атрибут data-theme на <html>, чтобы CSS-переменные
 * во всём приложении переключились одним махом.
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return { theme, toggleTheme };
}
