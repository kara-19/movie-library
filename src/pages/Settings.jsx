import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';
import { exportLibraryToFile, importLibraryFromFile } from '../utils/backup';
import styles from './Settings.module.css';

/**
 * Страница настроек: экспорт библиотеки в JSON (резервная копия),
 * импорт из ранее сохранённого файла, полная очистка библиотеки.
 */
export default function Settings() {
  const { movies, replaceAllMovies } = useMovies();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [isClearOpen, setIsClearOpen] = useState(false);
  const [pendingImportMovies, setPendingImportMovies] = useState(null);

  function handleExport() {
    if (movies.length === 0) {
      showToast('Библиотека пока пуста — нечего экспортировать', 'info');
      return;
    }
    exportLibraryToFile(movies);
    showToast('Резервная копия сохранена в загрузки', 'success');
  }

  async function handleFileSelected(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const importedMovies = await importLibraryFromFile(file);
      setPendingImportMovies(importedMovies);
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function confirmImport() {
    if (!pendingImportMovies) return;

    try {
      await replaceAllMovies(pendingImportMovies);
      showToast(`Импортировано фильмов: ${pendingImportMovies.length}`, 'success');
      setPendingImportMovies(null);
    } catch (error) {
      showToast(error.message || 'Не удалось импортировать библиотеку', 'error');
    }
  }

  async function handleClearLibrary() {
    try {
      await replaceAllMovies([]);
      showToast('Библиотека очищена', 'info');
    } catch (error) {
      showToast(error.message || 'Не удалось очистить библиотеку', 'error');
    }
  }

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>← Назад к библиотеке</Link>
      <h1 className={styles.title}>Настройки и резервное копирование</h1>
      <p className={styles.subtitle}>
        Все данные синхронизируются через облако. Экспорт нужен как резервная копия,
        если захочешь сохранить библиотеку отдельно.
      </p>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>📤 Экспорт библиотеки</h2>
        <p className={styles.cardText}>
          Сохраните все фильмы, оценки и комментарии в один JSON-файл.
        </p>
        <button type="button" className={styles.primaryButton} onClick={handleExport}>
          Скачать резервную копию
        </button>
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>📥 Импорт библиотеки</h2>
        <p className={styles.cardText}>
          Загрузите ранее сохранённый JSON-файл. Текущая библиотека будет заменена —
          перед этим мы попросим подтверждение.
        </p>
        <input
          type="file"
          accept="application/json"
          ref={fileInputRef}
          onChange={handleFileSelected}
          className={styles.fileInput}
          id="import-file"
        />
        <label htmlFor="import-file" className={styles.secondaryButton}>
          Выбрать файл для импорта
        </label>
      </section>

      <section className={`${styles.card} ${styles.dangerCard}`}>
        <h2 className={styles.cardTitle}>🧹 Очистить библиотеку</h2>
        <p className={styles.cardText}>
          Удаляет все фильмы без возможности восстановления, если у вас нет
          резервной копии. Используйте с осторожностью.
        </p>
        <button
          type="button"
          className={styles.dangerButton}
          onClick={() => setIsClearOpen(true)}
        >
          Очистить всю библиотеку
        </button>
      </section>

      <ConfirmDialog
        isOpen={isClearOpen}
        onClose={() => setIsClearOpen(false)}
        onConfirm={async () => {
          await handleClearLibrary();
          setIsClearOpen(false);
        }}
        title="Очистить всю библиотеку?"
        description="Все фильмы, оценки и комментарии будут удалены безвозвратно. Рекомендуем сначала сделать экспорт."
        confirmLabel="Да, очистить всё"
      />

      <ConfirmDialog
        isOpen={pendingImportMovies !== null}
        onClose={() => setPendingImportMovies(null)}
        onConfirm={async () => {
          await confirmImport();
        }}
        title="Заменить текущую библиотеку?"
        description={`Файл содержит фильмов: ${pendingImportMovies?.length ?? 0}. Текущая библиотека (${movies.length}) будет полностью заменена импортированными данными.`}
        confirmLabel="Да, импортировать"
        danger={false}
      />
    </div>
  );
}