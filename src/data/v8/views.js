/**
 * V8 — the Inventory views (Alex, 2026-12-16: "Inventory → featured, sold"): the header
 * dropdown, the mobile menu and the tabs on the inventory pages all read this list.
 */
import { SRP_URL, SUB, featuredStock, live, soldStock } from '../v5/stock.js'

export const VIEWS = [
  { key: 'all', label: 'All inventory', href: SRP_URL, count: live.length, unit: 'cars' },
  { key: 'featured', label: 'Featured', href: SUB.featured, count: featuredStock.length, unit: 'cars' },
  { key: 'sold', label: 'Sold', href: SUB.sold, count: soldStock.length, unit: 'sold' },
]

/** V8 footer columns: every page of the site, the section pages included */
export const footerColumnsV8 = [
  {
    title: 'Shop',
    links: [
      { label: 'All inventory', href: SRP_URL },
      { label: 'Featured', href: SUB.featured },
      { label: 'Sold', href: SUB.sold },
      { label: 'Classics', href: SUB.classics },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Sell & Consign', href: SUB.sell },
      { label: 'Service & Restoration', href: SUB.service },
      { label: 'Finance', href: SUB.finance },
      { label: 'About & Visit', href: SUB.about },
    ],
  },
]
