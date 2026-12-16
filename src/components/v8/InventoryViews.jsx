import { useEffect } from 'react'
import Icon from '../Icon.jsx'
import { brand } from '../../data/brand.js'
import { StockPage, Crumbs, StockCard, TitleText } from '../v5/StockPage.jsx'
import { HOME_URL, SRP_URL, featuredStock, fmtMiles, soldStock, stockTitle } from '../../data/v5/stock.js'
import { VIEWS } from '../../data/v8/views.js'

/**
 * V8 — the Inventory views (Alex, 2026-12-16: "Inventory → featured, sold").
 * All = the SRP with its filters; Featured and Sold are short curated sets, so they
 * carry no filters — the same head, the same tabs, the same cards.
 * Sold cars are SIMULATED (src/data/v5/stock.js SOLD_IDS) and open no VDP.
 */

/** All · Featured · Sold — links (each view has its own address), the current one marked */
export function ViewTabs({ current }) {
  return (
    <nav className="inv-views" aria-label="Inventory views">
      <ul className="inv-views__list">
        {VIEWS.map((v) => (
          <li key={v.key}>
            <a className="inv-views__tab" href={v.href} aria-current={v.key === current ? 'page' : undefined}>
              {v.label}
              <span className="inv-views__n tabular">{v.count}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

const COPY = {
  featured: {
    title: 'Featured',
    lede: 'A few cars from the lot we would point you to first.',
    list: () => featuredStock,
  },
  sold: {
    title: 'Sold',
    lede: 'Recently sold. Looking for one like these? Tell us what you are after.',
    list: () => soldStock,
  },
}

export default function Collection({ view }) {
  const c = COPY[view]
  const cars = c.list()
  useEffect(() => {
    document.title = `${c.title} — Inventory — ${brand.wordmark}`
  }, [c.title])
  return (
    <StockPage>
      <section className="stock-head" aria-labelledby="col-title">
        <div className="container">
          <Crumbs items={[{ label: 'Home', href: HOME_URL }, { label: 'Inventory', href: SRP_URL }, { label: c.title }]} />
          <div className="stock-head__row">
            <div className="srp__title-block">
              <h1 id="col-title" className="h2 stock-head__title">
                {c.title}
              </h1>
              <p className="srp__count small tabular">
                {cars.length} {view === 'sold' ? 'sold' : cars.length === 1 ? 'car' : 'cars'}
              </p>
            </div>
          </div>
          <ViewTabs current={view} />
          <p className="body inv-col__lede">{c.lede}</p>
        </div>
      </section>

      <section className="srp inv-col" aria-label={c.title}>
        <div className="container">
          <ul className="srp__grid">
            {cars.map((v, i) => (
              <li key={v.id}>{view === 'sold' ? <SoldCard v={v} /> : <StockCard v={v} eager={i < 3} />}</li>
            ))}
          </ul>
          {view === 'sold' ? (
            <div className="inv-col__ask">
              <p className="title">Want one like these?</p>
              <a className="btn" href="#contact?topic=car-search">
                Tell Us What You’re After
                <Icon name="arrow-right" />
              </a>
            </div>
          ) : null}
        </div>
      </section>
    </StockPage>
  )
}

/** A sold car: the card without a link or a price — the photograph dimmed under a SOLD plate */
function SoldCard({ v }) {
  const p = v.photos[0]
  return (
    <article className="card stock-card inv-sold">
      <div className="card__media frame">
        <div className="card__img">
          <img
            src={p.src}
            srcSet={p.srcSet}
            sizes="(min-width: 1280px) 380px, (min-width: 768px) 45vw, 92vw"
            width="960"
            height="640"
            alt={`${v.year} ${stockTitle(v)}, ${v.color.toLowerCase()}, studio photograph.`}
            loading="lazy"
            decoding="async"
          />
        </div>
        <span className="inv-sold__plate">Sold</span>
      </div>
      <div className="card__body">
        <h3 className="title card__title">
          <TitleText v={v} />
        </h3>
        <ul className="card__meta small tabular" aria-label="Details">
          <li>{v.year}</li>
          <li>{fmtMiles(v.mileage)}</li>
          <li>{v.transmission}</li>
        </ul>
        <div className="card__foot">
          <p className="card__price inv-sold__status">Sold · sample listing</p>
        </div>
      </div>
    </article>
  )
}
