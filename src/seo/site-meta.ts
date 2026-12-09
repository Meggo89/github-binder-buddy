// Single source of truth for site metadata, consumed by:
//   - src/components/SEO.tsx (React Helmet, at runtime)
//   - scripts/prerender.ts (per-route static HTML, at build time)
//   - scripts/build-sitemap.ts (sitemap.xml generation)

import { SECTORS, NICHES, SERVICE_LANDINGS, RESOURCES } from '../content/landing';
import { SCORE_PAGE, SCORING_PAGE } from '../content/readiness/meta';

export const SITE = {
  name: 'Mastella Advisory',
  domain: 'https://mastellagroup.com',
  defaultTitle: 'Confidential M&A for founder-led businesses | Mastella Advisory',
  defaultDescription:
    "Confidential M&A for founder-led businesses worth £5M to £100M. We find buyers other advisers don't reach. Confidential sell-side, fundraising and exit readiness.",
  defaultOgImage: 'https://mastellagroup.com/og-image.png?v=3',
  locale: 'en_GB',
  lastmod: '2026-09-29',
} as const;

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  priority?: number;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  // Use `title` exactly as given, without the brand suffix.
  exactTitle?: boolean;
};

// Static routes (everything except /insights/:slug which is generated from article data)
export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'Confidential M&A for founder-led companies',
    description:
      "Confidential M&A for founder-led businesses worth £5M to £100M. We find buyers other advisers don't reach. Confidential sell-side, fundraising and exit readiness.",
    priority: 1.0,
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: 'About Mastella Advisory | Founder-Led M&A, £5M to £100M',
    description:
      'Confidential M&A advisory for founder-led businesses worth £5M to £100M. Confidential sell-side, fundraising and exit readiness, led by senior advisers.',
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: '/services',
    title: 'M&A Services for Founder-Led Businesses',
    description:
      'M&A services for founder-led businesses worth £5M to £100M: sell-side, fundraising, exit readiness and executive search. Confidential and senior-led.',
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: '/process',
    title: 'How We Source Buyers',
    description:
      "How we source buyers other advisers don't reach. Six-stage senior-led M&A process for founder-led businesses worth £5M to £100M in the UK and internationally.",
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: '/team',
    title: 'Our Team: Senior M&A Advisers',
    description:
      'Leo Meggitt, Managing Director of Mastella Advisory. 15 years in M&A, and has advised on over £1bn of transactions across multiple sectors.',
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '/case-studies',
    title: 'Our Work: Selected M&A Transactions',
    description:
      'Exit advisory, M&A transactions, and capital raises delivered for founders across nine sectors. Real outcomes from real transactions.',
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '/executive-search',
    title: 'Executive Search & Interim Solutions',
    description:
      'Strategic leadership placement and interim management for companies pre and post exit. Executives with proven track records in M&A transitions.',
    priority: 0.7,
    changefreq: 'monthly',
  },
  {
    path: '/insights',
    title: 'Insights: M&A for Founder-Led Businesses',
    description:
      'Long-form analysis on exits, fundraising and valuation for founder-led businesses. Written by the Mastella team for founders, not other advisers.',
    priority: 0.8,
    changefreq: 'weekly',
  },
  {
    path: '/insights/sector-reports',
    title: 'UK Sector M&A Reports 2026 | Mastella',
    exactTitle: true,
    description:
      'Our UK sector M&A reports for 2026: who is buying owner-managed businesses, what they pay for and what moves the price, sector by sector.',
    priority: 0.8,
    changefreq: 'weekly',
  },
  {
    path: '/contact',
    title: 'Arrange a Confidential Conversation | Mastella Advisory',
    description:
      'Get in touch with Mastella Advisory for a confidential, no-obligation first conversation about selling your business, its value or raising capital.',
    priority: 0.6,
    changefreq: 'monthly',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    description: "Mastella Advisory's privacy policy. How we collect, use, and protect your personal data.",
    priority: 0.3,
    changefreq: 'yearly',
  },
  {
    path: '/lead-magnet',
    title: 'Exit Readiness Checklist: Free Download',
    description:
      'The questions every UK founder should answer before starting an M&A process. Free download, no follow-up unless you ask.',
    priority: 0.6,
    changefreq: 'monthly',
  },
  {
    path: SCORE_PAGE.path,
    title: SCORE_PAGE.title,
    description: SCORE_PAGE.description,
    priority: 0.8,
    changefreq: 'monthly',
  },
  {
    path: SCORING_PAGE.path,
    title: SCORING_PAGE.title,
    description: SCORING_PAGE.description,
    ogType: 'article',
    priority: 0.7,
    changefreq: 'monthly',
  },
];

// Routes for the commercial-intent landing-page architecture (Phase 4):
// sectors hub, 6 sector pillars, 34 niche pages, 6 service/intent pages,
// 1 resource page = 48 entries pushed in from src/content/landing.
const LANDING_ROUTES: RouteMeta[] = [
  {
    path: '/sectors',
    title: 'Sectors We Cover: UK M&A Advisory',
    description:
      'UK M&A advisory across six sectors: business services, healthcare, manufacturing and industrials, logistics, professional services, tech-enabled services.',
    priority: 0.8,
    changefreq: 'monthly',
  },
  ...SECTORS.map<RouteMeta>((s) => ({
    path: `/sectors/${s.slug}`,
    title: s.title,
    description: s.metaDescription,
    priority: 0.7,
    changefreq: 'monthly',
  })),
  ...NICHES.map<RouteMeta>((n) => ({
    path: `/sectors/${n.pillarSlug}/${n.slug}`,
    title: n.title,
    description: n.metaDescription,
    priority: 0.6,
    changefreq: 'monthly',
  })),
  ...SERVICE_LANDINGS.map<RouteMeta>((s) => ({
    path: `/services/${s.slug}`,
    title: s.title,
    description: s.metaDescription,
    priority: 0.7,
    changefreq: 'monthly',
  })),
  ...RESOURCES.map<RouteMeta>((r) => ({
    path: `/resources/${r.slug}`,
    title: r.title,
    description: r.metaDescription,
    ogType: 'article',
    priority: 0.6,
    changefreq: 'monthly',
  })),
];

ROUTES.push(...LANDING_ROUTES);

export const STATIC_ROUTES_BY_PATH = new Map(ROUTES.map((r) => [r.path, r]));

export function getRouteMeta(path: string): RouteMeta | undefined {
  return STATIC_ROUTES_BY_PATH.get(path);
}

// Suffix " | Mastella Advisory" to a title unless already branded.
export function fullTitle(title: string): string {
  return title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
}

// Netlify's pretty_urls serves every non-root path with a trailing slash and
// 301s the non-slash form. Canonicals/sitemap/OG URLs must match the served
// form, otherwise Google reports "Page with redirect" in Search Console.
export function canonicalFor(path: string): string {
  if (path === '/') return `${SITE.domain}/`;
  const trimmed = path.endsWith('/') ? path : `${path}/`;
  return `${SITE.domain}${trimmed}`;
}
