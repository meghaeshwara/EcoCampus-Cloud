
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/energy': {
        target: 'http://localhost:8001',
        changeOrigin: true,
      },
      '/air-quality': {
        target: 'http://localhost:8002',
        changeOrigin: true,
      },
      '/facility': {
        target: 'http://localhost:8003',
        changeOrigin: true,
      },
    },
  },
})
