import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import casePages from './case-pages.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), casePages()],
})
