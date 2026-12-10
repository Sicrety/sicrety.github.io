import { Link } from 'react-router-dom'
export default function Brand({ compact = false }) {
  return <Link className="brand notranslate" translate="no" to="/" aria-label="SICRETY home"><img className={compact ? 'sicrety-brand-icon' : 'sicrety-brand-logo'} src={compact ? '/sicrety-mark.webp' : '/sicrety-logo.webp'} alt="SICRETY" /></Link>
}
