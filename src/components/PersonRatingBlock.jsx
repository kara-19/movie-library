import { RATING_CRITERIA } from '../utils/constants';
import { calculateAverage } from '../utils/calculations';
import RatingSlider from './RatingSlider';
import styles from './PersonRatingBlock.module.css';

/**
 * Полный блок оценок одного человека: эмодзи-заголовок, средняя
 * оценка, слайдеры по всем критериям и поле комментария.
 * Ничего не знает про то, "первый" это человек или "второй" —
 * получает person из PEOPLE (constants.js) и работает с любым.
 */
export default function PersonRatingBlock({ person, personRatings, onRatingChange, onCommentChange }) {
  const average = calculateAverage(personRatings);
  const accent = `var(${person.accentVar})`;

  return (
    <section className={styles.block} style={{ '--accent': accent }}>
      <header className={styles.header}>
        <span className={styles.emoji}>{person.emoji}</span>
        <span className={styles.average}>
          {average === null ? '— пока нет оценок' : average.toFixed(1)}
        </span>
      </header>

      <div className={styles.sliders}>
        {RATING_CRITERIA.map((criterion) => (
          <RatingSlider
            key={criterion.key}
            label={criterion.label}
            value={personRatings.values[criterion.key]}
            accent={accent}
            onChange={(value) => onRatingChange(criterion.key, value)}
          />
        ))}
      </div>

      <label className={styles.commentLabel} htmlFor={`comment-${person.id}`}>
        Комментарий {person.emoji}
      </label>
      <textarea
        id={`comment-${person.id}`}
        className={styles.comment}
        placeholder="Что запомнилось, что понравилось или нет…"
        value={personRatings.comment}
        onChange={(e) => onCommentChange(e.target.value)}
        rows={3}
      />
    </section>
  );
}
