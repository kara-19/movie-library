import { createContext, useCallback, useContext, useState } from 'react';
import { generateId } from '../utils/id';
import ToastContainer from '../components/ToastContainer';

const ToastContext = createContext(null);

/**
 * Провайдер уведомлений (toast). Любой компонент внутри дерева
 * может вызвать useToast() и показать сообщение об успехе/ошибке —
 * например, при добавлении, удалении или редактировании фильма.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = generateId();
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => removeToast(id), 3200);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast должен использоваться внутри <ToastProvider>');
  }
  return ctx;
}
