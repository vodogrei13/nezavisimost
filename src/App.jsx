import FloatingContact from './components/FloatingContact/FloatingContact'
import { CookieNotice } from './components/Privacy/Privacy'
import { lazy, Suspense } from "react"
import './App.css'
const ConsentPage = lazy(() => import('./components/Privacy/ConsentPage'))
const PrivacyPage = lazy(() => import('./components/Privacy/Privacy'))
const About = lazy(() => import('./pages/About/About'))
import Home from './pages/Home/Home'
const Services = lazy(() => import('./pages/Services/Services'))
const MachineDetail = lazy(() => import('./pages/Services/MachineDetail'))
import { machines } from './data/equipment'
const Contacts = lazy(() => import('./pages/Contacts/Contacts'))
const Gallery = lazy(() => import('./pages/Gallery/Gallery'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

function Page() {
  const pathname = window.location.pathname
  const relativePath = base && (pathname === base || pathname.startsWith(base + '/'))
    ? pathname.slice(base.length) || '/'
    : pathname
  const path = relativePath.replace(/\/+$/, '') || '/'

  if (path === '/consent') return <ConsentPage />
  if (path === '/privacy') return <PrivacyPage />
  if (path === '/about') return <About />
  if (path === '/gallery') return <Gallery />
  if (path.startsWith('/services/')) {
    const slug = path.split('/')[2]
    return machines.some(machine => machine.slug === slug)
      ? <MachineDetail slug={slug} />
      : <NotFound />
  }
  if (path === '/services') return <Services />
  if (path === '/contacts') return <Contacts />
  if (path === '/') return <Home />
  return <NotFound />
}

export default function App() {
  return <Suspense fallback={<div role="status" style={{padding: 32}}>Загрузка страницы…</div>}><Page /><CookieNotice /><FloatingContact /></Suspense>
}