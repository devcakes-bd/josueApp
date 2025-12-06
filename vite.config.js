import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' 

export default defineConfig({
  plugins: [react()],
  // Asegúrate de que toda esta sección 'resolve' sea idéntica
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})