const META = {
  '/': ['SICRETY — Privacy is Freedom.', 'Permissionless EVM Layer 1 powered by EROS Consensus.'],
  '/testnet': ['SICRETY Testnet — Chain ID pending', 'Connect a wallet, add SICRETY Testnet and follow the official public launch path.'],
  '/mainnet': ['SICRETY Mainnet — Chain ID pending', 'SICRETY Mainnet is the production network planned after public Testnet validation.'],
  '/eros': ['EROS Consensus — SICRETY', 'Work, eligibility and fair producer selection.'],
  '/mining': ['Mining — SICRETY', 'Mining participation and software release information.'],
  '/nodes': ['Run a Node — SICRETY', 'Independent P2P and RPC infrastructure.'],
  '/developers': ['Developers — SICRETY', 'EVM and JSON-RPC developer resources.'],
  '/docs': ['Documentation — SICRETY', 'Official SICRETY protocol and network documentation.'],
  '/platform': ['SICRETY Platform', 'Official wallet-connected application layer for SICRETY.'],
  '/vrf': ['Native VRF — SICRETY', 'Native verifiable randomness and planned EVM and Solana cross-chain verification.'],
  '/native-asset': ['Native Asset — SICRETY', 'Native asset configuration pending public launch.'],
  '/security': ['Security — SICRETY', 'Official SICRETY domain, wallet and release verification guidance.'],
  '/releases': ['Releases — SICRETY', 'Public software releases and verification information; pending launch.'],
  '/about': ['About SICRETY', 'SICRETY project principles, architecture and public launch model.'],
  '/whitepaper': ['Whitepaper — SICRETY', 'SICRETY protocol documentation pending publication.'],
  '/community': ['Community — SICRETY', 'Official SICRETY GitHub, X, Discord, Instagram, Facebook and community resources.'],
  '/status': ['Network Status — SICRETY', 'Official SICRETY Testnet RPC, WebSocket, explorer, downloads and planned-service status.'],
  '/privacy-policy': ['Privacy Policy — SICRETY', 'SICRETY privacy policy.'],
  '/terms-and-conditions': ['Terms & Conditions — SICRETY', 'SICRETY terms and conditions.'],
  '/risk-disclosure': ['Risk Disclosure — SICRETY', 'SICRETY network, software and digital-asset risk disclosures.'],
}

export function metaFor(pathname) {
  pathname = pathname.replace(/\/$/, '') || '/'
  if (pathname.startsWith('/platform/')) return ['SICRETY Platform — SICRETY', 'Wallet-connected SICRETY Platform module. Service availability is shown explicitly.']
  return META[pathname] || ['SICRETY', 'SICRETY official network portal.']
}

export function canonicalFor(pathname) {
  return pathname.replace(/\/$/, '') || '/'
}
