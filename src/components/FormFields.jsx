import { sitePath } from '../utils/sitePath';
import { PrivacyLink } from './Privacy/Privacy';
import { useState } from 'react';
export const cleanName = s => s.replace(/[^\p{L}]/gu, '').slice(0, 60);
export function formatPhone(s) { let d=s.replace(/\D/g,''); if(s.startsWith('+7') || (d.length===11 && (d[0]==='7'||d[0]==='8'))) d=d.slice(1); d=d.slice(0,10); return '+7'+(d.length?' ('+d.slice(0,3):'')+(d.length>=3?')':'')+(d.length>3?' '+d.slice(3,6):'')+(d.length>6?'-'+d.slice(6,8):'')+(d.length>8?'-'+d.slice(8):''); }
export function NameField({value,onChange,...props}) {return <input {...props} name="name" maxLength={60} required autoComplete="given-name" aria-label="Ваше имя" pattern={String.raw`[\p{L}]+`} value={value} onChange={e=>onChange(cleanName(e.target.value))}/>;}
export function PhoneField({value,onChange,...props}) {return <input {...props} name="phone" maxLength={18} required type="tel" inputMode="tel" autoComplete="tel" aria-label="Телефон" pattern={String.raw`\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}`} placeholder="+7 (___) ___-__-__" value={value} onChange={e=>onChange(e.target.value ? formatPhone(e.target.value):'')} onFocus={()=>{if(!value)onChange('+7')}}/>;}
export { PrivacyLink } from './Privacy/Privacy'
export function Consent(){return <div className="privacy-consent"><label><input type="checkbox" required name="consent"/><span>Я даю <a className="privacy-link" href={sitePath('/consent/')} target="_blank" rel="noopener">согласие на обработку персональных данных</a> ООО «Независимость».</span></label><div><PrivacyLink>Политика обработки персональных данных</PrivacyLink></div></div>}
export function useContactFields(){const [name,setName]=useState('');const [phone,setPhone]=useState('');return {name,setName,phone,setPhone};}

export function CommentField({ multiline = false, ...props }) {
  const [value, setValue] = useState('');
  const Field = multiline ? 'textarea' : 'input';
  return <div className="limited-comment" style={{minWidth:0,width:"100%"}}><Field {...props} name="comment" required maxLength={2000} value={value} onChange={e=>setValue(e.target.value.slice(0,2000))} style={{width:"100%",boxSizing:"border-box"}}/><small style={{display:"block",textAlign:"right",fontSize:11,marginTop:3,opacity:.8}}>{value.length} / 2000</small></div>;
}

export function EmailField(){return <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Электронная почта" aria-label="Электронная почта"/>;}
export function MailStatus({status}){return status.message ? <div role="status" aria-live="polite" style={{gridColumn:"1 / -1",padding:12,borderRadius:8,background:status.success?"#e8f3ec":"#f3f6f8",color:"#101f29",fontSize:14}}>{status.message}</div>:null;}
