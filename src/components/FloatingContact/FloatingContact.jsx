import { useEffect, useRef, useState } from 'react'
import RequestForm from '../RequestForm/RequestForm'
import './FloatingContact.css'

function Icon({ name }) {
  const paths = { up: <><path d="m6 15 6-6 6 6"/></>, close: <path d="m6 6 12 12M18 6 6 18"/>, chat: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4a8.5 8.5 0 1 1 15-4.5Z"/>, send: <><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="m22 2-11 11"/></>, phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5l3 .7a2 2 0 0 1 1.7 2Z"/> }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
export default function FloatingContact() {
  const [open,setOpen] = useState(false)
  const [scrolled,setScrolled] = useState(false)
  const [offset,setOffset] = useState(0)
  const root = useRef(null), dialog = useRef(null), trigger = useRef(null)
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 400)
    scroll(); window.addEventListener('scroll',scroll,{passive:true})
    const outside = e => { if (!root.current?.contains(e.target)) setOpen(false) }
    const escape = e => { if(e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown',outside); document.addEventListener('keydown',escape)
    const resize = () => { const cookie=document.querySelector('.nz-cookie'); setOffset(cookie && cookie.getClientRects().length ? Math.max(0,window.innerHeight-cookie.getBoundingClientRect().top) : 0) }
    const ro = new ResizeObserver(resize)
    let observed = null
    const sync = () => { const cookie=document.querySelector('.nz-cookie'); if(cookie!==observed){if(observed)ro.unobserve(observed);if(cookie)ro.observe(cookie);observed=cookie} resize() }
    const mo = new MutationObserver(sync); mo.observe(document.body,{childList:true,subtree:true}); window.addEventListener('resize',resize); sync()
    return () => {window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);ro.disconnect();mo.disconnect()}
  },[])
  const request = () => {setOpen(false);dialog.current?.showModal()}
  return <>
    <aside ref={root} className="nz-floating" style={{'--nz-cookie-offset':`${offset}px`}} aria-label="Быстрые действия">
      {scrolled && <button className="nz-float-up" type="button" aria-label="Вернуться наверх" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}><Icon name="up"/></button>}
      {open && <div className="nz-float-menu" id="nz-float-menu">
        <button type="button" className="nz-float-request" onClick={request}><Icon name="send"/>Отправить заявку</button>
        <a href="https://web.max.ru/119096413" target="_blank" rel="noopener noreferrer"><img src={`${import.meta.env.BASE_URL}icons/max.svg`} alt="" onError={e=>e.currentTarget.hidden=true}/>MAX</a>
        <a href="tel:+79997993883"><Icon name="phone"/>Звонок</a>
      </div>}
      <button ref={trigger} type="button" className="nz-float-toggle" aria-expanded={open} aria-controls={open?'nz-float-menu':undefined} onClick={()=>setOpen(v=>!v)}><Icon name={open?'close':'chat'}/>Обратная связь</button>
    </aside>
    <dialog ref={dialog} className="nz-float-dialog" aria-label="Оставить заявку" onClose={()=>trigger.current?.focus()} onClick={e=>{if(e.target===e.currentTarget)dialog.current.close()}}>
      <div className="nz-float-dialog-body"><button type="button" className="nz-float-close" aria-label="Закрыть" onClick={()=>dialog.current.close()}><Icon name="close"/></button><RequestForm hero /></div>
    </dialog>
  </>
}
