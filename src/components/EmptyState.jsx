import styles from './EmptyState.module.css';

/**
 * Экран пустой библиотеки — приглашение добавить первый фильм,
 * а не просто скучное "ничего не найдено".
 */
export default function EmptyState({ onAddClick, isFiltered = false }) {
  if (isFiltered) {
    return (
      <div className={styles.wrap}>
        <div className={styles.illustration}>🔎</div>
        <h2 className={styles.title}>Ничего не нашлось</h2>
        <p className={styles.text}>Попробуйте изменить запрос поиска или сбросить фильтры.</p>
      </div>
    );
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.illustration}>
        <span className={styles.shelf}>🎞️</span>
        <span className={styles.duo}>🍩🍙</span>
      </div>
      <h2 className={styles.title}>Полка пока пустая</h2>
      <p className={styles.text}>
        Добавьте первый фильм, который вы посмотрели (или ещё планируете) —
        и начните собирать свою личную библиотеку.
      </p>
      <button type="button" className={styles.cta} onClick={onAddClick}>
        + Добавить первый фильм
      </button>
    </div>
  );
}
