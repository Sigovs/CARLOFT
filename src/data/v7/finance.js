/**
 * V7 Finance — "Financing available" with the lenders the dealer works with
 * (client round, Alex 2026-12-15: "Financing available with links to Capital One Auto
 * Finance, Westlake Financial, Credit Acceptance, Ally Auto, Santander Consumer USA and
 * Woodside Credit").
 *
 * PROVENANCE
 *   - The list of lenders is the client's own (the dealer's relationships). Order as given.
 *   - Every URL is the lender's own official site, opened 2026-12-15:
 *       capitalone.com/cars  — Capital One Auto Navigator (Capital One's auto-finance site)
 *       westlakefinancial.com — official domain (it refuses automated requests; not re-fetched)
 *       creditacceptance.com — "Credit Acceptance Auto Finance"
 *       ally.com/auto        — Ally's auto-finance site
 *       santanderconsumerusa.com — "Financing for a New or Pre-Owned Car, Truck, or SUV"
 *       woodsidecredit.com   — page title "Exotic, Classic & Collector Car Financing"
 *   - No claims about any lender beyond its name (the Woodside note was dropped — Alex: the
 *     client did not ask for it).
 *   - Logos: the lenders' own marks, supplied by Alex (see below).
 */
// logo: the lender's own mark, supplied by Alex (FINANCE LOGOS/, 2026-12-15), trimmed to its ink in
// public/assets/lenders/ (Santander: alpha taken from its red ink on white; Ally: viewBox added).
// Shown grey on the card (a CSS mask), the name as the caption under it. ar = the trimmed
// mark's width / height: every mark is drawn at one optical AREA (v7.css .lenders__logo).
export const lenders = [
  { name: 'Capital One Auto Finance', href: 'https://www.capitalone.com/cars/', logo: 'assets/lenders/capitalone.svg', ar: 2.787 },
  { name: 'Westlake Financial', href: 'https://www.westlakefinancial.com/', logo: 'assets/lenders/westlake.png', ar: 3 },
  { name: 'Credit Acceptance', href: 'https://www.creditacceptance.com/', logo: 'assets/lenders/creditacceptance.svg', ar: 4.286 },
  { name: 'Ally Auto', href: 'https://www.ally.com/auto/', logo: 'assets/lenders/ally.svg', ar: 1.754 },
  { name: 'Santander Consumer USA', href: 'https://santanderconsumerusa.com/', logo: 'assets/lenders/santander.png', ar: 3.315 },
  { name: 'Woodside Credit', href: 'https://www.woodsidecredit.com/', logo: 'assets/lenders/woodside.png', ar: 6.938 },
]

/* The Finance photograph (V7). The V2 cockpit was a dim interior with no car in view
   (critics, 2026-12-15: against the client's "every car well lit"). The red Lexus LC from
   the V2 hero set — AI-GENERATED placeholder (fal-ai, V2 round, same graphite studio as the
   Service lift), unused on V7 since V2.2 swapped it for the Mustang. Lexus is one of the
   dealer's makes.
   finance-v7-lexus-* is a LOCAL derivative of hero-gen-lexus-red-2560 (no new generation):
   the studio's own dark wall extended 504px upward (its top rows, eased to #0c0c0d, fine
   grain), 2560×1944, so in the tall desktop column the car sits at 37–56% of the height
   instead of 16–41% with bare floor below. The car spans 51–85% of the width. */
export const financePhoto = {
  file: 'finance-v7-lexus',
  variants: [1000, 1600, 2560],
  suffixLargest: true,
  width: 2560,
  height: 1944,
  alt: 'A red Lexus LC coupe lit in a dark graphite studio (generated placeholder image).',
  // desktop: drawn 2.2× the half-screen column (≈ 110vw, v7.css); phones: 1.5× the screen
  sizes: '(min-width: 1024px) 110vw, 150vw',
  focus: { mobile: '70% 47%', desktop: '80% 50%' },
}
