/**
 * Экспорт и импорт всей библиотеки в формате JSON —
 * используется и для резервных копий, и для переноса
 * данных между устройствами вручную.
 */

const EXPORT_VERSION = 1;

export function exportLibraryToFile(movies) {
  const payload = {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    movies,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `movie-library-backup-${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Читает файл, выбранный пользователем, и возвращает массив фильмов.
 * Бросает исключение с понятным текстом, если файл некорректный —
 * вызывающий код должен показать это пользователю через toast.
 */
export function importLibraryFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const movies = Array.isArray(parsed) ? parsed : parsed.movies;
        if (!Array.isArray(movies)) {
          throw new Error('Файл не похож на резервную копию библиотеки');
        }
        resolve(movies);
      } catch (error) {
        reject(new Error('Не удалось прочитать файл: проверьте, что это корректный JSON-экспорт'));
      }
    };
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
    reader.readAsText(file);
  });
}
