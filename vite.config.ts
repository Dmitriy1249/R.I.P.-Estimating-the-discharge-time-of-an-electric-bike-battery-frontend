import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import fs from 'fs'
import path from 'path'

const SERVER_IP = '172.24.167.14';
const SERVER_PORT = '8000';
const SERVER_HTTPS_PORT = '8443';
// Ручной выбор: true - использовать HTTPS, false - использовать HTTP
const USE_HTTPS = true;

const httpsConfig = (() => {
  const zerotierKeyPath = path.resolve(__dirname, 'zerotier-key.pem')
  const zerotierCertPath = path.resolve(__dirname, 'zerotier.pem')
  const localhostKeyPath = path.resolve(__dirname, 'localhost-key.pem')
  const localhostCertPath = path.resolve(__dirname, 'localhost.pem')
  
  if (fs.existsSync(zerotierKeyPath) && fs.existsSync(zerotierCertPath)) {
    return {
      key: fs.readFileSync(zerotierKeyPath),
      cert: fs.readFileSync(zerotierCertPath),
    }
  }
  
  if (fs.existsSync(localhostKeyPath) && fs.existsSync(localhostCertPath)) {
    return {
      key: fs.readFileSync(localhostKeyPath),
      cert: fs.readFileSync(localhostCertPath),
    }
  }
  return undefined
})()

export default defineConfig({
  base: '/',
  build: {
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    }
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'placeholder.png'],
      manifest: {
        name: 'EBIKE CHARGE - Оценка разряда аккумулятора',
        short_name: 'EBIKE CHARGE',
        description: 'Система оценки разряда аккумулятора электровелосипеда',
        theme_color: '#00BCD4',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ],
        start_url: '/',
        scope: '/'
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\./,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              networkTimeoutSeconds: 10,
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /\/api\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              networkTimeoutSeconds: 10,
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      }
    })
  ],
  server: {
    host: '0.0.0.0',
    ...(httpsConfig && USE_HTTPS ? { https: httpsConfig } : {}),
    proxy: {
      '/api': {
        target: USE_HTTPS ? `https://${SERVER_IP}:${SERVER_HTTPS_PORT}` : `http://${SERVER_IP}:${SERVER_PORT}`,
        changeOrigin: true,
        secure: false,
      },
      '/minio': {
        target: `http://${SERVER_IP}:9001`,
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/minio/, ''),
      }
    }
  }
})


