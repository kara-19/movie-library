import { RATING_MIN, RATING_MAX, RATING_DEFAULT } from '../utils/constants';
import styles from './RatingSlider.module.css';

/**
 * Современный плавный слайдер оценки от 1 до 10.
 * Значение отображается сразу под ползунком, например "8 / 10".
 * Пока критерий ещё не оценён (value === null), ползунок стоит
 * в нейтральном положении, но подписан как "не оценено".
 */
export default function RatingSlider({ label, value, onChange, accent }) {
  const displayValue = value ?? RATING_DEFAULT;
  const percent = ((displayValue - RATING_MIN) / (RATING_MAX - RATING_MIN)) * 100;

  return (
    <div className={styles.wrap}>
      <div className={styles.top}>
        <span className={styles.label}>{label}</span>
        <span className={`${styles.value} ${value === null ? styles.unrated : ''}`}>
          {value === null ? 'не оценено' : `${value} / ${RATING_MAX}`}
        </span>
      </div>
      <input
        type="range"
        min={RATING_MIN}
        max={RATING_MAX}
        step={1}
        value={displayValue}
        onChange={(e) => onChange(Number(e.target.value))}
        className={styles.slider}
        style={{
          '--accent': accent,
          '--percent': `${percent}%`,
        }}
        aria-label={label}
      />
    </div>
  );
}
