import {useLocale} from '../i18n/LocaleProvider'
import RegionalPreferences from '../i18n/RegionalPreferences'
import { Link } from 'react-router-dom'
import './sicrety-footer.css'

const groups = [
  ['Network', [['Testnet','/testnet'], ['Mainnet','/mainnet'], ['SICY','/native-asset'], ['Genesis Sale','/genesis-sale'], ['Network status','/status'], ['Nodes','/nodes']]],
  ['Technology', [['EROS Consensus','/eros'], ['Mining','/mining'], ['Native VRF','/platform/vrf'], ['Security','/security'], ['Whitepaper','/whitepaper']]],
  ['Build', [['Developers','/developers'], ['Documentation','/docs'], ['Releases','/releases'], ['Faucet','/platform/faucet']]],
  ['Platform', [['SICRETY Draw','/draw'], ['SICRETY Draw Liquidity','/platform/draw-liquidity'], ['Swap','/platform/swap'], ['Liquidity','/platform/liquidity'], ['Token Factory','/platform/factory'], ['Launchpool','/platform/launchpool'], ['Global Markets','/platform/global-markets'], ['FX','/platform/fx']]],
  ['Project', [['Community','/community'], ['About','/about'], ['Privacy Policy','/privacy-policy'], ['Terms & Conditions','/terms-and-conditions'], ['Risk Disclosure','/risk-disclosure'], ['SICRETY Club (18+)','/club'], ['GitHub','https://github.com/Sicrety']]],
]

export default function SicretyFooter() {
  const {t}=useLocale()
  return <footer className="sicrety-global-footer" aria-label="SICRETY site footer">
    <RegionalPreferences/>
    <div className="sgf-grid">
      <div className="sgf-brand">
        <Link to="/" aria-label="SICRETY home"><img src="/sicrety-logo.webp" alt="SICRETY" width="156" loading="lazy"/></Link>
        <p>{t('A permissionless Layer 1 network powered by EROS Consensus.')}</p>
        <strong>{t('Privacy is Freedom.')}</strong>
        <p>{t('One wallet. One fair chance.')}</p>
        <div className="sgf-social" aria-label="Official social channels">
          <a href="https://x.com/sicretychain" target="_blank" rel="noopener noreferrer" aria-label="X" title="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l7.4-8.5L2 2h6.5l4.4 6.7L18.9 2ZM17.8 20h1.7L7.5 4H5.6Z"/></svg></a>
          <a href="https://www.tiktok.com/@sicretychain" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15 2h3c.3 2.7 1.8 4.3 4 4.8v3.3a9 9 0 0 1-4-1.5v7.1a6.3 6.3 0 1 1-6.3-6.3v3.4a3 3 0 1 0 3.3 3V2Z"/></svg></a>
          <a href="https://www.reddit.com/r/SicretyChain/" target="_blank" rel="noopener noreferrer" aria-label="Reddit" title="Reddit"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#ff4500"/><g fill="white"><ellipse cx="12" cy="13.7" rx="7.2" ry="4.7"/><circle cx="5" cy="11.5" r="2"/><circle cx="19" cy="11.5" r="2"/><circle cx="17.6" cy="6.3" r="1.7"/></g><path d="m12 9 1-4 3.4 1" fill="none" stroke="white" strokeWidth="1.3"/><g fill="#ff4500"><circle cx="9" cy="13" r="1.1"/><circle cx="15" cy="13" r="1.1"/></g><path d="M9 16q3 2 6 0" fill="none" stroke="#ff4500" strokeWidth="1" strokeLinecap="round"/></svg></a>
          <a href="https://discord.gg/xPs6Dx5Tx" target="_blank" rel="noopener noreferrer" aria-label="Discord" title="Discord"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#5865F2" d="M19.7 5.1a18 18 0 0 0-4.4-1.4l-.5 1.1a16 16 0 0 0-5.6 0l-.5-1.1a18 18 0 0 0-4.4 1.4C1.5 9.3.7 13.4 1.1 17.4a18 18 0 0 0 5.4 2.8l1.2-2a11 11 0 0 1-1.8-.9l.4-.3c3.5 1.6 7.9 1.6 11.4 0l.4.3-1.8.9 1.2 2a18 18 0 0 0 5.4-2.8c.5-4.6-.8-8.6-3.2-12.3ZM8.5 14.7c-1 0-1.8-1-1.8-2.2s.8-2.2 1.8-2.2 1.8 1 1.8 2.2-.8 2.2-1.8 2.2Zm7 0c-1 0-1.8-1-1.8-2.2s.8-2.2 1.8-2.2 1.8 1 1.8 2.2-.8 2.2-1.8 2.2Z"/></svg></a>
          <a href="https://www.youtube.com/@sicretychain" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0000"/><path d="m10 8 6 4-6 4z" fill="white"/></svg></a>
          <a href="https://github.com/Sicrety" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.4-1.22.72-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.11 2.98.73.79 1.16 1.8 1.16 3.03 0 4.33-2.64 5.28-5.15 5.56.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg></a>
        </div>
      </div>
      {groups.map(([title,links])=><nav key={title} aria-label={title+' footer links'} className="sgf-column"><h2>{t(title)}</h2>{links.map(([label,to])=>to.startsWith('https://')?<a key={to} href={to} target="_blank" rel="noopener noreferrer">{t(label)} ↗</a>:<Link key={to} to={to}>{t(label)}</Link>)}</nav>)}
    </div>
    <div className="sgf-bottom">
      <span>© {new Date().getFullYear()} SICRETY</span>
      <nav aria-label={t("Legal information")}><Link to="/privacy-policy">{t('Privacy Policy')}</Link><Link to="/terms-and-conditions">{t('Terms & Conditions')}</Link><Link to="/risk-disclosure">{t('Risk Disclosure')}</Link></nav>
      <span>{t('Official pre-launch preview')}</span>
    </div>
  </footer>
}
