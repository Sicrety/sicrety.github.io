import { Link } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, BookOpen, Braces, CheckCircle2, Code2,
  Cpu, Database, Factory, FileCheck2, FlaskConical, GitBranch, Globe2,
  Layers3, Link2, Network, Repeat2, Rocket, ShieldCheck, TerminalSquare, Wallet, Waves,
} from 'lucide-react'
import { NETWORKS } from '../config/networks'
import { usePlatformNetwork } from '../hooks/usePlatformNetwork'
import PlatformNetworkSwitch from '../components/PlatformNetworkSwitch'
import RabbitSwapPanel from '../components/RabbitSwapPanel'

const paths = [
  ['01', Wallet, 'Use SICRETY', 'Connect a wallet, add Testnet and reach official network services.', '/testnet'],
  ['02', Cpu, 'Mine SICRETY', 'Produce valid work and enter EROS when protocol rules make the wallet eligible.', '/mining'],
  ['03', Database, 'Run SICRETY', 'Join P2P and operate independent node or RPC infrastructure.', '/nodes'],
  ['04', Code2, 'Build on SICRETY', 'Use EVM, JSON-RPC and familiar Ethereum developer tooling.', '/developers'],
]

const verifyRows = [
  [BookOpen, 'Protocol & network docs', 'Network configuration, EROS, wallets and operator references.', '/docs', false],
  [Code2, 'Official GitHub', 'Source code, project history and public repositories.', 'https://github.com/Sicrety', true],
  [ShieldCheck, 'Security center', 'Official domains, wallet safety and verification guidance.', '/security', false],
  [FileCheck2, 'Release center', 'Verified Windows and Linux SICRETY Core packages with published SHA-256 hashes.', '/releases', false],
]

export default function Home({ walletState, walletProvider, onConnect, onAddNetwork, toast }) {
  const testnet = NETWORKS.testnet
  const {
    platformNetwork,
    setPlatformNetwork,
  } = usePlatformNetwork()

  return (
    <main className="home-page-v13">
      <section className="home-v2-hero">
        <div className="shell home-v2-hero-grid">
          <div className="home-v2-copy">
            <div className="hero-eyebrow"><i /> SICRETY CHAIN · EVM LAYER 1 · EROS CONSENSUS</div>
            <h1>Privacy is <em>Freedom.</em></h1>
            <p>SICRETY is a permissionless EVM Layer 1 powered by <strong>EROS Consensus</strong>. Built for fair participation and native verifiable randomness.</p>
            <div className="home-v2-manifesto"><span>One wallet</span><i /><span>One fair chance</span></div>
            <div className="hero-ctas">
              <Link className="button primary" to="/testnet">Enter Testnet <ArrowRight size={16} /></Link>
              <Link className="button secondary" to="/platform">Open Platform <ArrowRight size={16} /></Link>
              <Link className="button ghost home-v12-text-link" to="/lcq">Explore EROS <ArrowRight size={14} /></Link>
            </div>
            <div className="home-v2-facts">
              <div><span>TESTNET</span><strong>TBA</strong><small>FIRST PUBLIC NETWORK</small></div>
              <div><span>CONSENSUS</span><strong>EROS</strong><small>EROS CONSENSUS</small></div>
              <div><span>EXECUTION</span><strong>EVM</strong><small>FAMILIAR TOOLING</small></div>
              <div><span>REWARD</span><strong>100%</strong><small>BLOCK PRODUCER</small></div>
            </div>
            <div className="sicrety-compatibility"><Link2 size={30} aria-hidden="true"/><div><small>Compatibility</small><strong>EVM &amp; Solana</strong><span>Native VRF · cross-chain verification roadmap</span></div></div>
          </div>
        </div>
      </section>

      <section className="home-v2-network-strip">
        <div className="shell">
          <div><span>SICRETY TESTNET</span><strong>Chain ID TBA</strong></div>
          <i />
          <div><span>SICRETY MAINNET</span><strong>Chain ID TBA</strong></div>
          <i />
          <div><span>BLOCK TARGET</span><strong>~5 seconds</strong></div>
          <i />
          <div><span>NETWORK MODEL</span><strong>Permissionless P2P</strong></div>
        </div>
      </section>

      <section className="home-platform-final home-platform-swap-only">
        <div className="shell">

          <div className="home-platform-final-head">
            <div>
              <span className="section-kicker">
                SICRETY PLATFORM
              </span>

              <h2>
                One network. One official application layer.
              </h2>
            </div>

            <div className="home-platform-final-intro">
              <p>
                Wallet-connected network utilities in one coherent
                product surface. The same official Swap interface is
                available here and inside SICRETY Platform.
              </p>

              <Link className="button primary" to="/platform">
                Explore Platform <span>→</span>
              </Link>
            </div>
          </div>

          <div className="home-platform-swap-stage">

            <div className="home-platform-swap-network">
              <span>APPLICATION NETWORK</span>

              <PlatformNetworkSwitch
                value={platformNetwork}
                onChange={setPlatformNetwork}
              />
            </div>

            <RabbitSwapPanel
              networkKey={platformNetwork}
              walletState={walletState}
              walletProvider={walletProvider}
              onConnect={onConnect}
              onSwitchNetwork={onAddNetwork}
              toast={toast}
              variant="home"
            />

          </div>

        </div>
      </section>

      <section className="home-v2-manifesto-section">
        <div className="shell home-v2-manifesto-grid">
          <div className="home-v2-manifesto-copy">
            <span className="section-kicker">WHY SICRETY</span>
            <h2>No permanent producer class.</h2>
            <p>SICRETY separates a persistent equal consensus seat from permanent control of block production. Admission establishes eligibility; EROS coordinates block production.</p>
            <Link className="inline-link" to="/lcq">Understand EROS <ArrowRight size={15} /></Link>
          </div>
          <div className="participation-map" aria-label="SICRETY participation model">
            <div className="participation-wallets">
              <div><span>01</span><small>WALLET</small></div>
              <div><span>02</span><small>WALLET</small></div>
              <div className="active"><span>03</span><small>WALLET</small></div>
              <div><span>04</span><small>WALLET</small></div>
              <div><span>05</span><small>WALLET</small></div>
            </div>
            <div className="participation-flow">
              <div><GitBranch size={18} /><span>VALID WORK</span><strong>participation</strong></div>
              <b>→</b>
              <div className="accent"><Network size={18} /><span>EROS</span><strong>coordination</strong></div>
              <b>→</b>
              <div><Braces size={18} /><span>BLOCK</span><strong>production</strong></div>
            </div>
            <p>Every eligible participant enters the same protocol-defined coordination path.</p>
          </div>
        </div>
      </section>

      <section className="home-v2-lcq">
        <div className="shell">
          <div className="home-v2-lcq-head">
            <div><span className="section-kicker">EROS CONSENSUS</span><h2>One visible path from work to the next block.</h2></div>
            <p>SICRETY keeps the application surface familiar while making producer coordination explicit inside the protocol.</p>
          </div>

          <div className="consensus-path-v3" aria-label="SICRETY EROS consensus path">
            <article><span>01</span><small>WORK</small><h3>Valid work</h3><p>Accepted work opens the participation path.</p></article>
            <article><span>02</span><small>ELIGIBILITY</small><h3>Qualify</h3><p>Protocol state resolves who can enter coordination.</p></article>
            <article className="active"><span>03</span><small>EROS</small><h3>Resolve next</h3><p>EROS selects from eligible participants.</p></article>
            <article><span>04</span><small>PRODUCER</small><h3>Produce</h3><p>The selected wallet receives the next block opportunity.</p></article>
            <article><span>05</span><small>COMMITTEE</small><h3>Complete</h3><p>Protocol validation completes the block.</p></article>
          </div>

          <div className="home-v2-reward">
            <div className="home-v2-reward-copy"><span>BLOCK ECONOMICS</span><strong>One block. One producer reward.</strong><p>The block reward is allocated to the producer.</p></div>
            <div className="reward-meter" aria-label="100 percent producer reward">
              <div className="producer"><b>100%</b><span>PRODUCER</span></div>
              
            </div>
          </div>
          <Link className="inline-link light-link" to="/lcq">Deep dive into EROS <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="home-v2-paths">
        <div className="shell">
          <div className="home-v2-paths-head"><span className="section-kicker">START HERE</span><h2>Use. Mine. Operate. Build.</h2><p>Every visitor should reach the right SICRETY workflow in one clear step.</p></div>
          <div className="path-rows">
            {paths.map(([number, Icon, title, text, to]) => (
              <Link to={to} key={number}>
                <span>{number}</span><div className="path-row-icon"><Icon size={21} /></div><h3>{title}</h3><p>{text}</p><ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-v2-testnet">
        <div className="shell home-v2-testnet-grid">
          <div className="testnet-number"><span>FIRST PUBLIC NETWORK</span><strong>TBA</strong><small>SICRETY TESTNET</small></div>
          <div className="testnet-copy"><span className="section-kicker">PUBLIC TESTNET · COMING SOON</span><h2>Connect, build, run a node and mine.</h2><p>Public RPC, explorer, downloads and faucet will be enabled after testnet validation.</p><div className="hero-ctas"><Link className="button primary" to="/testnet">Testnet hub <ArrowRight size={15} /></Link><button className="button secondary" disabled>Add Testnet</button></div></div>
          <div className="testnet-status-table">
            <div><Wallet size={17} /><span>Wallet connection</span><b >PENDING</b></div>
            <div><Network size={17} /><span>Chain configuration</span><b className="ready">TBA</b></div>
            <div><TerminalSquare size={17} /><span>Official RPC</span><b>{testnet.publicRpcReady ? 'LIVE' : 'RESERVED'}</b></div>
            <div><Globe2 size={17} /><span>Explorer</span><b>{testnet.publicExplorerReady ? 'LIVE' : 'RESERVED'}</b></div>
            <div><FlaskConical size={17} /><span>Faucet</span><b >PENDING</b></div>
            <div><Cpu size={17} /><span>SICRETY Core downloads</span><b>PENDING</b></div>
          </div>
        </div>
      </section>

      <section className="home-v2-verify">
        <div className="shell home-v2-verify-grid">
          <div><span className="section-kicker">TRUST MODEL</span><h2>Verify, don’t trust.</h2><p>Source, documentation, security guidance and releases belong under one official domain and should be independently verifiable.</p></div>
          <div className="verify-rows">
            {verifyRows.map(([Icon, title, text, to, external]) => (
              external ? (
                <a href={to} target="_blank" rel="noreferrer" key={title}><Icon size={19} /><span><b>{title}</b><small>{text}</small></span><ArrowUpRight size={16} /></a>
              ) : (
                <Link to={to} key={title}><Icon size={19} /><span><b>{title}</b><small>{text}</small></span><ArrowRight size={16} /></Link>
              )
            ))}
          </div>
        </div>
      </section>

      <section className="final-banner">
        <div className="shell final-banner-inner">
          <div><img src="/sicrety-mark.webp" alt="SICRETY Chain" /><span>SICRETY CHAIN</span></div>
          <h2>One wallet. <em>One fair chance.</em></h2>
          <p>Join the public Testnet, verify the network and follow the path to Mainnet.</p>
          <div className="hero-ctas"><button className="button light" disabled>Add SICRETY Testnet</button><Link className="button dark-outline" to="/platform">Explore Platform <ArrowRight size={15} /></Link></div>
        </div>
      </section>
    </main>
  )
}
