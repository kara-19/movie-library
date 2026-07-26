import { Link } from 'react-router-dom';
import { useMovies } from '../context/MoviesContext';
import ThemeToggle from './ThemeToggle';
import styles from './Header.module.css';

/**
 * Шапка сайта: логотип, индикатор количества фильмов,
 * ссылка на резервное копирование/настройки и переключатель темы.
 */
export default function Header() {
  const { movies } = useMovies();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo} aria-label="На главную">
        <span className={styles.logoMark}>🍩🍙</span>
        <span className={styles.logoText}>
          Мяуценки ᨐᵉᵒʷ | ฅ/ᐠ. ̫ .ᐟ\ฅ
          <span className={styles.logoSub}>лучшие оценки в мире</span>
        </span>
      </Link>

      <div className={styles.actions}>
        {movies.length > 0 && (
          <span className={styles.count} title="Фильмов в библиотеке">
            {movies.length}
          </span>
        )}
        <Link to="/settings" className={styles.iconLink} aria-label="Настройки и резервное копирование">
          ⚙️
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
