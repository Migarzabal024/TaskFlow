import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Build "demo": la app completa en una página estática, con el backend real
// (backend/src) corriendo dentro del navegador sobre PGlite. Se genera con
// `npm run build:demo` en client/dist-demo.
const here = path.dirname(fileURLToPath(import.meta.url))
const backend = path.resolve(here, '../backend')
const demo = path.resolve(here, 'src/demo')

// Piezas del backend que dependen de Node se cambian por equivalentes de navegador.
const FILE_SWAPS = {
  [path.join(backend, 'src/db/client.js')]: path.join(demo, 'dbClient.js'),
  [path.join(backend, 'src/config/env.js')]: path.join(demo, 'env.js'),
}
const MODULE_SWAPS = {
  express: path.join(demo, 'shims/express.js'),
  jsonwebtoken: path.join(demo, 'shims/jsonwebtoken.js'),
  crypto: path.join(demo, 'shims/crypto.js'),
  dotenv: path.join(demo, 'shims/dotenv.js'),
}

function backendInBrowser() {
  return {
    name: 'familytask-backend-in-browser',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (MODULE_SWAPS[source]) return MODULE_SWAPS[source]
      // drizzle-orm siempre desde backend/node_modules (una sola copia)
      if (source === 'drizzle-orm' || source.startsWith('drizzle-orm/')) {
        return this.resolve(source, path.join(backend, 'src/app.js'), { ...options, skipSelf: true })
      }
      if (source === '@electric-sql/pglite' || source.startsWith('@electric-sql/pglite/')) {
        return this.resolve(source, path.join(here, 'src/main.jsx'), { ...options, skipSelf: true })
      }
      if (!importer || !(source.startsWith('.') || source.startsWith('/'))) return null
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true })
      if (resolved && FILE_SWAPS[resolved.id]) return FILE_SWAPS[resolved.id]
      return resolved
    },
  }
}

// Ajustes del index.html para publicarlo como página dentro de Claude.
function demoHtml() {
  return {
    name: 'familytask-demo-html',
    transformIndexHtml(html) {
      return html
        .replace(', viewport-fit=cover', '')
        .replace(
          '</title>',
          '</title>\n    <meta name="claude:search" content="Demo jugable de FamilyTASK, una app para repartir las tareas de la casa entre la familia. Entrás como la líder o un integrante, creás y asignás tareas, las marcás como hechas, charlás dentro de cada tarea y mirás avisos y estadísticas. Estética colorida y redondeada, como imanes de heladera, con modo claro y oscuro." />'
        )
    },
  }
}

// El hosting de artefactos no sirve archivos .data: la imagen del sistema de
// archivos de PGlite se publica como texto base64 (assets/pglite-fs.txt) y
// dbClient.js la decodifica y se la pasa a PGlite como fsBundle.
function pgliteFsAsText() {
  return {
    name: 'familytask-pglite-fs-as-text',
    generateBundle(_, bundle) {
      for (const [name, asset] of Object.entries(bundle)) {
        if (asset.type !== 'asset' || !name.endsWith('.data')) continue
        this.emitFile({
          type: 'asset',
          fileName: 'assets/pglite-fs.txt',
          source: Buffer.from(asset.source).toString('base64'),
        })
        delete bundle[name]
      }
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [backendInBrowser(), react(), demoHtml(), pgliteFsAsText()],
  define: {
    'import.meta.env.VITE_DEMO': JSON.stringify('1'),
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  optimizeDeps: { exclude: ['@electric-sql/pglite'] },
  build: {
    outDir: 'dist-demo',
    emptyOutDir: true,
    target: 'es2022',
    commonjsOptions: {
      include: [/node_modules/, /backend[\\/]src/],
      transformMixedEsModules: true,
    },
  },
})
