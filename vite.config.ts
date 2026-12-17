import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function localProgressSyncPlugin(): Plugin {
  const dataFile = path.resolve(import.meta.dirname, 'study_progress.json')

  const attachMiddleware = (middlewares: {
    use: (
      path: string,
      handler: (
        req: { method?: string; on: (ev: string, cb: (chunk?: Buffer) => void) => void },
        res: {
          statusCode: number
          setHeader: (k: string, v: string) => void
          end: (body?: string) => void
        }
      ) => void
    ) => void
  }) => {
    middlewares.use('/api/progress', (req, res) => {
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')

      if (req.method === 'GET') {
        try {
          if (fs.existsSync(dataFile)) {
            res.statusCode = 200
            res.end(fs.readFileSync(dataFile, 'utf-8'))
            return
          }
        } catch {
          // fall through to empty object
        }
        res.statusCode = 200
        res.end('{}')
        return
      }

      if (req.method === 'POST') {
        const chunks: Buffer[] = []
        req.on('data', (chunk) => {
          if (chunk) chunks.push(chunk)
        })
        req.on('end', () => {
          try {
            const raw = Buffer.concat(chunks).toString('utf-8')
            // Validate JSON before writing
            JSON.parse(raw)
            fs.writeFileSync(dataFile, raw, 'utf-8')
            res.statusCode = 200
            res.end('{"ok":true}')
          } catch {
            res.statusCode = 400
            res.end('{"ok":false}')
          }
        })
        return
      }

      res.statusCode = 405
      res.end('{"ok":false}')
    })
  }

  return {
    name: 'local-progress-sync',
    configureServer(server) {
      attachMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localProgressSyncPlugin()],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 5173,
  },
})
