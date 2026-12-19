import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Em desenvolvimento, /api/* vai para o back-end Node (lava-jato-backend, porta 8787).
// Em produção, site e API ficam no mesmo domínio (mesmo Worker da Cloudflare).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://127.0.0.1:8787', changeOrigin: false },
    },
  },
})
