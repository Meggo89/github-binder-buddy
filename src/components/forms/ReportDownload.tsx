import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, Download, Loader2 } from 'lucide-react';
import { submitNetlifyForm } from '../../utils/netlifyForms';
import { honeypotFilled, HONEYPOT_FIELD } from '../../utils/formGuards';
import { hasAnalyticsConsent } from '../../utils/consent';

// Gated PDF download for a sector report. The web page itself stays fully open; only the PDF sits
// behind this short form. The server-rendered HTML holds a button, never the PDF address, and the
// whole block is left out of the page's Markdown copy (data-md-skip).
//
// Netlify form "report-download" (fields declared in public/__forms.html). After a successful
// submit the browser remembers the visitor, so later reports show a direct download link instead.

export const REPORT_ACCESS_KEY = 'mastella_report_access';
const MIN_HUMAN_SECONDS = 3;

function rememberAccess() {
  try {
    window.localStorage.setItem(REPORT_ACCESS_KEY, '1');
  } catch {
    // Storage unavailable (private window, blocked site data): they will see the form next time.
  }
}

function hasAccess(): boolean {
  try {
    return window.localStorage.getItem(REPORT_ACCESS_KEY) === '1';
  } catch {
    return false;
  }
}

function startDownload(href: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = '';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const input =
  'w-full bg-white border border-navy/20 rounded-md px-4 py-3 text-navy placeholder:text-navy-light/60 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all';
const label = 'block text-xs font-mono text-navy tracking-widest uppercase mb-2';
const button =
  'inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-light underline underline-offset-4';

type Props = { sector: string; sectorName: string; href: string };

// The sector's display name as it reads mid-sentence: "Nurseries and childcare" becomes
// "nurseries and childcare", while a label that opens with an acronym ("IT, MSP and cyber") is kept.
function inSentence(name: string): string {
  const first = name.split(/[\s,]/)[0];
  return first.length > 1 && first === first.toUpperCase() ? name : name.charAt(0).toLowerCase() + name.slice(1);
}

export function ReportDownload({ sector, sectorName, href }: Props) {
  const sectorText = inSentence(sectorName);
  // Both start false so the server render and the first client render match; the browser flag
  // and a #download link from the hub are read after mount.
  const [unlocked, setUnlocked] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ first_name: '', surname: '', email: '', company: '', role: '' });
  const [futureReports, setFutureReports] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
    setUnlocked(hasAccess());
    if (window.location.hash === '#download') setOpen(true);
  }, []);

  const change = (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.surname.trim() || !form.email.trim() || !form.company.trim()) {
      setStatus('error');
      return;
    }
    const honeypot = new FormData(e.currentTarget).get(HONEYPOT_FIELD);
    const tooFast = (Date.now() - mountedAt.current) / 1000 < MIN_HUMAN_SECONDS;
    // Silent reject, as on the other forms: no submission, no download.
    if (honeypotFilled(typeof honeypot === 'string' ? honeypot : '') || tooFast) {
      setStatus('sent');
      return;
    }
    setStatus('sending');
    try {
      await submitNetlifyForm('report-download', {
        ...form,
        future_reports: futureReports ? 'Yes' : 'No',
        sector,
      });
      rememberAccess();
      if (hasAnalyticsConsent() && window.gtag) window.gtag('event', 'report_download', { sector });
      setStatus('sent');
      setUnlocked(true);
      startDownload(href);
    } catch {
      setStatus('error');
    }
  };

  const directLink = (
    <a
      href={href}
      download
      onClick={() => {
        if (hasAnalyticsConsent() && window.gtag) window.gtag('event', 'report_download', { sector });
      }}
      className={button}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download the full report (PDF)
    </a>
  );

  return (
    <div id="download" data-md-skip="" className="mb-8 scroll-mt-24">
      {status === 'sent' ? (
        <div className="max-w-xl rounded-xl border border-navy/10 bg-sand-light p-6">
          <p className="flex items-start gap-3 text-navy leading-relaxed">
            <CheckCircle className="h-5 w-5 text-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Thank you. Your download has started. If you ticked the box, we&apos;ll email you when the 2027 update and new deals in {sectorText} are out.
            </span>
          </p>
          <div className="mt-4">{directLink}</div>
        </div>
      ) : unlocked ? (
        directLink
      ) : (
        <>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="report-download-form" className={button}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Get the full report and sector updates
          </button>
          {open && (
            <form
              id="report-download-form"
              name="report-download"
              method="POST"
              onSubmit={submit}
              className="mt-5 max-w-xl rounded-xl border border-accent/40 bg-sand-light p-6 space-y-4"
            >
              <h2 className="font-serif text-xl text-navy leading-snug">
                Get the full report as a PDF, plus the 2027 update and new deals in {sectorText} by email
              </h2>
              <input type="hidden" name="form-name" value="report-download" />
              <input type="hidden" name="sector" value={sector} />
              <p className="hidden">
                <label>
                  Don&apos;t fill this out if you&apos;re human: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>
              {status === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-md text-sm">
                  Please fill in the required fields. If it still fails, email leo@mastellagroup.com.
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rd-first-name" className={label}>First name *</label>
                  <input id="rd-first-name" name="first_name" value={form.first_name} onChange={change} required maxLength={60} autoComplete="given-name" className={input} />
                </div>
                <div>
                  <label htmlFor="rd-surname" className={label}>Surname *</label>
                  <input id="rd-surname" name="surname" value={form.surname} onChange={change} required maxLength={60} autoComplete="family-name" className={input} />
                </div>
                <div>
                  <label htmlFor="rd-email" className={label}>Work email *</label>
                  <input id="rd-email" name="email" type="email" value={form.email} onChange={change} required maxLength={254} autoComplete="email" className={input} />
                </div>
                <div>
                  <label htmlFor="rd-company" className={label}>Company *</label>
                  <input id="rd-company" name="company" value={form.company} onChange={change} required maxLength={120} autoComplete="organization" className={input} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="rd-role" className={label}>Role</label>
                  <input id="rd-role" name="role" value={form.role} onChange={change} maxLength={100} autoComplete="organization-title" className={input} />
                </div>
              </div>
              <label className="flex items-start gap-3 text-sm text-navy cursor-pointer">
                <input
                  type="checkbox"
                  name="future_reports"
                  checked={futureReports}
                  onChange={(e) => setFutureReports(e.target.checked)}
                  className="mt-0.5 rounded border-navy/30 text-accent focus:ring-accent"
                />
                Yes, send me the 2027 update and new deals in {sectorText}
              </label>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-md hover:bg-accent-dark transition-colors disabled:opacity-60"
              >
                {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Download className="h-4 w-4" aria-hidden="true" />}
                Download the report
              </button>
            </form>
          )}
        </>
      )}
    </div>
  );
}
