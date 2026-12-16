import { useEffect, useId, useRef, useState } from 'react'
import Header from '../Header.jsx'
import Footer from '../Footer.jsx'
import Icon from '../Icon.jsx'
import { Crumbs } from '../v5/StockPage.jsx'
import { brand } from '../../data/brand.js'
import { photoProps } from '../../data/photos.js'
import { HOME_URL } from '../../data/v5/stock.js'
import { parseHash, useHashRoute } from '../../hooks/useHashRoute.js'
import { usePageMotion } from '../../motion/usePageMotion.js'
import { initScroll, scrollToEl } from '../../motion/scroll.js'

/**
 * V8 section pages (Alex, 2026-12-16): Sell & Consign, Classics, Service, Finance,
 * About. One kit for all five, so they read as one site with the home page:
 *
 *   SubPage    the shell — the V5 header (solid from the start), graphite ground,
 *              the same footer (#contact), Lenis (DNA90), the home page's role motion
 *   PageHead   text | photo, the home sections' checkerboard as the page's first screen;
 *              the photo is the one the home section uses, so a click lands on what
 *              the visitor just saw. Enters on load (CSS, `backwards` fill only), not
 *              on scroll — it is in view from the first frame.
 *   Section    a content band on the same tokens; its roles bind like the home page's
 *   LeadCard   the VDP "Value your trade" card (graphite, light pools, grain): the
 *              promise left, the form plate right. A MOCKUP: it sends nothing and
 *              says so when submitted.
 */
export function SubPage({ title, children }) {
  const route = useHashRoute()
  const pageRef = useRef(null)
  useEffect(() => initScroll(), [])
  // arriving from another page at a plain #section (#paths, #visit, #finance-form…): the
  // browser's own jump is undone by the scroll layer's start, so land there once the page
  // has its height. Hashes with ?topic= are useHashRoute's.
  useEffect(() => {
    const { target, params } = parseHash()
    if (!target || params.toString()) return
    const t = setTimeout(() => {
      const el = document.getElementById(target)
      if (el) scrollToEl(el, { immediate: true })
    }, 120)
    return () => clearTimeout(t)
  }, [])
  useEffect(() => {
    document.title = `${title} — ${brand.wordmark}`
  }, [title])
  usePageMotion(pageRef)
  return (
    <div className="page page--sub" ref={pageRef}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="sub">
        {children}
      </main>
      <Footer route={route} />
    </div>
  )
}

export function PageHead({ crumb, eyebrow, lines, lead, photo, sizes = '(min-width: 1024px) 50vw, 100vw', frame, actions = [], children }) {
  // frame (desktop): { focus, zoom, origin } — where the half-screen crop sits on this photograph
  return (
    <section className="sub-head" aria-labelledby="sub-title">
      <div
        className="sub-head__media"
        style={frame && { '--head-focus': frame.focus, '--head-zoom': frame.zoom, '--head-origin': frame.origin, '--head-zoom-m': frame.zoomM, '--head-origin-m': frame.originM }}
      >
        <img {...photoProps({ ...photo, sizes })} fetchPriority="high" decoding="async" />
      </div>
      <div className="container sub-head__inner">
        <Crumbs items={[{ label: 'Home', href: HOME_URL }, { label: crumb }]} />
        <div className="sub-head__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="sub-title" className="display sub-head__title">
            {lines.map((l, i) => (
              <span className="line-block" key={l}>
                {l}
                {i < lines.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>
          {lead ? <p className="lead sub-head__lead">{lead}</p> : null}
          {children}
          {actions.length ? (
            <div className="actions sub-head__actions">
              {actions.map((a) => (
                <a
                  key={a.label}
                  className={`btn${a.secondary ? ' btn--on-dark' : ''}`}
                  href={a.href}
                  {...(a.external && { target: '_blank', rel: 'noopener' })}
                  {...(a.aria && { 'aria-label': a.aria })}
                >
                  {a.icon ? <Icon name={a.icon} className="icon--static" /> : null}
                  {a.label}
                  {a.icon ? null : <Icon name={a.external ? 'arrow-up-right' : 'arrow-right'} />}
                  {a.external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/** A content band: eyebrow (number + word), heading, lede, then the band's own content */
export function Section({ id, root, num, label, title, lede, className = '', children }) {
  const tid = `${id}-title`
  return (
    <section id={id} className={`sub-sec ${className}`} data-motion-root={root} aria-labelledby={tid}>
      <div className="container">
        <div className="sub-sec__head">
          {label ? (
            <p className="eyebrow">
              {num ? <span className="tabular sub-sec__num">{num}</span> : null}
              {label}
            </p>
          ) : null}
          <h2 id={tid} className="h2" data-motion="heading">
            {title}
          </h2>
          {lede ? (
            <p className="lead sub-sec__lede" data-motion="support">
              {lede}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}

/** Hairline rows, numbered — the Service list's grammar, as links or as plain rows */
export function Rows({ items }) {
  return (
    <ol className="sub-rows" data-motion="group">
      {items.map((it, i) => {
        const inner = (
          <>
            <span className="sub-rows__num tabular" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="sub-rows__body">
              <span className="title sub-rows__title">{it.title}</span>
              <span className="body sub-rows__text">{it.text}</span>
            </span>
            {it.href ? <Icon name="arrow-right" className="sub-rows__arrow icon--static" /> : null}
          </>
        )
        return (
          <li key={it.title}>
            {it.href ? (
              <a className="sub-rows__item sub-rows__item--link" href={it.href}>
                {inner}
              </a>
            ) : (
              <div className="sub-rows__item">{inner}</div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

/* ---------- the enquiry card ---------- */

export function Field({ label, name, type = 'text', placeholder, inputMode, autoComplete, required, wide, area }) {
  const id = useId()
  return (
    <div className={`vdp-field${wide ? ' sub-field--wide' : ''}`}>
      <label htmlFor={id} className="vdp-field__label small">
        {label}
        {required ? null : <span className="sub-field__opt"> (optional)</span>}
      </label>
      {area ? (
        <textarea id={id} name={name} className="vdp-input sub-textarea" rows={4} placeholder={placeholder} required={required} />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          className="vdp-input"
          placeholder={placeholder}
          inputMode={inputMode}
          autoComplete={autoComplete}
          required={required}
        />
      )}
    </div>
  )
}

/** the contact fields every enquiry ends with */
export const CONTACT = [
  { label: 'Name', name: 'name', autoComplete: 'name', required: true, wide: true },
  { label: 'Phone', name: 'phone', type: 'tel', inputMode: 'tel', autoComplete: 'tel', required: true },
  { label: 'Email', name: 'email', type: 'email', autoComplete: 'email' },
]

/**
 * LeadCard — `topics` become one row of toggles (one choice); a hash like
 * #sell-form?topic=consign picks one on arrival. Groups of fields render in order,
 * each with an optional small title.
 */
export function LeadCard({ id, title, lede, steps, aside, formTitle, topics, topicLabel = 'About', groups, submit }) {
  const [topic, setTopic] = useState(topics?.[0]?.key)
  const [sent, setSent] = useState(false)
  const status = useRef(null)

  // #<id>?topic=… — arriving from a "Consign" or "Paint & Body" link ticks that topic
  useEffect(() => {
    if (!topics) return
    const pick = () => {
      const { target, params } = parseHash()
      const t = params.get('topic')
      if (target === id && t && topics.some((x) => x.key === t)) setTopic(t)
    }
    pick()
    window.addEventListener('hashchange', pick)
    return () => window.removeEventListener('hashchange', pick)
  }, [id, topics])

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    requestAnimationFrame(() => status.current?.focus())
  }

  return (
    <section id={id} className="sub-sec sub-sec--form" data-motion-root={`${id}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="vdp-trade-card sub-card">
          <div className="vdp-trade-card__copy">
            <h2 id={`${id}-title`} className="h3 section-title" data-motion="heading">
              {title}
            </h2>
            <p className="body vdp-tool__lede" data-motion="support">
              {lede}
            </p>
            {steps ? (
              <ol className="vdp-trade-steps">
                {steps.map((s, i) => (
                  <li key={s}>
                    <span className="vdp-trade-steps__n tabular">{String(i + 1).padStart(2, '0')}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            ) : null}
            {aside}
          </div>

          <form className="vdp-trade sub-form" onSubmit={onSubmit} aria-labelledby={`${id}-form-title`}>
            <p id={`${id}-form-title`} className="vdp-trade__title">
              {formTitle}
            </p>
            {topics ? (
              <fieldset className="vdp-trade__condition">
                <legend className="vdp-field__label small">{topicLabel}</legend>
                <div className="vdp-trade__pills sub-pills" style={{ '--n': topics.length }}>
                  {topics.map((t) => (
                    <button key={t.key} type="button" className="vdp-trade__pill" aria-pressed={topic === t.key} onClick={() => setTopic(t.key)}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}
            {groups.map((g, gi) => (
              <div className="sub-form__group" key={g.title || gi}>
                {g.title ? <p className="vdp-field__label small sub-form__group-title">{g.title}</p> : null}
                <div className="vdp-trade__fields">
                  {g.fields.map((f) => (
                    <Field key={f.name} {...f} />
                  ))}
                </div>
              </div>
            ))}
            <button type="submit" className="btn btn--secondary vdp-trade__cta">
              {submit}
              <Icon name="arrow-right" />
            </button>
            <p className="small sub-form__status" role="status" tabIndex={-1} ref={status} hidden={!sent}>
              Thank you. This page is a mockup, so nothing was sent — on the live site this goes straight to {brand.wordmark}.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
