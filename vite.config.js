import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Plugins: o do React (entende JSX) e o do Tailwind (gera as classes de estilo)
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
