/**
 * ЦЕНТРАЛЬНАЯ ТОЧКА НАСТРОЙКИ ПРОЕКТА
 * ------------------------------------------------------------------
 * Всё, что связано с «кто оценивает» и «по каким критериям»,
 * вынесено сюда. Остальной код НИГДЕ не хардкодит «двух людей» —
 * он всегда проходит циклом по массиву PEOPLE.
 *
 * Благодаря этому добавить третьего человека или новый критерий
 * оценки в будущем — значит просто дописать один объект в один
 * из массивов ниже. Компоненты (RatingSlider, PersonRatingBlock,
 * MovieCard, статистика и графики) сами подхватят изменения.
 *
 * Если в будущем появится синхронизация через GitHub/облако —
 * формат данных ниже (MOVIE-схема в utils/storage.js) уже
 * плоский JSON, который легко сериализовать/десериализовать.
 */

// Люди, которые ставят оценки. id — используется как ключ в объекте
// movie.ratings, поэтому должен быть стабильным и не меняться.
export const PEOPLE = [
  {
    id: 'donut',
    emoji: '🍩',
    accentVar: '--donut-accent',
  },
  {
    id: 'blueberry',
    emoji: '🍙',
    accentVar: '--blueberry-accent',
  },
  // Чтобы добавить третьего человека, достаточно раскомментировать
  // и заполнить пример ниже — весь остальной код готов к этому:
  // {
  //   id: 'peach',
  //   emoji: '🍑',
  //   accentVar: '--peach-accent',
  // },
];

// Критерии оценки. key — ключ в объекте ratings[personId].values
export const RATING_CRITERIA = [
  { key: 'interest', label: 'Насколько было интересно смотреть' },
  { key: 'plot', label: 'Сюжет' },
  { key: 'characters', label: 'Персонажи' },
  { key: 'emotions', label: 'Эмоции' },
  { key: 'atmosphere', label: 'Атмосфера' },
  { key: 'visual', label: 'Визуальная часть' },
  { key: 'music', label: 'Музыка' },
  { key: 'pace', label: 'Темп' },
  { key: 'ending', label: 'Концовка' },
  { key: 'rewatch', label: 'Желание пересмотреть или порекомендовать' },
];

export const RATING_MIN = 1;
export const RATING_MAX = 10;
export const RATING_DEFAULT = 5;

// Готовые теги для быстрого выбора. Пользователь может добавлять свои.
export const DEFAULT_TAGS = [
  'Аниме',
  'Комедия',
  'Драма',
  'Ужасы',
  'Фантастика',
  'Романтика',
  'Боевик',
  'Детектив',
  'Приключения',
];

export const STATUS = {
  WATCHED: 'watched',
  UNWATCHED: 'unwatched',
};

export const STATUS_LABELS = {
  [STATUS.WATCHED]: 'Просмотрен',
  [STATUS.UNWATCHED]: 'Не просмотрен',
};

export const SORT_OPTIONS = [
  { value: 'title', label: 'По названию' },
  { value: 'addedDate', label: 'По дате добавления' },
  { value: 'ratingDonut', label: 'По средней оценке 🍩' },
  { value: 'ratingBlueberry', label: 'По средней оценке 🍙' },
];

export const FILTER_OPTIONS = [
  { value: 'all', label: 'Все' },
  { value: STATUS.WATCHED, label: 'Просмотренные' },
  { value: STATUS.UNWATCHED, label: 'Не просмотренные' },
];

export const STORAGE_KEYS = {
  MOVIES: 'cinemaShelf.movies.v1',
  THEME: 'cinemaShelf.theme.v1',
};
