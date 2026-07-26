import { PEOPLE } from '../utils/constants';
import { calculateLibraryStats } from '../utils/calculations';
import styles from './StatsPanel.module.css';

/**
 * Панель статистики библиотеки: сколько фильмов просмотрено,
 * а сколько ещё в планах, плюс график распределения средних
 * оценок 🍩 и 🍙 по десятибалльным корзинам.
 */
export default function StatsPanel({ movies }) {
  const stats = calculateLibraryStats(movies);
  const maxCount = Math.max(
    1,
    ...PEOPLE.flatMap((person) => stats.distribution[person.id])
  );

  return (
    <div className={styles.wrap}>
      <div className={styles.counters}>
        <div className={styles.counter}>
          <span className={styles.counterValue}>{stats.total}</span>
          <span className={styles.counterLabel}>всего в библиотеке</span>
        </div>
        <div className={styles.counter}>
          <span className={styles.counterValue}>{stats.watched}</span>
          <span className={styles.counterLabel}>просмотрено</span>
        </div>
        <div className={styles.counter}>
          <span className={styles.counterValue}>{stats.unwatched}</span>
          <span className={styles.counterLabel}>ещё в планах</span>
        </div>
      </div>

      {stats.total > 0 && (
        <div className={styles.chart}>
          <p className={styles.chartTitle}>Распределение средних оценок</p>
          <div className={styles.bars}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((bucket) => (
              <div key={bucket} className={styles.bucket}>
                <div className={styles.barGroup}>
                  {PEOPLE.map((person) => {
                    const count = stats.distribution[person.id][bucket - 1];
                    const height = (count / maxCount) * 100;
                    return (
                      <div
                        key={person.id}
                        className={styles.bar}
                        style={{
                          height: `${Math.max(height, count > 0 ? 6 : 2)}%`,
                          background: `var(${person.accentVar})`,
                        }}
                        title={`${person.emoji} ${bucket}: ${count} фильм(ов)`}
                      />
                    );
                  })}
                </div>
                <span className={styles.bucketLabel}>{bucket}</span>
              </div>
            ))}
          </div>
          <div className={styles.legend}>
            {PEOPLE.map((person) => (
              <span key={person.id} className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ background: `var(${person.accentVar})` }}
                />
                {person.emoji}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
