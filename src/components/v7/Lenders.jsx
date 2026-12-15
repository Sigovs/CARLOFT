import Icon from '../Icon.jsx'
import { lenders } from '../../data/v7/finance.js'
import { asset } from '../../data/asset.js'

/**
 * V7 — the dealer's lenders as six cards (client, 2026-12-15: "Financing available with links
 * to …"; Alex: "a grid of 6 cards with text captions", logos grey). Each card is one outbound
 * link to the lender's own site (new tab): the lender's mark in one grey (CSS mask) and the
 * name as the caption. Data, logos and provenance: src/data/v7/finance.js. Styles:
 * src/styles/v7.css (.lenders). Motion: the list is a data-motion="group" — its cards step
 * in with the section's staircase.
 */
export default function Lenders() {
  return (
    <>
      <ul className="lenders" data-motion="group" aria-label="Lenders we work with">
        {lenders.map((l) => (
          <li className="lenders__item" key={l.name}>
            <a className="lenders__card" href={l.href} target="_blank" rel="noopener">
              <span className="lenders__logo" aria-hidden="true" style={{ '--logo': `url(${asset(l.logo)})`, '--ar': l.ar }} />
              <span className="lenders__name">
                {l.name}
                <Icon name="arrow-up-right" className="lenders__icon" />
              </span>
              <span className="visually-hidden"> (opens the lender’s site in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="lenders__fine" data-motion="support">
        Approval, rates and terms are set by the lender.
      </p>
    </>
  )
}
