import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import './styles/theme.css';

// HashRouter выбран намеренно: GitHub Pages отдаёт статику без
// сервера, поэтому у него нет возможности перенаправлять
// произвольные пути на index.html. Хэш-адреса (#/movie/id)
// всегда обрабатываются на клиенте и работают "из коробки".
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
