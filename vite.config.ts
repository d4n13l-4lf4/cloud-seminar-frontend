import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  base: process.env.TODO_WEBSITE_BASE_URL ? `/${process.env.TODO_WEBSITE_BASE_URL}/` : '',
  plugins: [react()],
  envPrefix: 'TODO_'
})
