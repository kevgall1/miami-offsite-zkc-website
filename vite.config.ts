import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Avoid ambiguous localhost resolution; Vite default port is 5173
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
})
