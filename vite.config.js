import { catalogPlugin } from './scripts/i18n/catalog-plugin.mjs'
import { autoPlugin } from './scripts/i18n/engine.mjs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, copyFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

// Only the approved SICRETY assets may be served or copied into dist.
const publicDir = resolve('.sicrety-public')
rmSync(publicDir, { recursive: true, force: true })
mkdirSync(publicDir, { recursive: true })
for (const name of ['sicrety-logo.webp','sicrety-logo-dark.webp','sicrety-mark.webp','sicrety-favicon.png','usdx.webp','sicrety-pink-hero.webp','robots.txt','site.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','llms.txt']) {
  copyFileSync(resolve('public', name), resolve(publicDir, name))
}
mkdirSync(resolve(publicDir,'club-media'),{recursive:true}); for(const name of ['hero.webp','women.webp','men.webp','trans.webp','nonbinary.webp','couples.webp','all.webp','access.webp']) copyFileSync(resolve('public/club-media',name),resolve(publicDir,'club-media',name))
// SICRETY Draw: publish only the 25 explicitly numbered character images.
mkdirSync(resolve(publicDir, 'sicrety-draw/characters'), { recursive: true })
for (let i = 1; i <= 25; i++) {
  const name = `${String(i).padStart(2, '0')}.webp`
  copyFileSync(resolve('public/sicrety-draw/characters', name), resolve(publicDir, 'sicrety-draw/characters', name))
}
export default defineConfig({ plugins: [catalogPlugin(), autoPlugin(), react()], publicDir, server: { host: '127.0.0.1', fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/public/**'] } } })
