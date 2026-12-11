import { Link } from 'react-router-dom'
import { useId } from 'react'
import './sicrety-club.css'

const features = [
  ['01', 'NFT membership', 'A membership NFT is planned to act as your digital pass to the private club.'],
  ['02', 'Creator spaces', 'Discover independent adult creators and their exclusive digital content when the club opens.'],
  ['03', 'Member privacy', 'Wallet-based access is planned, with private media kept outside the public blockchain.'],
]

export default function SicretyClub() {
  const titleId = useId()
  return <main className="sicrety-club" aria-labelledby={titleId}>
    <section className="club-hero">
      <div className="club-intro">
        <span className="club-eyebrow"><span aria-hidden="true"/> SICRETY CLUB · PRE-LAUNCH</span>
        <h1 id={titleId}>Privacy is<br/><em>a privilege.</em></h1>
        <p>An exclusive digital club for adult creators and their communities. A new membership experience powered by NFT ownership.</p>
        <div className="club-actions"><a href="#club-membership" className="club-primary">Discover membership <span aria-hidden="true">↗</span></a><Link to="/" className="club-secondary">Explore SICRETY</Link></div>
        <span className="club-note">18+ concept · Membership is not yet available</span>
      </div>
      <div className="club-art" aria-label="Illustration of a proposed SICRETY membership pass">
        <div className="club-pass"><div className="club-pass-top"><img src="/sicrety-mark.webp" alt=""/><span>MEMBERS ONLY</span></div><div className="club-pass-title">SICRETY<br/><strong>CLUB</strong></div><div className="club-pass-bottom"><span>NFT MEMBERSHIP</span><span>CONCEPT</span></div></div>
        <div className="club-art-label">A DIGITAL KEY TO A PRIVATE WORLD</div>
      </div>
    </section>
    <section id="club-membership" className="club-membership" aria-labelledby="club-membership-title">
      <div className="club-section-heading"><span className="club-eyebrow">THE MEMBERSHIP CONCEPT</span><h2 id="club-membership-title">A different kind of club.</h2><p>Designed around ownership, creator independence and consent.</p></div>
      <div className="club-features">{features.map(([number,title,description])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
    </section>
    <section className="club-access" aria-labelledby="club-access-title"><div><span className="club-eyebrow">PRIVATE ACCESS · COMING SOON</span><h2 id="club-access-title">Your wallet. Your membership.</h2><p>Member access, NFT issuance and creator onboarding are not yet available. The club is intended for verified adults only. NFT ownership alone does not establish age or guarantee anonymity.</p></div><div className="club-access-state"><span>MEMBERSHIP STATUS</span><strong>Not open yet</strong><small>No minting, purchases or wallet verification on this page.</small></div></section>
  </main>
}
