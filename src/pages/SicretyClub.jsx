import { Link } from 'react-router-dom'
import { useId } from 'react'
import './sicrety-club.css'

const categories = [
  ['01', 'Women', 'Independent voices and creative expression.', 'women'],
  ['02', 'Men', 'Distinct perspectives and original work.', 'men'],
  ['03', 'Trans Creators', 'Creative voices and individual perspectives.', 'trans'],
  ['04', 'Non-binary', 'Expression beyond traditional categories.', 'nonbinary'],
  ['05', 'Couples', 'Shared stories and creative collaborations.', 'couples'],
  ['06', 'All Creators', 'Every identity is welcome. Discover the full community.', 'all'],
]
const experiences = [
  ['01', 'Creator spaces', 'Discover independent creators and their original digital work.'],
  ['02', 'Live experiences', 'Planned live broadcasts and community events.'],
  ['03', 'Member content', 'A planned collection of authorized member-only digital releases.'],
  ['04', 'Creator NFTs', 'Original digital collectibles created by participating artists.'],
  ['05', 'Digital marketplace', 'A future marketplace for authorized digital collectibles.'],
  ['06', 'Creator studio', 'Planned tools for publishing and managing creative work.'],
]
const participants = [
  ['01', 'Independent creators', 'Original creative work and member communities.'],
  ['02', 'Studios & producers', 'Authorized productions and creative collaborations.'],
  ['03', 'Nightclubs & lounges', 'Venue information and lawful entertainment programs.'],
  ['04', 'Events & brands', 'Cultural events, performances and digital collections.'],
]
const passes = [
  ['Member', 'Private club membership'], ['Creator', 'Creative community membership'],
  ['Business', 'Business membership'], ['Venue', 'Venue membership'],
  ['Studio', 'Production community membership'], ['Collector', 'Digital collection membership'],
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
        <p>All identities. All expressions. One exclusive club. A private adult members’ club with creative communities, digital collectibles and exclusive experiences.</p>
        <div className="club-actions"><a href="#club-discover" className="club-primary">Discover the Club <span aria-hidden="true">↗</span></a><a href="#club-membership" className="club-secondary">NFT membership</a></div>
        <span className="club-note">18+ concept · Membership is not yet available</span>
      </div>
      <div className="club-editorial-art" aria-hidden="true"><span className="club-art-monogram">S</span><span className="club-art-caption">SICRETY / THE PRIVATE EDITION</span></div>
    </section>
    <section id="club-discover" className="club-membership" aria-labelledby="club-discover-title">
      <div className="club-section-heading"><span className="club-eyebrow">THE CREATOR EDIT</span><h2 id="club-discover-title">Discover exclusive creators.</h2><p>All adult identities and orientations are welcome. Categories are optional, self-described and may overlap. No profiles are live yet.</p></div>
      <div className="club-gallery">{categories.map(([number,title,description,key])=><article className={`club-gallery-card club-gallery-${key}`} key={key}><div className="club-gallery-art" aria-hidden="true"><span>{number}</span></div><div className="club-gallery-copy"><span>COMING SOON</span><h3>{title}</h3><p>{description}</p></div></article>)}</div>
    </section>
    <section className="club-experience" aria-labelledby="club-experience-title">
      <div className="club-experience-art" aria-hidden="true"><div className="club-orbit"/><span>THE CLUB<br/>EXPERIENCE</span></div>
      <div className="club-experience-copy"><span className="club-eyebrow">BEHIND THE DOOR</span><h2 id="club-experience-title">A world beyond<br/>the ordinary.</h2><p>A private club, not a public social network. Planned member features include profiles, follows, posts, reactions and community conversations.</p><div className="club-steps">{features.map(([number,title,description])=><div key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></div>
    </section>
    <section className="club-membership club-experience-catalog" aria-labelledby="club-catalog-title">
      <div className="club-section-heading"><span className="club-eyebrow">THE NEXT CHAPTER</span><h2 id="club-catalog-title">One club. More possibilities.</h2><p>Explore the planned digital experience. All services are in development.</p></div>
      <div className="club-features">{experiences.map(([number,title,description])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p><small>PLANNED</small></article>)}</div>
    </section>
    <section className="club-membership club-ecosystem" aria-labelledby="club-ecosystem-title">
      <div className="club-section-heading"><span className="club-eyebrow">THE CLUB COMMUNITY</span><h2 id="club-ecosystem-title">Different worlds. One club.</h2><p>Planned spaces for adults, creative teams, businesses and lawful entertainment venues. Participation and publishing require verification and consent.</p></div>
      <div className="club-participant-grid">{participants.map(([number,title,description])=><article key={number}><span>{number} / COMMUNITY</span><h3>{title}</h3><p>{description}</p><small>IN DEVELOPMENT</small></article>)}</div>
      <div className="club-community-note"><h3>Create. Connect. Own. Belong.</h3><p>Planned club features include individual and business pages, followers, community updates, live creative broadcasts and original digital collectibles. Venue pages may present authorized images, consenting teams and lawful events. No booking or paid sexual service listings are offered.</p></div>
    </section>
    <section id="club-membership" className="club-access club-membership-dark" aria-labelledby="club-access-title"><div><span className="club-eyebrow">THE DIGITAL KEY</span><h2 id="club-access-title">Your NFT.<br/><em>Your access.</em></h2><p>A planned membership pass for verified adults. Private content will require separate authorization; NFT ownership alone does not guarantee privacy or establish age.</p><span className="club-note">Membership is not open. No purchases or minting are available.</span></div><div className="club-art" aria-label="Conceptual membership pass"><div className="club-pass"><div className="club-pass-top"><img src="/sicrety-mark.webp" alt=""/><span>MEMBERS ONLY</span></div><div className="club-pass-title">SICRETY<br/><strong>CLUB</strong></div><div className="club-pass-bottom"><span>NFT MEMBERSHIP</span><span>CONCEPT</span></div></div></div></section>
    <section className="club-membership club-pass-section" aria-labelledby="club-pass-types-title">
      <div className="club-section-heading"><span className="club-eyebrow">MEMBERSHIP CONCEPT</span><h2 id="club-pass-types-title">A pass for every purpose.</h2><p>Proposed NFT membership categories. Ownership and active membership periods are separate concepts; access also requires verified adult eligibility.</p></div>
      <div className="club-pass-grid">{passes.map(([title,description],i)=><article key={title}><div><span>SICRETY CLUB</span><span>0{i+1}</span></div><h3>{title} Pass</h3><p>{description}</p><small>CONCEPT · NOT FOR SALE</small></article>)}</div>
      <div className="club-membership-details"><article><h3>Renewable membership</h3><p>Proposed renewal periods: 7, 30, 90, 180 or 365 days. Durations, eligibility and terms are not final.</p></article><article><h3>SICRETY Boost</h3><p>Proposed, clearly labelled sponsored visibility for eligible non-explicit creative work and lawful events. No paid ranking in EROS consensus.</p></article><article><h3>Digital economy</h3><p>Planned SICY and USDX support for eligible digital collectibles and membership. No guaranteed earnings, sales or payments are available.</p></article></div>
    </section>
    <section className="club-membership club-utility" aria-labelledby="club-utility-title">
      <div className="club-section-heading"><span className="club-eyebrow">DIGITAL OWNERSHIP</span><h2 id="club-utility-title">More than a collectible.</h2><p>Three planned NFT categories, each with a distinct purpose. No collections are available for purchase yet.</p></div>
      <div className="club-utility-grid">
        {[
          ['01', 'Membership NFT', 'Renewable club membership for verified adults.', 'ACCESS'],
          ['02', 'Creator NFT', 'Original, authorized non-explicit art and digital collectibles from participating creative teams.', 'COLLECT'],
          ['03', 'Utility NFT', 'Proposed perks for eligible merchandise, digital art and lawful cultural events.', 'BENEFITS'],
        ].map(([number,title,description,label])=><article key={number}><div className="club-utility-card"><img src="/sicrety-mark.webp" alt=""/><span>{number} / {label}</span><strong>{title}</strong><small>CONCEPT · NOT FOR SALE</small></div><p>{description}</p></article>)}
      </div>
      <div className="club-utility-perks"><h3>Collect. Discover. Belong.</h3><p>Illustrative perks include merchandise discounts, early access to digital art releases and tickets to lawful cultural events. Terms, eligibility and availability will be defined before launch. No entitlement to personal or sexual services is offered.</p></div>
    </section>
    <section className="club-creator-call" aria-labelledby="club-creator-title"><div><span className="club-eyebrow">FOR CREATORS</span><h2 id="club-creator-title">Make it yours.</h2><p>Your creativity. Your identity. Your community. Creator onboarding is planned for a future release.</p></div><span className="club-quiet-label">COMING SOON</span></section>
    <section className="club-trust" aria-labelledby="club-trust-title"><div><span className="club-eyebrow">BUILT AROUND RESPECT</span><h2 id="club-trust-title">Privacy. Consent. Inclusion.</h2><p>Future membership will require adult eligibility and consent safeguards. Privacy controls, reporting and moderation must be in place before member services open.</p></div><div className="club-trust-tags"><span>18+ only</span><span>Self-described identities</span><span>Consent-first</span><span>Pre-launch</span></div></section>
    <footer className="club-local-footer"><span> SICRETY CLUB · 18+ · PRE-LAUNCH</span><Link to="/">Explore SICRETY ↗</Link></footer>
  </main>
}
