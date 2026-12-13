import React from 'react'
export const saleNetworks = ['Ethereum','BNB Smart Chain','Polygon']
export const saleAssets = ['USDT','USDC']
export function PaymentMark({name}) {
 const art = {
  Ethereum: <><circle cx="16" cy="16" r="16" fill="#EEF0FA"/><path fill="#627EEA" d="M16 3 8 16l8 5 8-5z"/><path fill="#394B9B" d="M16 3v18l8-5z"/><path fill="#627EEA" d="m8 18 8 11 8-11-8 5z"/></>,
  'BNB Smart Chain': <><circle cx="16" cy="16" r="16" fill="#F0B90B"/><g fill="white"><path d="m16 5 7 7-3 3-4-4-4 4-3-3zM16 27l-7-7 3-3 4 4 4-4 3 3z"/><path d="m5 16 3-3 3 3-3 3zm16 0 3-3 3 3-3 3zm-8 0 3-3 3 3-3 3z"/></g></>,
  Polygon: <><circle cx="16" cy="16" r="16" fill="#8247E5"/><path d="m13 12-4-2.4-5 3v6l5 3 5-3v-5l9-5 5 3v6l-5 3-4-2.4" fill="none" stroke="white" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/></>,
  USDT: <><circle cx="16" cy="16" r="16" fill="#26A17B"/><path fill="white" d="M8 7h16v4h-6v15h-4V11H8z"/><ellipse cx="16" cy="15" rx="11" ry="3" stroke="white" strokeWidth="1.5" fill="none"/></>,
  USDC: <><circle cx="16" cy="16" r="16" fill="#2775CA"/><path d="M9 6a12 12 0 0 0 0 20M23 6a12 12 0 0 1 0 20M16 7v3m0 12v3m5-12c-1-4-10-4-10 1 0 4 10 1 10 6 0 4-9 5-10 0" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/></>
 }
 return <svg className="sale-payment-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">{art[name]}</svg>
}
export function PaymentChips({names,value,onChange,label}) {
 return <div className="sale-payment-chips" role="group" aria-label={label}>{names.map(name=>onChange?<button key={name} type="button" className="sale-payment-chip" aria-pressed={value===name} onClick={()=>onChange(name)}><PaymentMark name={name}/><span>{name}</span></button>:<span key={name} className="sale-payment-chip"><PaymentMark name={name}/><span>{name}</span></span>)}</div>
}
