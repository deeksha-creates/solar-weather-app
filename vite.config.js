import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite' // Import this

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Add this here
  ],
})