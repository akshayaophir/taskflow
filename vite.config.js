import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default {
  server: {
    proxy: {
      "/api": {
        target: "https://task-manager-api-5qj7.onrender.com",
        changeOrigin: true,
        secure: false
      }
    }
  }
};