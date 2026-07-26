import styles from './Preloader.module.css';

/**
 * Аккуратный прелоадер, показываемый на доли секунды при
 * первом монтировании приложения (пока читаются данные из
 * LocalStorage и применяется тема).
 */
export default function Preloader() {
  return (
    <div className={styles.wrap} role="status" aria-label="Загрузка библиотеки">
      <div className={styles.duo}>
        <span className={styles.donut}>🍩</span>
        <span className={styles.blueberry}>🍙</span>
      </div>
      <p className={styles.text}>Открываем полку с фильмами…</p>
    </div>
  );
}
