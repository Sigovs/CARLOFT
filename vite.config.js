import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { brand } from './src/data/brand.js'

/**
 * brand-meta — the document title and meta description come from
 * src/data/brand.js like every other brand string (audit P2 #6), so renaming
 * the business is a one-file change. index.html carries %BRAND_*% slots.
 */
const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function brandMeta() {
  const title = `${brand.wordmark} — ${brand.meta.title}`
  const slots = {
    '%BRAND_TITLE%': escapeHtml(title),
    '%BRAND_DESCRIPTION%': escapeHtml(brand.meta.description),
  }
  return {
    name: 'brand-meta',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => Object.entries(slots).reduce((out, [k, v]) => out.replaceAll(k, v), html),
    },
  }
}

// `vite build --mode pages` → GitHub Pages project site (https://sigovs.github.io/CARLOFT/).
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/CARLOFT/' : '/',
  plugins: [brandMeta(), react()],
  // Pages: index.html (V1), index_v2.html (V2, the client's mockup — frozen),
  // index_v2_2.html (V2.2, on top of V2 — published, frozen), index_v2_3.html (V2.3, on top of V2.2 — published, frozen), index_v5.html (V5, on top of V2.3; + inventory/vehicle_v5), index_v6.html (V6, on top of V5; + inventory/vehicle_v6 — published, frozen), index_v7.html (V7, on top of V6; + inventory/vehicle_v7 — approved, frozen), index_v8.html (V8, on top of V7; + inventory/vehicle/sell/classics/service/finance/about_v8), index_v3.html (V3, Clutch layout — frozen)
  // and index_v4.html (V4, a copy of V3 to iterate on).
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        v2: resolve(import.meta.dirname, 'index_v2.html'),
        v2_2: resolve(import.meta.dirname, 'index_v2_2.html'),
        v2_3: resolve(import.meta.dirname, 'index_v2_3.html'),
        v5: resolve(import.meta.dirname, 'index_v5.html'),
        v5_srp: resolve(import.meta.dirname, 'inventory_v5.html'),
        v5_vdp: resolve(import.meta.dirname, 'vehicle_v5.html'),
        v6: resolve(import.meta.dirname, 'index_v6.html'),
        v6_srp: resolve(import.meta.dirname, 'inventory_v6.html'),
        v6_vdp: resolve(import.meta.dirname, 'vehicle_v6.html'),
        v7: resolve(import.meta.dirname, 'index_v7.html'),
        v7_srp: resolve(import.meta.dirname, 'inventory_v7.html'),
        v7_vdp: resolve(import.meta.dirname, 'vehicle_v7.html'),
        v8: resolve(import.meta.dirname, 'index_v8.html'),
        v8_srp: resolve(import.meta.dirname, 'inventory_v8.html'),
        v8_vdp: resolve(import.meta.dirname, 'vehicle_v8.html'),
        v8_sell: resolve(import.meta.dirname, 'sell_v8.html'),
        v8_classics: resolve(import.meta.dirname, 'classics_v8.html'),
        v8_service: resolve(import.meta.dirname, 'service_v8.html'),
        v8_finance: resolve(import.meta.dirname, 'finance_v8.html'),
        v8_about: resolve(import.meta.dirname, 'about_v8.html'),
        v3: resolve(import.meta.dirname, 'index_v3.html'),
        v4: resolve(import.meta.dirname, 'index_v4.html'),
      },
    },
  },
}))
