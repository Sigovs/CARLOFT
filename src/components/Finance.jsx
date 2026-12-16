import { linkTo } from '../data/v5/stock.js'
import Icon from './Icon.jsx'
import { photos, photoProps } from '../data/photos.js'
import { V7 } from '../data/version.js'
import { financePhoto } from '../data/v7/finance.js'
import Lenders from './v7/Lenders.jsx'

/**
 * Finance (#finance) — BRIEF §14.8. Light-grey band, text left, the photograph
 * bleeding to the right edge at section height: 58vw from 1024 (Sell 50vw
 * sticky, Service 54% left) — critic #3 found the inset 2:1 plate undersized.
 * No application exists, so the action asks rather than applies; no terms or
 * service promise is stated (audit P2 #4).
 *
 * MOTION CONTRACT
 *   section#finance.chapter[data-motion-root="finance"]
 *     .chapter__media [data-motion="image"][data-reveal="calm"]  clip owner (inset(0 0 0 8%) + opacity)
 *       .chapter__layer  oversized 32px left: x owner (24 -> 0)
 *     h2 [data-motion="heading"] · .lead [data-motion="support"] · .actions [data-motion="cta"]
 */
export default function Finance() {
  return (
    <section
      id="finance"
      className="chapter chapter--ground finance"
      data-motion-root="finance"
      aria-labelledby="finance-title"
      {...(V7 && { 'data-stair-x': 32, 'data-stair-x-m': 12 })}
    >
      <div className="container finance__grid">
        <div className="chapter__text stack finance__text">
          <p className="eyebrow">{V7 ? 'Finance' : 'Financing'}</p>
          {V7 ? (
            <>
              {/* V7 (client, 2026-12-15): "Financing available" + the dealer's lenders. "Classics
                  included" because one of the six (Woodside Credit) finances classic and collector
                  cars — src/data/v7/finance.js; the Classics chips carry "Finance" to match. */}
              <h2 id="finance-title" className="h2" data-motion="heading">
                <span className="line-block">Financing available.</span>{' '}
                <span className="line-block">Classics included.</span>
              </h2>
              <p className="lead" data-motion="support">
                We work with six lenders — from a daily driver to a collector classic.
              </p>
              <Lenders />
            </>
          ) : (
            <>
              <h2 id="finance-title" className="h2" data-motion="heading">
                Find your way forward.
              </h2>
              <p className="lead" data-motion="support">
                Ask us about financing options when you find the right car.
              </p>
            </>
          )}
          <div className="actions" data-motion="cta">
            <a className="btn" href={linkTo('#contact?topic=finance')}>
              Ask About Financing
              <Icon name="arrow-right" />
            </a>
          </div>
        </div>

        <div className="chapter__media finance__media" data-motion="image" data-side="right" data-reveal={V7 ? 'rake' : 'calm'}>
          <div className="chapter__layer chapter__layer--wide">
            <img
              {...photoProps(V7 ? financePhoto : photos.finance)}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
