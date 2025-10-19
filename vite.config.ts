// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Add this to handle CSS properly
  css: {
    postcss: './postcss.config.cjs'
  }
})