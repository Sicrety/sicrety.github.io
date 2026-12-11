import { Link } from 'react-router-dom'
import { useId } from 'react'
import './sicrety-club.css'

const categories = [
  ['01', 'Women', 'Independent voices and creative expression.', 'women'],
  ['02', 'Men', 'Distinct perspectives and original work.', 'men'],
  ['03', 'Couples', 'Shared stories and creative collaborations.', 'couples'],
]
const features = [
  ['01', 'Discover', 'Explore creator spaces when the club opens.'],
  ['02', 'Own your pass', 'Membership is planned to be linked to an eligible NFT.'],
  ['03', 'Enter the club', 'Access will require ownership verification and adult eligibility.'],
]

export default function SicretyClub() {
  const titleId = useId()
  return <main className="sicrety-club" aria-labelledby={titleId}>
    <section className="club-hero club-editorial-hero">
      <div className="club-intro">
        <span className="club-eyebrow"><span aria-hidden="true"/> SICRETY CLUB · PRE-LAUNCH</span>
        <h1 id={titleId}>Beyond desire.<br/><em>Beyond ordinary.</em></h1>
        <p>A new world of creators, individuality and exclusive digital membership.</p>
        <div className="club-actions"><a href="#club-discover" className="club-primary">Discover the Club <span aria-hidden="true">↗</span></a><a href="#club-membership" className="club-secondary">NFT membership</a></div>
        <span className="club-note">18+ concept · Membership is not yet available</span>
      </div>
      <div className="club-editorial-art" aria-hidden="true"><span className="club-art-monogram">S</span><span className="club-art-caption">SICRETY / THE PRIVATE EDITION</span></div>
    </section>
    <section id="club-discover" className="club-membership" aria-labelledby="club-discover-title">
      <div className="club-section-heading"><span className="club-eyebrow">THE CREATOR EDIT</span><h2 id="club-discover-title">Discover exclusive creators.</h2><p>A preview of the planned creator categories. No profiles are live yet.</p></div>
      <div className="club-gallery">{categories.map(([number,title,description,key])=><article className={`club-gallery-card club-gallery-${key}`} key={key}><div className="club-gallery-art" aria-hidden="true"><span>{number}</span></div><div className="club-gallery-copy"><span>COMING SOON</span><h3>{title}</h3><p>{description}</p></div></article>)}</div>
    </section>
    <section className="club-experience" aria-labelledby="club-experience-title">
      <div className="club-experience-art" aria-hidden="true"><div className="club-orbit"/><span>THE CLUB<br/>EXPERIENCE</span></div>
      <div className="club-experience-copy"><span className="club-eyebrow">BEHIND THE DOOR</span><h2 id="club-experience-title">A world beyond<br/>the ordinary.</h2><p>Independent creators, original digital work and a community built around membership.</p><div className="club-steps">{features.map(([number,title,description])=><div key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></div>
    </section>
    <section id="club-membership" className="club-access club-membership-dark" aria-labelledby="club-access-title"><div><span className="club-eyebrow">THE DIGITAL KEY</span><h2 id="club-access-title">Your NFT.<br/><em>Your access.</em></h2><p>A planned membership pass for verified adults. Private content will require separate authorization; NFT ownership alone does not guarantee privacy or establish age.</p><span className="club-note">Membership is not open. No purchases or minting are available.</span></div><div className="club-art" aria-label="Conceptual membership pass"><div className="club-pass"><div className="club-pass-top"><img src="/sicrety-mark.webp" alt=""/><span>MEMBERS ONLY</span></div><div className="club-pass-title">SICRETY<br/><strong>CLUB</strong></div><div className="club-pass-bottom"><span>NFT MEMBERSHIP</span><span>CONCEPT</span></div></div></div></section>
    <section className="club-creator-call" aria-labelledby="club-creator-title"><div><span className="club-eyebrow">FOR CREATORS</span><h2 id="club-creator-title">Make it yours.</h2><p>Your creativity. Your identity. Your community. Creator onboarding is planned for a future release.</p></div><span className="club-quiet-label">COMING SOON</span></section>
    <footer className="club-local-footer"><span> SICRETY CLUB · 18+ · PRE-LAUNCH</span><Link to="/">Explore SICRETY ↗</Link></footer>
  </main>
}
