import { readFileSync } from 'node:fs'

export default {
  base: '/',
  publicDir: 'static',
  server: { hmr: false },
  build: { assetsInlineLimit: 0 },
  // Importar só as regras do Pages, sem copiar os PNGs de public/images.
  plugins: [{
    name: 'pages-headers',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: '_headers',
        source: readFileSync(new URL('./public/_headers', import.meta.url))
      })
    }
  }]
}
