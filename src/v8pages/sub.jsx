import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter-tight/wght.css'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/archivo/wdth.css'
import { AboutPage, ClassicsPage, FinancePage, SellPage, ServicePage } from '../components/v8/pages.jsx'
import { PAGE } from '../data/version.js'
import '../styles/index.css'
import '../styles/motion.css'

/* V8 — the section pages: sell/classics/service/finance/about_v8.html, picked by <html data-page> (Alex, 2026-12-16). */
const Page = { sell: SellPage, classics: ClassicsPage, service: ServicePage, finance: FinancePage, about: AboutPage }[PAGE] || AboutPage
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
