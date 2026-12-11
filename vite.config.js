import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, copyFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

// Only the approved SICRETY assets may be served or copied into dist.
const publicDir = resolve('.sicrety-public')
rmSync(publicDir, { recursive: true, force: true })
mkdirSync(publicDir, { recursive: true })
for (const name of ['sicrety-logo.webp','sicrety-mark.webp','sicrety-favicon.png','usdx.webp','sicrety-pink-hero.webp','robots.txt','site.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','llms.txt']) {
  copyFileSync(resolve('public', name), resolve(publicDir, name))
}
mkdirSync(resolve(publicDir,'club-media'),{recursive:true}); for(const name of ['hero.webp','women.webp','men.webp','trans.webp','nonbinary.webp','couples.webp','all.webp','access.webp']) copyFileSync(resolve('public/club-media',name),resolve(publicDir,'club-media',name))
export default defineConfig({ plugins: [react()], publicDir, server: { host: '127.0.0.1', fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/public/**'] } } })
