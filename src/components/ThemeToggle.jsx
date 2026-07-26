import { useTheme } from '../hooks/useTheme';
import styles from './ThemeToggle.module.css';

/** Переключатель ☀ светлая / 🌙 тёмная тема. Состояние сохраняется. */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={styles.toggle}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      aria-pressed={isDark}
    >
      <span className={`${styles.thumb} ${isDark ? styles.thumbDark : ''}`}>
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}
