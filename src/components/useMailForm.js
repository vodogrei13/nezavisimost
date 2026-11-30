import { useState, useRef } from 'react';
export function useMailForm(kind, machine = '') {
  const [status, setStatus] = useState({pending:false, success:false, message:''});
  const busy = useRef(false);
  async function submit(e) {
    e.preventDefault();
    if (busy.current || status.success) return;
    const endpoint = import.meta.env.VITE_REQUEST_ENDPOINT;
    if (!endpoint) { setStatus({pending:false,success:false,message:'Отправка пока не настроена. Позвоните нам: +7 999 799 38 83.'}); return; }
    const data = Object.fromEntries(new FormData(e.currentTarget));
    busy.current = true;
    setStatus({pending:true,success:false,message:'Отправляем заявку…'});
    try {
      const response = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,kind,machine}),signal:AbortSignal.timeout(25000)});
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || 'Не удалось отправить заявку.');
      setStatus({pending:false,success:true,message:["hero_estimate", "region_estimate"].includes(kind) ? "Спасибо! Ваша заявка принята. Наш специалист свяжется с вами по телефону." : result.confirmation ? 'Спасибо! Ваша заявка принята. Подтверждение отправлено на вашу почту.' : 'Спасибо! Ваша заявка принята. Не удалось отправить письмо-подтверждение. Повторно отправлять заявку не нужно.'});
    } catch(error) {setStatus({pending:false,success:false,message:'Не удалось подтвердить отправку. '+(error.name==='TimeoutError'?'Проверьте связь. ': '')+'Свяжитесь с нами по телефону +7 999 799 38 83.'});}
    finally {busy.current=false;}
  }
  return {status,submit};
}
