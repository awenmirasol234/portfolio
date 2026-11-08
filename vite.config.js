import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Automatically capture production deployment timestamp converted to Philippine Time (PHT, UTC+8)
const now = new Date()
const datePart = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'Asia/Manila',
}).format(now)

const timePart = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Asia/Manila',
}).format(now)

const deployTimePHT = `${datePart}, ${timePart} PHT`
const deployTimeISO = now.toISOString()

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_DEPLOY_TIME_PHT': JSON.stringify(deployTimePHT),
    'import.meta.env.VITE_DEPLOY_TIME_ISO': JSON.stringify(deployTimeISO),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  root: '.',
  publicDir: 'public',
  server: {
    port: 5173,
    open: false,
  },
  preview: {
    port: 4173,
    headers: {
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=2592000',
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/gsap/')) {
            return 'vendor-gsap';
          }
        },
      },
    },
  },
})
