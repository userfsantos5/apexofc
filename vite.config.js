import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.(js|jsx)$/,
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "./src/styles/globals.scss";`
      }
    }
  }
})