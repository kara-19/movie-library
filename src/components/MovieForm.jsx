import { useState } from 'react';
import Modal from './Modal';
import TagInput from './TagInput';
import { STATUS, STATUS_LABELS } from '../utils/constants';
import styles from './MovieForm.module.css';

const EMPTY_FORM = {
  title: '',
  poster: null,
  status: STATUS.UNWATCHED,
  watchDate: '',
  tags: [],
};

/**
 * Модальная форма добавления нового фильма или редактирования
 * существующего. При editingMovie !== null поля заполняются
 * текущими значениями фильма.
 */
export default function MovieForm({ isOpen, onClose, onSubmit, editingMovie = null }) {
  const [form, setForm] = useState(() =>
    editingMovie
      ? {
          title: editingMovie.title,
          poster: editingMovie.poster,
          status: editingMovie.status,
          watchDate: editingMovie.watchDate || '',
          tags: editingMovie.tags || [],
        }
      : EMPTY_FORM
  );
  const [posterError, setPosterError] = useState('');

  function handlePosterChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPosterError('Выберите файл изображения');
      return;
    }
    setPosterError('');
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, poster: reader.result }));
    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit({ ...form, watchDate: form.watchDate || null });
    if (!editingMovie) setForm(EMPTY_FORM);
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingMovie ? 'Редактировать фильм' : 'Добавить фильм'}
    >
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.field}>
          <span className={styles.labelText}>Название фильма</span>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            placeholder="Например, «Твоё имя»"
            className={styles.input}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.labelText}>Постер</span>
          <div className={styles.posterRow}>
            {form.poster ? (
              <img src={form.poster} alt="Предпросмотр постера" className={styles.preview} />
            ) : (
              <div className={styles.previewEmpty}>🎬</div>
            )}
            <div className={styles.posterUpload}>
              <input
                type="file"
                accept="image/*"
                onChange={handlePosterChange}
                className={styles.fileInput}
                id="poster-upload"
              />
              <label htmlFor="poster-upload" className={styles.fileButton}>
                Загрузить с компьютера
              </label>
              {posterError && <span className={styles.error}>{posterError}</span>}
            </div>
          </div>
        </label>

        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.labelText}>Статус</span>
            <select
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
              className={styles.input}
            >
              {Object.values(STATUS).map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.field}>
            <span className={styles.labelText}>Дата просмотра</span>
            <input
              type="date"
              value={form.watchDate}
              onChange={(e) => setForm((prev) => ({ ...prev, watchDate: e.target.value }))}
              className={styles.input}
            />
          </label>
        </div>

        <label className={styles.field}>
          <span className={styles.labelText}>Теги</span>
          <TagInput value={form.tags} onChange={(tags) => setForm((prev) => ({ ...prev, tags }))} />
        </label>

        <button type="submit" className={styles.submit}>
          Сохранить
        </button>
      </form>
    </Modal>
  );
}
