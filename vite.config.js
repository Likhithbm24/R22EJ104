import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev server will run on port 3000 as required by the assignment
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 }
})
