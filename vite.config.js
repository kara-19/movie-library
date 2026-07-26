import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Базовый путь './' — относительный, поэтому сборка одинаково хорошо
// работает и в корне домена, и в подпапке GitHub Pages (username.github.io/repo/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
