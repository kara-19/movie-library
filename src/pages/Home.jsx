import { useMemo, useState } from 'react';
import { useMovies } from '../hooks/useMovies';
import { useToast } from '../context/ToastContext';
import MovieCard from '../components/MovieCard';
import MovieForm from '../components/MovieForm';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import EmptyState from '../components/EmptyState';
import StatsPanel from '../components/StatsPanel';
import { calculateAverage } from '../utils/calculations';
import styles from './Home.module.css';

/**
 * Главная страница: заголовок + большая кнопка добавления,
 * статистика, поиск/фильтры/сортировка и сетка карточек.
 */
export default function Home() {
  const { movies, addMovie } = useMovies();
  const { showToast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('addedDate');

  const visibleMovies = useMemo(() => {
    let result = movies;

    if (filter !== 'all') {
      result = result.filter((m) => m.status === filter);
    }

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      result = result.filter((m) => m.title.toLowerCase().includes(query));
    }

    const sorted = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title, 'ru');
        case 'ratingDonut':
          return (calculateAverage(b.ratings.donut) ?? -1) - (calculateAverage(a.ratings.donut) ?? -1);
        case 'ratingBlueberry':
          return (
            (calculateAverage(b.ratings.blueberry) ?? -1) - (calculateAverage(a.ratings.blueberry) ?? -1)
          );
        case 'addedDate':
        default:
          return new Date(b.addedDate) - new Date(a.addedDate);
      }
    });

    return sorted;
  }, [movies, search, filter, sortBy]);

  function handleAddMovie(formData) {
    addMovie(formData);
    setIsFormOpen(false);
    showToast(`«${formData.title}» добавлен в библиотеку 🎬`, 'success');
  }

  const isLibraryEmpty = movies.length === 0;

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div>
          <h1 className={styles.title}>Ваша библиотека фильмов</h1>
          <p className={styles.subtitle}>
            Личная коллекция того, что вы уже посмотрели — и что ещё предстоит.
          </p>
        </div>
        <button type="button" className={styles.addButton} onClick={() => setIsFormOpen(true)}>
          + Добавить фильм
        </button>
      </div>

      {!isLibraryEmpty && <StatsPanel movies={movies} />}

      {!isLibraryEmpty && (
        <div className={styles.controls}>
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar filter={filter} onFilterChange={setFilter} sortBy={sortBy} onSortChange={setSortBy} />
        </div>
      )}

      {isLibraryEmpty ? (
        <EmptyState onAddClick={() => setIsFormOpen(true)} />
      ) : visibleMovies.length === 0 ? (
        <EmptyState isFiltered />
      ) : (
        <div className={styles.grid}>
          {visibleMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      <MovieForm
        key={isFormOpen}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleAddMovie}
      />
    </div>
  );
}
