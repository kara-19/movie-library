import { FILTER_OPTIONS, SORT_OPTIONS } from '../utils/constants';
import styles from './FilterBar.module.css';

/** Фильтр по статусу просмотра + сортировка списка фильмов. */
export default function FilterBar({ filter, onFilterChange, sortBy, onSortChange }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.pills}>
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`${styles.pill} ${filter === option.value ? styles.pillActive : ''}`}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className={styles.select}
        aria-label="Сортировка фильмов"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
