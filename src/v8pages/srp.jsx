import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter-tight/wght.css'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/archivo/wdth.css'
import Srp from '../components/v6/Srp.jsx'
import Collection from '../components/v8/InventoryViews.jsx'
import '../styles/index.css'
import '../styles/motion.css'

/* V8 — inventory_v8.html: the V6 SRP (All), or ?view=featured | sold (Alex, 2026-12-16). */
const view = new URLSearchParams(window.location.search).get('view')
createRoot(document.getElementById('root')).render(
  <StrictMode>{view === 'featured' || view === 'sold' ? <Collection view={view} /> : <Srp />}</StrictMode>,
)
