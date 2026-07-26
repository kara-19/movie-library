import { Link } from 'react-router-dom';
import { PEOPLE, STATUS, STATUS_LABELS } from '../utils/constants';
import { calculateAllAverages } from '../utils/calculations';
import styles from './MovieCard.module.css';

/**
 * Карточка фильма в сетке. Постер всегда 2:3 благодаря object-fit,
 * поэтому даже широкие или квадратные загруженные фото выглядят
 * аккуратно. Показывает средние оценки обеих людей отдельно.
 */
export default function MovieCard({ movie }) {
  const averages = calculateAllAverages(movie);
  const isWatched = movie.status === STATUS.WATCHED;

  return (
    <Link to={`/movie/${movie.id}`} className={styles.card}>
      <div className={styles.posterWrap}>
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={`Постер фильма «${movie.title}»`}
            className={styles.poster}
            loading="lazy"
          />
        ) : (
          <div className={styles.posterFallback} aria-hidden="true">
            🎬
          </div>
        )}
        <span className={`${styles.status} ${isWatched ? styles.statusWatched : styles.statusUnwatched}`}>
          {STATUS_LABELS[movie.status]}
        </span>
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{movie.title}</h3>

        <div className={styles.ratings}>
          {PEOPLE.map((person) => (
            <span key={person.id} className={styles.rating}>
              {person.emoji} {averages[person.id] === null ? '—' : averages[person.id].toFixed(1)}
            </span>
          ))}
        </div>

        {movie.tags?.length > 0 && (
          <div className={styles.tags}>
            {movie.tags.slice(0, 3).map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
            {movie.tags.length > 3 && (
              <span className={styles.tag}>+{movie.tags.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
