import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// При `vite build` — относительные пути к ассетам (`./assets/...`), чтобы сайт
// открывался на GitHub Pages в подпапке `/<имя-репозитория>/` без белого экрана.
// В dev (`vite`) — `base: '/'` как обычно.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? './' : '/',
}))
