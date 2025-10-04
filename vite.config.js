import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: './postcss.config.js',
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined,
      }
    }
  },
  // Configuração para SPA - resolve problema de 404 em desenvolvimento
  preview: {
    port: 4173,
    strictPort: true,
    host: true,
    open: true
  },
  server: {
    port: 5173,
    strictPort: true,
    host: true,
    open: true,
    // Fallback para SPA em desenvolvimento
    historyApiFallback: true
  }
})
