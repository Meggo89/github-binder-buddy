import { ButtonAnchor } from './ui';

// The Exit Brief newsletter on Substack. A plain link button: no embed, script or cookie from
// Substack is loaded on this site, so the cookie consent set-up and the CSP are unchanged.
export const SUBSCRIBE_URL = 'https://leomeggitt.substack.com/subscribe';

const COPY = 'Research on UK business sales, buyers and exit readiness, by email. Free, and you can unsubscribe at any time.';

type Props = { variant?: 'light' | 'footer'; className?: string };

// data-md-skip keeps the block out of the page's Markdown copy, as with other page chrome.
export function SubscribeBlock({ variant = 'light', className = '' }: Props) {
  const footer = variant === 'footer';
  return (
    <div
      data-md-skip=""
      className={[
        'rounded-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6',
        footer ? 'border border-[#FFFFFF]/10 bg-[#FFFFFF]/[0.03]' : 'border border-navy/10 bg-sand-light my-12',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="max-w-xl">
        <h3 className={`font-serif text-2xl leading-tight mb-2 ${footer ? 'text-[#FAF7F2]' : 'text-navy'}`}>The Exit Brief</h3>
        <p className={`text-sm leading-relaxed ${footer ? 'text-[#FAF7F2]/75' : 'text-navy-light'}`}>{COPY}</p>
      </div>
      <ButtonAnchor
        href={SUBSCRIBE_URL}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        className="shrink-0 self-start md:self-auto"
      >
        Subscribe on Substack
      </ButtonAnchor>
    </div>
  );
}
