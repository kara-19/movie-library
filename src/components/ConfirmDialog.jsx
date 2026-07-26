import Modal from './Modal';
import styles from './ConfirmDialog.module.css';

/**
 * Красивое окно подтверждения перед необратимым действием
 * (удаление фильма, полная очистка библиотеки и т.д.).
 * Защищает пользователя от случайного удаления данных.
 */
export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Вы уверены?',
  description,
  confirmLabel = 'Удалить',
  danger = true,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p className={styles.description}>{description}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.cancel} onClick={onClose}>
          Отмена
        </button>
        <button
          type="button"
          className={danger ? styles.confirmDanger : styles.confirm}
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
