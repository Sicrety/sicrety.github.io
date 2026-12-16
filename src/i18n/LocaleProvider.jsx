import {createContext,useContext,useEffect,useState} from 'react'
import {readPreferences,persistPreferences,normalizeLocale,normalizeZone,translate,hasTranslation} from './locale.mjs'
import generated from './auto-generated.json';
import {validProtected} from './catalog-validation.mjs';
const Context=createContext(null)
function storage(){try{return window.localStorage}catch{return undefined}}
export function LocaleProvider({children}){
 const [prefs,setPrefs]=useState(()=>readPreferences(storage(),navigator.language,Intl.DateTimeFormat().resolvedOptions().timeZone))
 useEffect(()=>{document.documentElement.lang=prefs.locale;document.documentElement.dir=prefs.locale==='ar'?'rtl':'ltr';persistPreferences(storage(),prefs)},[prefs])
 const setLocale=locale=>setPrefs(p=>({...p,locale:normalizeLocale(locale)}))
 const setTimeZone=zone=>{const timeZone=normalizeZone(zone);if(timeZone)setPrefs(p=>({...p,timeZone}))}
 return <Context.Provider value={{...prefs,setLocale,setTimeZone,t:key=>{if(typeof key!=='string'||prefs.locale==='en')return key;const known=translate(prefs.locale,key);return hasTranslation(prefs.locale,key)?known:(Object.hasOwn(generated[prefs.locale]??{},key)&&validProtected(key,generated[prefs.locale][key])?generated[prefs.locale][key]:key)}}}>{children}</Context.Provider>
}
export function useLocale(){return useContext(Context)}
