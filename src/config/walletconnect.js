import { SICRETY_DEPLOYMENT } from './sicrety-deployment.mjs'

// No provider initialization until the SICRETY adapters are audited.
export const REOWN_PROJECT_ID = ''
export const WALLETCONNECT_METADATA = {
  name: 'SICRETY',
  description: 'Official SICRETY wallet connection portal.',
  url: SICRETY_DEPLOYMENT.siteUrl || '',
  icons: SICRETY_DEPLOYMENT.siteUrl ? [new URL('/sicrety-mark.webp', SICRETY_DEPLOYMENT.siteUrl).href] : [],
}
