import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';
import { useToast } from '../context/ToastContext';
import { PEOPLE, STATUS_LABELS } from '../utils/constants';
import PersonRatingBlock from '../components/PersonRatingBlock';
import MovieForm from '../components/MovieForm';
import ConfirmDialog from '../components/ConfirmDialog';
import styles from './MovieDetail.module.css';

function formatDate(isoDate) {
  if (!isoDate) return 'Дата не указана';
  const date = new Date(isoDate);
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getMovieById, updateMovie, updateRatingValue, updateComment, deleteMovie } = useMovies();
  const { showToast } = useToast();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const movie = getMovieById(id);

  if (!movie) {
    return (
      <div className={styles.notFound}>
        <p>Такого фильма в библиотеке нет — возможно, он был удалён.</p>
        <Link to="/" className={styles.backLink}>← Вернуться на полку</Link>
      </div>
    );
  }

  function handleEditSubmit(formData) {
    updateMovie(movie.id, {
      title: formData.title.trim(),
      poster: formData.poster,
      status: formData.status,
      watchDate: formData.watchDate || null,
      tags: formData.tags,
    });
    setIsEditOpen(false);
    showToast('Изменения сохранены', 'success');
  }

  function handleDelete() {
    deleteMovie(movie.id);
    showToast(`«${movie.title}» удалён из библиотеки`, 'info');
    navigate('/');
  }

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>← Назад к библиотеке</Link>

      <div className={styles.hero}>
        <div className={styles.posterWrap}>
          {movie.poster ? (
            <img src={movie.poster} alt={`Постер фильма «${movie.title}»`} className={styles.poster} />
          ) : (
            <div className={styles.posterFallback}>🎬</div>
          )}
        </div>

        <div className={styles.meta}>
          <h1 className={styles.title}>{movie.title}</h1>

          <div className={styles.metaRow}>
            <span className={`${styles.status} ${movie.status === 'watched' ? styles.watched : styles.unwatched}`}>
              {STATUS_LABELS[movie.status]}
            </span>
            <span className={styles.date}>📅 {formatDate(movie.watchDate)}</span>
          </div>

          {movie.tags?.length > 0 && (
            <div className={styles.tags}>
              {movie.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          )}

          <div className={styles.actions}>
            <button type="button" className={styles.editButton} onClick={() => setIsEditOpen(true)}>
              ✏️ Редактировать
            </button>
            <button type="button" className={styles.deleteButton} onClick={() => setIsDeleteOpen(true)}>
              🗑 Удалить фильм
            </button>
          </div>
        </div>
      </div>

      <div className={styles.ratingsGrid}>
        {PEOPLE.map((person) => (
          <PersonRatingBlock
            key={person.id}
            person={person}
            personRatings={movie.ratings[person.id]}
            onRatingChange={(criterionKey, value) =>
              updateRatingValue(movie.id, person.id, criterionKey, value)
            }
            onCommentChange={(comment) => updateComment(movie.id, person.id, comment)}
          />
        ))}
      </div>

      <MovieForm
        key={`${movie.id}-${isEditOpen}`}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSubmit={handleEditSubmit}
        editingMovie={movie}
      />

      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        title="Удалить фильм?"
        description={`«${movie.title}» будет удалён из библиотеки вместе со всеми оценками и комментариями. Это действие нельзя отменить.`}
        confirmLabel="Да, удалить"
      />
    </div>
  );
}
