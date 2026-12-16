import { useCallback, useEffect, useId, useRef, useState } from 'react'
import Icon from '../Icon.jsx'
import { VIEWS } from '../../data/v8/views.js'
import { featuredStock, live, soldStock } from '../../data/v5/stock.js'
import { PAGE } from '../../data/version.js'

/**
 * V8 — the Inventory dropdown (Alex, 2026-12-16: "design the dropdowns: Inventory →
 * Featured, Sold"). A disclosure, not an ARIA menu: "Inventory" is a button that opens
 * a graphite plate of three links — All inventory · Featured · Sold — each with a car
 * from that set and its count. Opens on hover (with a short grace so the pointer can
 * cross the gap), on click / Enter / Space; Escape or leaving it closes and gives focus
 * back. The links are ordinary links: keyboard Tab walks them.
 */
const THUMB = {
  all: live.find((v) => v.id === 'porsche-911-gt3-2024') || live[0],
  featured: featuredStock.find((v) => v.id === 'porsche-911-sport-classic-2023') || featuredStock[0],
  sold: soldStock.find((v) => v.id === 'porsche-918-spyder-2015') || soldStock[0],
}

/** which view this page is: the SRP is "all" unless ?view= says otherwise */
function currentView() {
  if (PAGE !== 'srp') return null
  const v = new URLSearchParams(window.location.search).get('view')
  return v === 'featured' || v === 'sold' ? v : 'all'
}

export default function InventoryMenu() {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const btn = useRef(null)
  const timer = useRef(0)
  const id = useId()
  const here = currentView()

  const show = useCallback(() => {
    clearTimeout(timer.current)
    setOpen(true)
  }, [])
  const hideSoon = useCallback(() => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(false), 160)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      btn.current?.focus()
    }
    const onDown = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  // hover opens only where there is a hovering pointer; touch uses the tap
  const hover = (fn) => (e) => {
    if (e.pointerType === 'mouse') fn()
  }

  return (
    <div
      className="drop"
      ref={root}
      data-open={open || undefined}
      onPointerEnter={hover(show)}
      onPointerLeave={hover(hideSoon)}
      onBlur={(e) => {
        if (!root.current?.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={btn}
        type="button"
        className="header__link drop__btn"
        aria-expanded={open}
        aria-controls={id}
        aria-current={here ? 'page' : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        Inventory
        <Icon name="chevron-down" className="drop__chev icon--static" />
      </button>

      <div className="drop__panel" id={id}>
        <ul className="drop__list">
          {VIEWS.map((v) => {
            const car = THUMB[v.key]
            const p = car?.photos[0]
            return (
              <li key={v.key}>
                <a className="drop__item" href={v.href} aria-current={here === v.key ? 'page' : undefined} onClick={() => setOpen(false)}>
                  <span className="drop__thumb" aria-hidden="true">
                    {p ? <img src={p.src} alt="" width="960" height="640" loading="lazy" decoding="async" /> : null}
                  </span>
                  <span className="drop__text">
                    <span className="drop__label">{v.label}</span>
                    <span className="drop__meta tabular">
                      {v.count} {v.unit}
                    </span>
                  </span>
                  <Icon name="arrow-right" className="drop__arrow icon--static" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
