import { Link } from 'react-router-dom'
import { ArrowUpRight, Droplets, Gem, ShieldCheck } from 'lucide-react'
import '../pages/sicy-sale.css'
import GenesisSaleProgress from './GenesisSaleProgress'
import { PaymentMark, PaymentChips, saleNetworks, saleAssets } from './SalePaymentMarks'
export default function SicySaleBanner({compact=false}){
 if(compact) return <section className="sicy-home-sale" aria-label="Planned SICY Genesis Sale">
  <div className="sicy-home-sale-brand"><img src="/sicrety-mark.webp" alt="" width="42" height="42"/><div><span className="sicy-home-sale-kicker">MAINNET · COMING SOON</span><h2>SICY Genesis Sale</h2></div></div>
  <div className="sicy-home-sale-facts"><div><small>Sale allocation</small><strong>2,000,000 SICY</strong></div><div><small>Genesis price</small><strong>0.30 BSC-USD</strong></div><div><small>Proceeds for liquidity</small><strong>100%</strong></div></div>
  <div className="sicy-home-sale-payments"><small>BSC-USD (USDT) · BNB Smart Chain (BEP-20)</small><div className="sicy-home-sale-marks">{[...saleNetworks,...saleAssets].map(name=><span key={name} title={name} aria-label={name} role="img"><PaymentMark name={name}/></span>)}</div></div>
  <div className="sicy-home-sale-action"><Link to="/genesis-sale">Sale details <ArrowUpRight size={16}/></Link><small>Purchases not open</small></div>
  <div className="sicy-home-benefits"><div><span className="sicy-home-sale-kicker">ONE SALE · TWO BENEFITS</span><strong>One wallet, one benefit.</strong></div><Link to="/genesis-sale"><Gem size={19}/><span><strong>Club Membership NFT</strong><small>Member · Creator · Business</small></span></Link><Link to="/genesis-sale"><ShieldCheck size={19}/><span><strong>VRF Credit NFT</strong><small>5–30% service credits · Individual cap applies</small></span></Link></div>
  <GenesisSaleProgress compact/>
 </section>

 return <section className="sicy-sale-banner" aria-label="Planned SICY Genesis Sale"><div className="sicy-sale-icon"><Droplets size={32}/></div><div><span className="sicy-sale-kicker">MAINNET LIQUIDITY · PRE-LAUNCH</span><h2>SICY Genesis Sale</h2><p>2,000,000 SICY · 0.30 BSC-USD per SICY · 100% of proceeds planned for initial liquidity. Planned payments exclusively in Binance-Peg BSC-USD (USDT) on BNB Smart Chain (BEP-20). No purchases available.</p><div className="sale-banner-rails"><div><small>Payment network</small><PaymentChips names={saleNetworks} label="Payment network"/></div><div><small>Payment asset</small><PaymentChips names={saleAssets} label="Payment asset"/></div></div></div><Link className="sicy-sale-link" to="/genesis-sale">Genesis Sale details <ArrowUpRight size={17}/></Link></section>
}
