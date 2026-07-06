import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
    build: {
    outDir: '../server/dist',
    emptyOutDir: true
  },
  server: {
    proxy:{
    '/api/auth': 'http://localhost:5000',
      '/api/jobs': 'http://localhost:5000',
      '/api/applications': 'http://localhost:5000', 
    '/api/interviews': 'http://localhost:5000',    }
  }
})
 