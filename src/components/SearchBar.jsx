import styles from './SearchBar.module.css';

/** Строка поиска фильмов по названию — фильтрация мгновенная. */
export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon} aria-hidden="true">🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Поиск по названию…"
        className={styles.input}
        aria-label="Поиск фильмов по названию"
      />
      {value && (
        <button
          type="button"
          className={styles.clear}
          onClick={() => onChange('')}
          aria-label="Очистить поиск"
        >
          ×
        </button>
      )}
    </div>
  );
}
