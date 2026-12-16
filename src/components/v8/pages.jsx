import { useState } from 'react'
import Icon from '../Icon.jsx'
import Lenders from '../v7/Lenders.jsx'
import { SubPage, PageHead, Section, Rows, LeadCard, CONTACT } from './SubPage.jsx'
import { brand } from '../../data/brand.js'
import { photos, photoProps } from '../../data/photos.js'
import { financePhoto } from '../../data/v7/finance.js'
import { SRP_URL, SUB, fmtPrice, live } from '../../data/v5/stock.js'

/**
 * V8 — the five section pages (Alex, 2026-12-16). Copy: the home sections' own words,
 * widened only where a page needs a verb (a step, a form label). No figures, hours,
 * prices or promises that the dealership has not given (content provenance) — every
 * form is a mockup and says so.
 */

const CAR = [
  { label: 'Year', name: 'year', inputMode: 'numeric', placeholder: '2019', required: true },
  { label: 'Make', name: 'make', placeholder: 'Porsche', required: true },
  { label: 'Model', name: 'model', placeholder: 'Cayenne', required: true },
  { label: 'Mileage', name: 'mileage', inputMode: 'numeric', placeholder: '32,000' },
]
const NOTE = (label, placeholder) => ({ label, name: 'note', area: true, wide: true, placeholder })

/* ================================ Sell & Consign ================================ */
export function SellPage() {
  const paths = [
    {
      key: 'sell',
      photo: photos.sellPhases?.[1] || photos.sell,
      title: 'Sell it to us',
      text: 'Tell us about your car and we’ll come back with an offer.',
      // step = title + what happens (the Prestige "sell your car" grammar, Alex: "look at our other projects")
      steps: [
        ['Send the details', 'Year, make, model, mileage and condition. Photos help.'],
        ['We look it over', 'We review the car and the market, then call you back.'],
        ['Get your offer', 'A straight number for your car. Take it or leave it.'],
      ],
      cta: 'Get an Offer',
    },
    {
      key: 'consign',
      photo: photos.sellPhases?.[2] || photos.sell,
      title: 'Consign it',
      text: 'For special and collector cars: we present and market the car for you.',
      steps: [
        ['Send the details', 'Year, make, model, mileage and the car’s story.'],
        ['Agree the plan', 'The asking price and how the car is presented — set together.'],
        ['We sell it for you', 'We present and market the car and talk to the buyers.'],
      ],
      cta: 'Ask About Consignment',
    },
  ]
  return (
    <SubPage title="Sell or consign">
      <PageHead
        crumb="Sell & Consign"
        eyebrow="Sell or consign"
        lines={['Make room', 'for what’s next.']}
        lead="Selling your car? We can buy it outright, or consign it and handle the sale for you. Either way, it starts with a straightforward conversation."
        photo={photos.sell}
        frame={{ focus: '50% 60%', zoom: 1.5, origin: '50% 66%', zoomM: 1.4, originM: '50% 64%' }}
        actions={[
          { label: 'Get an Offer', href: '#sell-form?topic=sell' },
          { label: 'Consign Your Car', href: '#sell-form?topic=consign', secondary: true },
        ]}
      />

      <Section id="paths" root="sub-paths" num="01" label="Two ways" title="Sell it, or let us sell it.">
        <ul className="sub-paths" data-motion="group">
          {paths.map((p) => (
            <li className="sub-path" key={p.key}>
              <div className="sub-path__media">
                <img {...photoProps({ ...p.photo, sizes: '(min-width: 1024px) 600px, 100vw' })} loading="lazy" decoding="async" />
              </div>
              <div className="sub-path__body">
                <h3 className="h3 sub-path__title">{p.title}</h3>
                <p className="body sub-path__text">{p.text}</p>
                <ol className="sub-steps">
                  {p.steps.map(([t, d], i) => (
                    <li key={t}>
                      <span className="sub-steps__n tabular">{String(i + 1).padStart(2, '0')}</span>
                      <span className="sub-steps__body">
                        <span className="sub-steps__title">{t}</span>
                        <span className="sub-steps__text">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <a className="btn" href={`#sell-form?topic=${p.key}`}>
                  {p.cta}
                  <Icon name="arrow-right" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <LeadCard
        id="sell-form"
        title="Tell us about your car"
        lede="A few details are enough to start."
        steps={['The car', 'How to reach you', 'We call you back']}
        formTitle="Your car"
        topics={[
          { key: 'sell', label: 'Sell' },
          { key: 'consign', label: 'Consign' },
          { key: 'unsure', label: 'Not sure' },
        ]}
        topicLabel="I’d like to"
        groups={[
          { fields: [...CAR, { label: 'VIN', name: 'vin', placeholder: '17 characters', wide: true }] },
          { title: 'You', fields: CONTACT },
          { fields: [NOTE('Anything we should know', 'Service history, modifications, condition…')] },
        ]}
        submit="Send to CAR LOFT"
      />
    </SubPage>
  )
}

/* ================================== Classics ================================== */
export function ClassicsPage() {
  return (
    <SubPage title="Classic cars">
      <PageHead
        crumb="Classics"
        eyebrow="Classic cars"
        lines={['Classic cars.', 'Timeless character.']}
        lead="We buy, sell, consign and restore classic American muscle — from honest drivers to full restorations."
        photo={photos.classics}
        frame={{ focus: '96% 60%' }}
        actions={[
          { label: 'Ask About Classics', href: '#classics-form' },
          { label: 'Restoration', href: SUB.service, secondary: true },
        ]}
      />

      <Section id="classics-do" root="sub-classics" num="01" label="What we do" title="Everything a classic needs.">
        <Rows
          items={[
            { title: 'Buy', text: 'Browse the cars on the lot, or tell us the one you are looking for.', href: SRP_URL },
            { title: 'Sell', text: 'We buy classic cars outright.', href: `${SUB.sell}#sell-form?topic=sell` },
            { title: 'Consign', text: 'We present and market your classic for you.', href: `${SUB.sell}#sell-form?topic=consign` },
            { title: 'Restore', text: 'Partial and complete restorations in our own shop.', href: SUB.service },
            { title: 'Finance', text: 'Lenders who finance classic and collector cars.', href: SUB.finance },
          ]}
        />
      </Section>

      <LeadCard
        id="classics-form"
        title="Looking for a particular car?"
        lede="Tell us the car you have in mind — or the one in your garage — and we take it from there."
        formTitle="Your enquiry"
        topics={[
          { key: 'buy', label: 'Buying' },
          { key: 'sell', label: 'Selling' },
          { key: 'restore', label: 'Restoring' },
        ]}
        groups={[
          {
            title: 'The car',
            fields: [
              { label: 'Year or years', name: 'year', placeholder: '1967–1970' },
              { label: 'Make and model', name: 'model', placeholder: 'Chevrolet Camaro SS', required: true },
            ],
          },
          { title: 'You', fields: CONTACT },
          { fields: [NOTE('Tell us more', 'Colour, condition, budget, history…')] },
        ]}
        submit="Send to CAR LOFT"
      />
    </SubPage>
  )
}

/* =================================== Service =================================== */
export function ServicePage() {
  const services = [
    { key: 'repairs', title: 'Repairs', text: 'Diagnostics, maintenance and mechanical repair.' },
    { key: 'paint', title: 'Paint & Body', text: 'Collision repair, paintwork and refinishing.' },
    { key: 'restoration', title: 'Restoration', text: 'Partial and complete restorations.' },
  ]
  return (
    <SubPage title="Service & restoration">
      <PageHead
        crumb="Service & Restoration"
        eyebrow="Service & restoration"
        lines={['Keep it running.', 'Bring it back.']}
        lead="Repairs, paint, body work and restoration for daily drivers, modern performance cars and classics."
        photo={photos.service}
        actions={[
          { label: 'Request Service', href: '#service-form' },
          { label: 'Call Us', href: brand.contact.phone.href, secondary: true, icon: 'phone', aria: `Call us at ${brand.contact.phone.value}` },
        ]}
      />

      <Section id="services" root="sub-services" num="01" label="Our shop" title="Three things, done properly.">
        <Rows items={services.map((s) => ({ title: s.title, text: s.text, href: `#service-form?topic=${s.key}` }))} />
      </Section>

      <LeadCard
        id="service-form"
        title="Request service"
        lede="Tell us the car and what it needs."
        steps={['The car and the work', 'How to reach you', 'We call you back']}
        formTitle="The work"
        topics={services.map((s) => ({ key: s.key, label: s.title }))}
        topicLabel="Service"
        groups={[
          { fields: CAR },
          { title: 'You', fields: CONTACT },
          { fields: [NOTE('What does it need?', 'Noises, warning lights, the paint or the panel…')] },
        ]}
        submit="Send to CAR LOFT"
      />
    </SubPage>
  )
}

/* =================================== Finance =================================== */
const TERMS = [36, 48, 60, 72, 84]
const SAMPLE_APR = 7.9 // a sample — the lender sets the rate (the VDP estimator's figure)
const num = (s) => Math.max(0, Number(String(s).replace(/[^0-9.]/g, '')) || 0)
const monthly = (p, apr, n) => {
  if (p <= 0) return 0
  const r = apr / 100 / 12
  return r ? (p * r) / (1 - (1 + r) ** -n) : p / n
}

function Estimator() {
  const sample = live.find((v) => v.id === 'porsche-911-carrera-gts-2017') || live[0]
  const [price, setPrice] = useState(String(sample.price))
  const [down, setDown] = useState(String(Math.round((sample.price * 0.2) / 1000) * 1000))
  const [term, setTerm] = useState(60)
  const [apr, setApr] = useState(String(SAMPLE_APR))
  const financed = Math.max(0, num(price) - num(down))
  const pay = monthly(financed, num(apr), term)
  const money = (label, value, set) => (
    <div className="vdp-field">
      <label className="vdp-field__label small" htmlFor={`est-${label}`}>
        {label}
      </label>
      <div className="vdp-money">
        <span aria-hidden="true">$</span>
        <input id={`est-${label}`} className="vdp-input tabular" inputMode="numeric" value={num(value).toLocaleString('en-US')} onChange={(e) => set(e.target.value)} />
      </div>
    </div>
  )
  return (
    <div className="vdp-trade-card sub-card sub-est" data-motion="group">
      <div className="vdp-trade sub-est__fields">
        <p className="vdp-trade__title">Your numbers</p>
        <div className="vdp-trade__fields">
          {money('Vehicle price', price, setPrice)}
          {money('Down payment', down, setDown)}
        </div>
        <fieldset className="vdp-trade__condition">
          <legend className="vdp-field__label small">Term, months</legend>
          <div className="vdp-trade__pills sub-pills" style={{ '--n': TERMS.length }}>
            {TERMS.map((t) => (
              <button key={t} type="button" className="vdp-trade__pill tabular" aria-pressed={term === t} onClick={() => setTerm(t)}>
                {t}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="vdp-field sub-est__apr">
          <label className="vdp-field__label small" htmlFor="est-apr">
            APR, % (sample)
          </label>
          <input id="est-apr" className="vdp-input tabular" inputMode="decimal" value={apr} onChange={(e) => setApr(e.target.value)} />
        </div>
      </div>
      <div className="sub-est__result" aria-live="polite">
        <p className="eyebrow">Estimated payment</p>
        <p className="sub-est__value tabular">
          {fmtPrice(Math.round(pay))}
          <span>/mo</span>
        </p>
        <p className="small sub-est__financed tabular">
          {fmtPrice(financed)} financed over {term} months
        </p>
        <a className="btn" href="#finance-form">
          Ask About Financing
          <Icon name="arrow-right" />
        </a>
        <p className="small sub-est__fine">
          Estimate only, not a credit offer. The rate is a sample; terms depend on approved credit. Tax, title and
          fees are not included.
        </p>
      </div>
    </div>
  )
}

export function FinancePage() {
  return (
    <SubPage title="Finance">
      <PageHead
        crumb="Finance"
        eyebrow="Finance"
        lines={['Financing available.', 'Classics included.']}
        lead="We work with six lenders — from a daily driver to a collector classic."
        photo={financePhoto}
        frame={{ focus: '80% 50%', zoom: 1.35, origin: '80% 45%', zoomM: 1.6, originM: '72% 47%' }}
        actions={[
          { label: 'Ask About Financing', href: '#finance-form' },
          { label: 'Estimate a Payment', href: '#estimate', secondary: true },
        ]}
      />

      <Section id="lenders" root="sub-lenders" num="01" label="Our lenders" title="Six lenders, one conversation." className="sub-sec--split">
        <div className="sub-lenders">
          <Lenders />
        </div>
      </Section>

      <Section id="estimate" root="sub-estimate" num="02" label="Estimate" title="What would it cost a month?">
        <Estimator />
      </Section>

      <LeadCard
        id="finance-form"
        title="Ask about financing"
        lede="Tell us the car you have in mind and how to reach you. We talk you through the options."
        formTitle="Your enquiry"
        groups={[
          { fields: [{ label: 'The car you’re looking at', name: 'car', placeholder: '2017 Porsche 911 Carrera GTS', wide: true }] },
          { title: 'You', fields: CONTACT },
          { fields: [NOTE('Anything else', 'Down payment, trade-in, timing…')] },
        ]}
        submit="Send to CAR LOFT"
      />
    </SubPage>
  )
}

/* ==================================== About ==================================== */
/* the home hero's red 911 (generated studio frame, V2.2) — the Inventory door on the dark ground */
const HERO_911 = { file: 'hero-gen-911-red', variants: [960, 1600, 2560], suffixLargest: true, width: 2560, height: 1440, alt: '', focus: { desktop: '55% 55%', mobile: '55% 55%' } }

export function AboutPage() {
  const c = brand.contact
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`CAR LOFT, ${c.address.value}`)}&z=15&output=embed`
  const tiles = [
    { title: 'Inventory', text: 'Every car on the lot.', href: SRP_URL, photo: HERO_911 },
    { title: 'Sell & Consign', text: 'Sell it to us, or let us sell it.', href: SUB.sell, photo: photos.sell },
    { title: 'Classics', text: 'Buy, sell, consign, restore.', href: SUB.classics, photo: photos.classics },
    { title: 'Service & Restoration', text: 'Repairs, paint, body, restoration.', href: SUB.service, photo: photos.service },
    { title: 'Finance', text: 'Six lenders, classics included.', href: SUB.finance, photo: financePhoto },
  ]
  return (
    <SubPage title="About & visit">
      <PageHead
        crumb="About"
        eyebrow="About"
        lines={['A personal approach', 'to buying cars.']}
        lead="We’re an independent dealership for people who like good cars — from modern performance to classic American muscle. Sales, consignment and restoration, handled by people you can talk to."
        photo={photos.about}
        frame={{ focus: '0% 56%', zoom: 1.7, origin: '30% 58%', zoomM: 1.8, originM: '8% 58%' }}
        actions={[
          { label: 'Get Directions', href: c.address.href, external: true },
          { label: 'Call Us', href: c.phone.href, secondary: true, icon: 'phone', aria: `Call us at ${c.phone.value}` },
        ]}
      />

      <Section id="visit" root="sub-visit" num="01" label="Visit" title="Come and see the cars.">
        <div className="sub-visit" data-motion="group">
          <dl className="sub-visit__list">
            <div className="sub-visit__row">
              <dt className="eyebrow">Address</dt>
              <dd className="title">
                <a href={c.address.href} target="_blank" rel="noopener">
                  {c.address.value}
                  <span className="visually-hidden"> (opens Google Maps in a new tab)</span>
                </a>
              </dd>
            </div>
            <div className="sub-visit__row">
              <dt className="eyebrow">Phone</dt>
              <dd className="title">
                <a href={c.phone.href}>{c.phone.value}</a>
              </dd>
            </div>
            <div className="sub-visit__row">
              <dt className="eyebrow">Email</dt>
              <dd className="title">
                <a href={c.email.href}>{c.email.value}</a>
              </dd>
            </div>
          </dl>
          <div className="sub-map">
            <iframe
              title={`Map: ${brand.wordmark}, ${c.address.value}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-lenis-prevent
            />
            <a className="btn sub-map__btn" href={c.address.href} target="_blank" rel="noopener">
              Get Directions
              <Icon name="arrow-up-right" />
              <span className="visually-hidden"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>
      </Section>

      <Section id="what" root="sub-what" num="02" label="What we do" title="One dealership, five doors.">
        <ul className="sub-tiles" data-motion="group">
          {tiles.map((t) => (
            <li key={t.title}>
              <a className="sub-tile" href={t.href}>
                <span className="sub-tile__media" aria-hidden="true">
                  {t.photo.file ? (
                    <img {...photoProps({ ...t.photo, sizes: '(min-width: 1024px) 260px, 50vw' })} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <img src={t.photo.src} alt="" width="960" height="640" loading="lazy" decoding="async" />
                  )}
                </span>
                <span className="sub-tile__body">
                  <span className="title sub-tile__title">{t.title}</span>
                  <span className="small sub-tile__text">{t.text}</span>
                </span>
                <Icon name="arrow-right" className="sub-tile__arrow icon--static" />
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <LeadCard
        id="about-form"
        title="Write to us"
        lede="Questions about a car, a visit, selling, service or finance — one message reaches us."
        formTitle="Your message"
        topics={[
          { key: 'visit', label: 'Visit' },
          { key: 'buy', label: 'Buying' },
          { key: 'sell', label: 'Selling' },
          { key: 'other', label: 'Other' },
        ]}
        groups={[{ fields: CONTACT }, { fields: [NOTE('Message', 'How can we help?')] }]}
        submit="Send to CAR LOFT"
      />
    </SubPage>
  )
}
