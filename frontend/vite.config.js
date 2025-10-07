import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  server: {
    port: 5173,
    host: true,
    cors: true,
    headers: {
      'Content-Security-Policy': "script-src 'self' 'unsafe-inline' 'unsafe-eval' http://localhost:5173 http://localhost:5173/* https://tts-1-coe0.onrender.com; connect-src 'self' ws://localhost:4600 wss://tts-1-coe0.onrender.com https://tts-1-coe0.onrender.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-src 'self' http://localhost:5173;"
    }
  },
  preview: {
    port: 5173,
    host: true,
    cors: true
  }
})
