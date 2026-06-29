import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const sharedImagesRoot = fileURLToPath(new URL('./src/assets/images/', import.meta.url))

function brandImages(brandImagesRoot) {
  const PREFIX = '@img/'
  return {
    name: 'brand-images',
    enforce: 'pre',
    resolveId(source) {
      if (!source.startsWith(PREFIX)) return null
      const rel = source.slice(PREFIX.length)
      const brandFile = path.join(brandImagesRoot, rel)
      return fs.existsSync(brandFile) ? brandFile : path.join(sharedImagesRoot, rel)
    },
  }
}

function brandHtml(title) {
  return {
    name: 'brand-html',
    transformIndexHtml(html) {
      return html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    },
  }
}

function brandFavicon(faviconPath) {
  return {
    name: 'brand-favicon',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/favicon.ico') {
          res.setHeader('Content-Type', 'image/x-icon')
          fs.createReadStream(faviconPath).pipe(res)
          return
        }
        next()
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'favicon.ico', source: fs.readFileSync(faviconPath) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(async () => {
  const brand = 'easyrent'

  const brandRoot = fileURLToPath(new URL(`./src/brands/${brand}`, import.meta.url))
  const faviconPath = path.join(brandRoot, 'favicon.ico')
  const brandImagesRoot = path.join(brandRoot, 'assets')
  const manifest = (await import(pathToFileURL(path.join(brandRoot, 'index.js')).href)).default

  return {
    plugins: [react(), brandFavicon(faviconPath), brandImages(brandImagesRoot), brandHtml(manifest.name)],
    resolve: {
      alias: {
        '@brand': brandRoot,
      },
    },
    server: {
      host: true,
      port: 5173,
      proxy: {
        '/api': {
          target: process.env.VITE_API_BASE_URL || 'http://localhost:8080',
          changeOrigin: true,
        },
      },
    },
    build: {
      rollupOptions: {
        output: {
          // 앱 전역에서 쓰는 무거운 의존성은 별도 청크로 분리 (캐싱 + 초기 번들 축소)
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            firebase: ['firebase/app', 'firebase/messaging'],
            pdfjs: ['pdfjs-dist'],
          },
        },
      },
    },
  }
})
