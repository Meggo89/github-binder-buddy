import { ArrowRight, Handshake, Banknote, ClipboardCheck, UserSearch, Search, Cpu, User } from 'lucide-react';
import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { StructuredData } from '../components/StructuredData';
import { PageLayout } from '../components/layout';
import { FadeIn, Stagger, StaggerItem } from '../components/ui/motion';
import { SITE, canonicalFor } from '../seo/site-meta';
import { SERVICE_LANDINGS, SECTORS } from '../content/landing';
import { LeadMagnetCta } from '../components/landing/LeadMagnetCta';

type Service = {
  icon: ReactNode;
  title: string;
  lead: string;
  // The human-led, AI-enabled and outcome panels are optional; a card without them shows the lead and links only.
  aiLayer?: string;
  humanLayer?: string;
  outcome?: string;
  links?: { to: string; label: string }[];
};

const services: Service[] = [
  {
    icon: <Handshake className="h-6 w-6 text-accent" />,
    title: 'Sell-side Advisory',
    lead: 'Full-service exit advisory for founders taking a business to market: minority sale, majority sale, or full exit.',
    aiLayer:
      'Readiness assessment, financial normalisation, IM drafting, systematic buyer identification, data-room orchestration, term-sheet benchmarking.',
    humanLayer:
      'Strategy. Narrative. Relationship management with priority buyers. Negotiation leadership. Calls that move deals forward.',
    outcome: 'Broader buyer pools, faster to market, terms benchmarked end-to-end.',
  },
  {
    icon: <Banknote className="h-6 w-6 text-accent" />,
    title: 'Fundraising',
    lead: 'Seed, Series A, growth capital, and pre-exit funding for lower mid-market businesses.',
    aiLayer:
      'Investor mapping, market and competitor analysis, pitch deck and supporting model first drafts, round benchmarking.',
    humanLayer:
      'Positioning the story. Warm introductions where they matter. Guiding founders through valuation and term negotiations.',
    outcome: 'Well-qualified investor conversations. Less dilution, cleaner terms.',
  },
  {
    icon: <ClipboardCheck className="h-6 w-6 text-accent" />,
    title: 'Exit Readiness Consulting',
    lead: 'For founders 12 to 24 months out from a potential sale. Diagnose the gaps early, fix them while time is on your side.',
    aiLayer:
      'Automated readiness assessment across financials, contracts, operations, team, and IP. Benchmarking against successful exits in your sector.',
    humanLayer:
      'Founder coaching. Prioritisation of remediation. Calls with accountants and lawyers to get the work actually done.',
    outcome: 'Avoid the issues that cost founders value or kill deals at diligence.',
    links: [
      { to: '/services/exit-readiness-assessment/', label: 'Exit Readiness Assessment (fixed fee)' },
      { to: '/exit-readiness-score/', label: 'Free Exit Readiness Score' },
    ],
  },
  {
    icon: <UserSearch className="h-6 w-6 text-accent" />,
    title: 'Executive Search',
    lead: 'Leadership placement for the pre-exit period (CFO, COO, CRO) and interim management for transitions.',
    aiLayer:
      'Market mapping of candidate universe. Analysis of track records against specific pre-exit requirements. Structured evaluation.',
    humanLayer:
      'Approach and attraction of senior candidates. Judgment on fit. Onboarding and early-impact support.',
    outcome: 'A leadership team that makes the business more valuable to acquirers.',
  },
  {
    icon: <Search className="h-6 w-6 text-accent" />,
    title: 'Acquisition Search',
    lead: 'We find privately owned businesses that fit your criteria, approach the owners in confidence, and take you through valuation, terms and diligence to completion.',
    links: [{ to: '/services/acquisition-search/', label: 'Acquisition search and buy-side advisory' }],
  },
];

function Hero() {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow mb-6">What we do</p>
      <h1 className="font-serif text-display-lg text-white leading-[1.05] mb-6 text-balance">
        Five services. Senior-led throughout.
      </h1>
      <p className="text-lg md:text-2xl text-accent leading-snug mb-10 max-w-2xl text-balance">
        Every engagement is led by a senior adviser matched to your sector and deal type.
      </p>
      <Link
        to="/contact/"
        className="inline-flex items-center gap-2 bg-accent text-navy-deepest px-6 py-3 rounded-md text-sm md:text-base font-semibold tracking-wide hover:bg-accent-light transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-accent/20"
      >
        Arrange a confidential conversation
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

export default function Services() {
  const serviceSchemas = services.map((s) => ({
    '@type': 'Service',
    name: s.title,
    description: s.lead,
    provider: { '@id': `${SITE.domain}/#organization` },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    serviceType: s.title,
  }));

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.domain },
      { '@type': 'ListItem', position: 2, name: 'Services', item: canonicalFor('/services') },
    ],
  };

  return (
    <PageLayout hero={<Hero />} heroTone="ink" mainClassName="">
      <SEO
        title="M&A Services for Founder-Led Businesses"
        description="M&A services for founder-led businesses worth £5M to £100M: sell-side, fundraising, exit readiness and executive search. Confidential and senior-led."
        canonical="https://mastellagroup.com/services/"
      />
      <StructuredData data={[...serviceSchemas, breadcrumb]} />

      <section className="bg-white py-24 md:py-32">
        <div className="container mx-auto px-6">
          <Stagger className="max-w-6xl mx-auto space-y-24">
            {services.map((service, i) => (
              <StaggerItem key={service.title}>
                <div className="grid md:grid-cols-12 gap-12 items-start">
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 border border-accent/30">
                        {service.icon}
                      </span>
                      <p className="font-mono text-xs text-accent-dark tracking-widest">
                        {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                      </p>
                    </div>
                    <h2 className="font-serif text-display-md text-navy leading-[1.1] mb-5 text-balance">
                      {service.title}
                    </h2>
                    <p className="text-body-lg text-navy-light leading-relaxed">{service.lead}</p>
                    {service.links && (
                      <ul className="mt-6 space-y-2">
                        {service.links.map((l) => (
                          <li key={l.to}>
                            <Link
                              to={l.to}
                              className="inline-flex items-center gap-2 text-navy font-medium underline decoration-accent/50 underline-offset-4 hover:text-accent-dark"
                            >
                              {l.label}
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {service.humanLayer && service.aiLayer && service.outcome && (
                  <div className="md:col-span-7 space-y-5">
                    <div className="rounded-xl border border-navy/10 bg-white p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <User className="h-4 w-4 text-navy" />
                        <p className="font-mono text-xs text-navy tracking-widest">HUMAN-LED</p>
                      </div>
                      <p className="text-navy-light leading-relaxed">{service.humanLayer}</p>
                    </div>

                    <div className="rounded-xl border border-navy/10 bg-sand-light p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Cpu className="h-4 w-4 text-accent-dark" />
                        <p className="font-mono text-xs text-accent-dark tracking-widest">AI-ENABLED</p>
                      </div>
                      <p className="text-navy-light leading-relaxed">{service.aiLayer}</p>
                    </div>

                    <div className="rounded-xl bg-ink text-white p-6 flex items-start gap-4">
                      <ArrowRight className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <p className="text-sand-light leading-relaxed">
                        <span className="font-mono text-xs text-accent tracking-widest mr-2">OUTCOME ·</span>
                        {service.outcome}
                      </p>
                    </div>
                  </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Specialist service / intent landing pages */}
      <section className="bg-sand-light py-20 md:py-24 border-t border-navy/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <p className="eyebrow text-navy-light mb-4">Specialist services</p>
              <h2 className="font-serif text-display-md text-navy leading-tight mb-6 text-balance">
                Looking for something more specific?
              </h2>
              <p className="text-body-lg text-navy-light mb-12 max-w-3xl leading-relaxed">
                Pages covering the questions UK owners typically arrive with, from a fixed-fee exit readiness
                assessment and valuation through to management buyouts, growth capital and exit planning.
              </p>
            </FadeIn>
            <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICE_LANDINGS.map((s) => (
                <StaggerItem key={s.slug}>
                  <Link
                    to={`/services/${s.slug}/`}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-navy/10 bg-white p-5 hover:border-accent/40 hover:shadow-md transition-all h-full"
                  >
                    <span className="font-serif text-lg text-navy leading-snug">{s.name}</span>
                    <ArrowRight className="h-4 w-4 text-navy-light group-hover:text-accent-dark group-hover:translate-x-0.5 transition-all mt-1 flex-shrink-0" />
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Sectors hub callout */}
      <section className="bg-white py-20 md:py-24 border-t border-navy/10">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <p className="eyebrow text-navy-light mb-4">Sectors</p>
              <h2 className="font-serif text-display-md text-navy leading-tight mb-6 text-balance">
                Sector-specific pages
              </h2>
              <p className="text-body-lg text-navy-light mb-12 max-w-3xl leading-relaxed">
                Six sector pillars covering 34 niche pages, from cold-chain logistics and dental practices through to
                vertical SaaS and cybersecurity services.
              </p>
            </FadeIn>
            <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
              {SECTORS.map((s) => (
                <StaggerItem key={s.slug}>
                  <Link
                    to={`/sectors/${s.slug}/`}
                    className="group flex items-start justify-between gap-4 rounded-xl border border-navy/10 bg-white p-5 hover:border-accent/40 hover:shadow-md transition-all h-full"
                  >
                    <span className="font-serif text-lg text-navy leading-snug">{s.name}</span>
                    <ArrowRight className="h-4 w-4 text-navy-light group-hover:text-accent-dark group-hover:translate-x-0.5 transition-all mt-1 flex-shrink-0" />
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
            <Link
              to="/sectors/"
              className="inline-flex items-center gap-2 text-sm font-mono text-accent-dark tracking-wide hover:underline"
            >
              Visit the sectors hub
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <LeadMagnetCta />

      {/* CTA */}
      <section className="bg-navy-deepest text-white py-24">
        <div className="container mx-auto px-6">
          <FadeIn>
            <div className="max-w-3xl">
              <h2 className="font-serif text-display-md text-white mb-6 leading-tight text-balance">
                Not sure which one fits yet?
              </h2>
              <p className="text-body-lg text-sand-light mb-10 leading-relaxed">
                Most founders do not start with a clear answer. Arrange a short conversation and we&apos;ll tell you honestly
                which of these, if any, is the right starting point for your business.
              </p>
              <Link
                to="/contact/"
                className="inline-flex items-center gap-2 bg-accent text-navy-deepest px-7 py-3.5 rounded-md font-semibold tracking-wide hover:bg-accent-light transition-all duration-200 hover:-translate-y-0.5"
              >
                Arrange a confidential conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageLayout>
  );
}
