import protection from './protection-pattern.json' with {type:'json'};
const tokens=value=>[...value.matchAll(new RegExp(protection.pattern,'gi'))].map(m=>m[0]).sort();
export function validProtected(key,value){if(typeof value!=='string'||!value.trim())return false;const a=tokens(key),b=tokens(value);return a.length===b.length&&a.every((v,i)=>v===b[i]);}
export function renderTemplate(key,values){return key.replace(/\{\{(\d+)\}\}/g,(_,i)=>String(values[Number(i)]));}
