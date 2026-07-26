import { PEOPLE, RATING_CRITERIA } from './constants';

/**
 * Создаёт «пустой» блок оценок для одного человека —
 * все критерии выставлены в null (ещё не оценено), комментарий пуст.
 */
export function createEmptyPersonRatings() {
  const values = {};
  RATING_CRITERIA.forEach((criterion) => {
    values[criterion.key] = null;
  });
  return { values, comment: '' };
}

/**
 * Создаёт объект ratings для всех людей из PEOPLE.
 * Именно эта функция — единственное место, где нужно «знать»
 * про список людей при создании нового фильма.
 */
export function createEmptyRatings() {
  const ratings = {};
  PEOPLE.forEach((person) => {
    ratings[person.id] = createEmptyPersonRatings();
  });
  return ratings;
}

/**
 * Средняя оценка одного человека по всем выставленным критериям.
 * Если ни один критерий не оценён — возвращает null.
 */
export function calculateAverage(personRatings) {
  if (!personRatings || !personRatings.values) return null;
  const values = Object.values(personRatings.values).filter(
    (v) => typeof v === 'number' && !Number.isNaN(v)
  );
  if (values.length === 0) return null;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

/**
 * Средние оценки по фильму для всех людей сразу.
 * Возвращает { donut: 8.4, blueberry: 7.8 } (ключи — id из PEOPLE).
 */
export function calculateAllAverages(movie) {
  const result = {};
  PEOPLE.forEach((person) => {
    result[person.id] = calculateAverage(movie.ratings?.[person.id]);
  });
  return result;
}

/**
 * Общая статистика библиотеки: сколько просмотрено/не просмотрено,
 * и распределение средних оценок для графика.
 */
export function calculateLibraryStats(movies) {
  const total = movies.length;
  const watched = movies.filter((m) => m.status === 'watched').length;
  const unwatched = total - watched;

  const distribution = {};
  PEOPLE.forEach((person) => {
    // 10 корзин: 1-2, 2-3 ... 9-10 — используем округление вниз для группировки
    const buckets = Array.from({ length: 10 }, () => 0);
    movies.forEach((movie) => {
      const avg = calculateAverage(movie.ratings?.[person.id]);
      if (avg !== null) {
        const bucketIndex = Math.min(9, Math.max(0, Math.floor(avg) - 1));
        buckets[bucketIndex] += 1;
      }
    });
    distribution[person.id] = buckets;
  });

  return { total, watched, unwatched, distribution };
}
