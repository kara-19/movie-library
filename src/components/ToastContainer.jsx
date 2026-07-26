import styles from './ToastContainer.module.css';

const ICONS = {
  success: '✨',
  error: '⚠️',
  info: '💬',
};

/** Стопка всплывающих уведомлений в правом нижнем углу экрана. */
export default function ToastContainer({ toasts, onDismiss }) {
  if (toasts.length === 0) return null;

  return (
    <div className={styles.stack} role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`${styles.toast} ${styles[toast.type] || ''}`}>
          <span className={styles.icon}>{ICONS[toast.type] || ICONS.info}</span>
          <span>{toast.message}</span>
          <button
            type="button"
            className={styles.close}
            onClick={() => onDismiss(toast.id)}
            aria-label="Закрыть уведомление"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
