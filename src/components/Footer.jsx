import { Link } from 'react-router-dom'
import Brand from './Brand'

const columns = [
  ['Network', [['Testnet', '/testnet'], ['Mainnet', '/mainnet'], ['Status', '/status'], ['RAB', '/rab'], ['Mining', '/mining']]],
  ['Technology', [['EROS Consensus', '/lcq'], ['Run a Node', '/nodes'], ['Security', '/security'], ['Whitepaper', '/whitepaper']]],
  ['Build', [['Developers', '/developers'], ['Documentation', '/docs'], ['Releases', '/releases'], ['GitHub', 'https://github.com/Sicrety']]],
  ['Platform', [
    ['Swap', '/platform/swap'],
    ['Liquidity', '/platform/liquidity'],
    ['Staking', '/platform/staking'],
    ['Bridge', '/platform/bridge'],
    ['P2P', '/platform/p2p'],
    ['Launchpool', '/platform/launchpool'],
    ['Token Factory', '/platform/factory'],
  ]],
  ['Project', [['Community', '/community'], ['About', '/about'], ['Privacy Policy', '/privacy-policy'], ['Terms & Conditions', '/terms-and-conditions'], ['Risk Disclosure', '/risk-disclosure']]],
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Permissionless EVM Layer 1 powered by EROS Consensus.</p>
          <strong>One wallet. One fair chance.</strong>
          <div className="footer-social" aria-label="SICRETY social channels">
            <a href="#" target="_blank" rel="noreferrer" aria-label="SICRETY on X" title="X / Twitter"><img src="/social/x.svg" alt="" /></a>
            <a href="#" target="_blank" rel="noreferrer" aria-label="SICRETY Discord" title="Discord"><img src="/social/discord.svg" alt="" /></a>
            <a href="https://github.com/Sicrety" target="_blank" rel="noreferrer" aria-label="SICRETY on GitHub" title="GitHub"><img src="/social/github.svg" alt="" /></a>
            <a href="#" target="_blank" rel="noreferrer" aria-label="SICRETY on Instagram" title="Instagram"><img src="/social/instagram.svg" alt="" /></a>
            <a href="#" target="_blank" rel="noreferrer" aria-label="SICRETY on Facebook" title="Facebook"><img src="/social/facebook.svg" alt="" /></a>
          </div>
        </div>
        {columns.map(([title, items]) => (
          <div className="footer-col" key={title}>
            <span>{title}</span>
            {items.map(([label, to]) => (
              to.startsWith('http') ? <a key={label} href={to} target="_blank" rel="noreferrer">{label}</a> : <Link key={label} to={to}>{label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 SICRETY</span>
        <span>Official preview build</span>
        <span>github.com/Sicrety</span>
      </div>
    </footer>
  )
}
