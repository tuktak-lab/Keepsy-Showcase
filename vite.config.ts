import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages 프로젝트 사이트는 https://tuktak-lab.github.io/Keepsy-Showcase/ 하위 경로에서 열린다.
export default defineConfig({
  base: '/Keepsy-Showcase/',
  plugins: [react()],
  build: { sourcemap: false },
});
