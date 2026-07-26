import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MoviesProvider } from './context/MoviesContext';
import { ToastProvider } from './context/ToastContext';
import { useTheme } from './hooks/useTheme';
import Header from './components/Header';
import Preloader from './components/Preloader';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import Settings from './pages/Settings';
import styles from './App.module.css';

export default function App() {
  // useTheme применяет data-theme на <html> сразу при монтировании.
  useTheme();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Небольшая пауза даёт шрифтам и первому рендеру устояться,
    // не давая интерфейсу "дёрнуться" на глазах пользователя.
    const timer = window.setTimeout(() => setIsReady(true), 420);
    return () => window.clearTimeout(timer);
  }, []);

  if (!isReady) {
    return <Preloader />;
  }

  return (
    <ToastProvider>
      <MoviesProvider>
        <div className={styles.app}>
          <Header />
          <main className={styles.main}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </MoviesProvider>
    </ToastProvider>
  );
}
