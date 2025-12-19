import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // Path alias configuration for @/ imports
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
