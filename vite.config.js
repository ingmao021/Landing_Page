import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // './' permite abrir el build desde cualquier carpeta o subruta (GitHub Pages, Netlify, etc.)
  base: './',
  plugins: [tailwindcss()],
})
