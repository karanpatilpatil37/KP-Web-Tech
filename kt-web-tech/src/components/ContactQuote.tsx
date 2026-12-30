import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  CONSULT_SERVICE_OPTIONS,
  getWhatsAppUrl,
  SERVICE_FORM_OPTIONS,
  SITE,
} from '@/src/data/siteData';
import { submitToGoogleSheet } from '@/src/utils/submitToSheet';
import { Reveal } from '@/src/components/MotionPrimitives';
import KTBrandText from '@/src/components/KTBrandText';

export interface QuotePrefill {
  service?: string;
  details?: string;
  banner?: string;
  stamp: number;
}

interface ContactQuoteProps {
  scopeOptions: string[];
  quotePrefill: QuotePrefill | null;
  onClearPrefill: () => void;
  onSuccess: (title: string, message: string) => void;
  onError: (message: string) => void;
  onCopy: (text: string, label: string) => void;
}

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-[#070d14] dark:text-white dark:placeholder:text-slate-500';
const labelCls =
  'mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300';

export default function ContactQuote({
  scopeOptions,
  quotePrefill,
  onClearPrefill,
  onSuccess,
  onError,
  onCopy,
}: ContactQuoteProps) {
  // Consultation form state
  const [cName, setCName] = useState('');
  const [cMobile, setCMobile] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPreferredTime, setCPreferredTime] = useState('');
  const [cService, setCService] = useState('');
  const [cMessage, setCMessage] = useState('');
  const [cHp, setCHp] = useState('');
  const [cError, setCError] = useState('');
  const [cSuccess, setCSuccess] = useState('');
  const [cLoading, setCLoading] = useState(false);

  // Quote form state
  const [qName, setQName] = useState('');
  const [qBusiness, setQBusiness] = useState('');
  const [qMobile, setQMobile] = useState('');
  const [qEmail, setQEmail] = useState('');
  const [qService, setQService] = useState('');
  const [qDetails, setQDetails] = useState('');
  const [qBudget, setQBudget] = useState('Prefer not to say');
  const [qMethod, setQMethod] = useState('Call');
  const [qHp, setQHp] = useState('');
  const [qError, setQError] = useState('');
  const [qSuccess, setQSuccess] = useState('');
  const [qLoading, setQLoading] = useState(false);

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState('');
  const [newsHp, setNewsHp] = useState('');
  const [newsError, setNewsError] = useState('');
  const [newsSuccess, setNewsSuccess] = useState('');
  const [newsLoading, setNewsLoading] = useState(false);

  // Quick copy state for inline checkmark
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyClick = (key: string, text: string, label: string) => {
    onCopy(text, label);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  useEffect(() => {
    if (!quotePrefill) return;
    if (quotePrefill.service) {
      setQService(quotePrefill.service);
    }
    if (quotePrefill.details) {
      setQDetails(quotePrefill.details);
    }
  }, [quotePrefill]);

  async function handleConsultationSubmit(e: FormEvent) {
    e.preventDefault();
    if (cHp || cLoading) return;
    setCError('');
    setCSuccess('');
    const digits = cMobile.replace(/\D/g, '');
    if (!cName.trim()) {
      setCError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setCError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (cEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.trim())) {
      setCError('Please enter a valid email address.');
      return;
    }
    setCLoading(true);
    try {
      const formattedTime = cPreferredTime
        ? cPreferredTime.replace('T', ' ')
        : '';
      const result = await submitToGoogleSheet({
        formType: 'consultation',
        name: cName.trim(),
        phone: cMobile.trim(),
        email: cEmail.trim(),
        service: cService,
        preferredTime: formattedTime,
        message: cMessage.trim(),
      });
      if (result.status !== 'success') {
        throw new Error(result.error || 'Submission failed');
      }
      setCName('');
      setCMobile('');
      setCEmail('');
      setCPreferredTime('');
      setCService('');
      setCMessage('');
      setCSuccess(
        'Consultation request submitted! We will confirm your slot soon.'
      );
      onSuccess(
        'Consultation Request Received',
        'Thank you! Your consultation request has been saved. We will confirm the slot and contact you shortly.'
      );
    } catch {
      onError(
        'There was an error submitting your request. Please try again or contact us on WhatsApp / phone.'
      );
    } finally {
      setCLoading(false);
    }
  }

  async function handleQuoteSubmit(e: FormEvent) {
    e.preventDefault();
    if (qHp || qLoading) return;
    setQError('');
    setQSuccess('');
    const digits = qMobile.replace(/\D/g, '');
    if (!qName.trim()) {
      setQError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setQError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (qEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(qEmail.trim())) {
      setQError('Please enter a valid email address.');
      return;
    }
    setQLoading(true);
    try {
      const extraMeta = [
        qBusiness.trim() ? `Business: ${qBusiness.trim()}` : '',
        qMethod ? `Preferred Contact: ${qMethod}` : '',
      ].filter(Boolean);
      const fullMessage = [qDetails.trim(), extraMeta.join(' | ')]
        .filter(Boolean)
        .join('\n');

      const result = await submitToGoogleSheet({
        formType: 'quote',
        name: qName.trim(),
        phone: qMobile.trim(),
        email: qEmail.trim(),
        projectType: qService,
        scope: scopeOptions.join(', '),
        budget: qBudget,
        message: fullMessage,
        source: 'KT Web Tech Website',
      });
      if (result.status !== 'success') {
        throw new Error(result.error || 'Submission failed');
      }
      setQName('');
      setQBusiness('');
      setQMobile('');
      setQEmail('');
      setQService('');
      setQDetails('');
      setQBudget('Prefer not to say');
      setQMethod('Call');
      onClearPrefill();
      setQSuccess(
        'Quote request submitted! Our team will review your details and reach out soon.'
      );
      onSuccess(
        'Quote Request Received',
        'Thank you! Your quote request has been saved. Our team will review the details and get back to you soon.'
      );
    } catch {
      onError(
        'There was an error submitting your request. Please try again or contact us on WhatsApp / phone.'
      );
    } finally {
      setQLoading(false);
    }
  }

  async function handleNewsletterSubmit(e: FormEvent) {
    e.preventDefault();
    if (newsHp || newsLoading) return;
    setNewsError('');
    setNewsSuccess('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsEmail.trim())) {
      setNewsError('Please enter a valid email address.');
      return;
    }
    setNewsLoading(true);
    try {
      const result = await submitToGoogleSheet({
        formType: 'newsletter',
        email: newsEmail.trim(),
      });
      if (result.status !== 'success') {
        throw new Error(result.error || 'Submission failed');
      }
      setNewsEmail('');
      setNewsSuccess('Subscribed! Thank you for joining.');
      onSuccess(
        'Subscribed',
        'Thank you for subscribing. You will receive updates from KT Web Tech.'
      );
    } catch {
      onError('Could not subscribe right now. Please try again later.');
    } finally {
      setNewsLoading(false);
    }
  }

  return (
    <>
      {/* Consultation Section */}
      <section
        id="consultation"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Let&apos;s Talk
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Book a Free Consultation
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Share your preferred time — we will confirm the discussion. Or call
            / WhatsApp directly.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#070d14] p-7 text-white dark:border-emerald-500/25">
              <div>
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-green-400/50">
                    <img
                      src={SITE.logoPath}
                      alt="KT Web Tech"
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <div>
                    <KTBrandText onDark className="text-xl" />
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime-300/90">
                      Web &amp; APK Tech
                    </p>
                  </div>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">
                  Prefer a quick call?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Speak directly with KT Web Tech about your website, Android
                  APK, e-commerce store, or custom software requirements.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  <a
                    href={SITE.phonePrimaryHref}
                    className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-3 font-medium text-white transition-colors hover:bg-emerald-500/20"
                  >
                    <Phone className="h-4 w-4 text-emerald-400" />
                    {SITE.phonePrimary}
                  </a>
                  <a
                    href={SITE.phoneSecondaryHref}
                    className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-3 font-medium text-white transition-colors hover:bg-emerald-500/20"
                  >
                    <Phone className="h-4 w-4 text-emerald-400" />
                    {SITE.phoneSecondary}
                  </a>
                </div>
              </div>

              <a
                href={getWhatsAppUrl(
                  'Hello KT Web Tech, I would like to book a free consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-all hover:bg-emerald-400 active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleConsultationSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0d1722]"
            >
              <input
                type="text"
                name="website_url"
                value={cHp}
                onChange={(e) => setCHp(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="consult-name" className={labelCls}>
                    Name *
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={cName}
                    onChange={(e) => setCName(e.target.value)}
                    placeholder="Your full name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="consult-mobile" className={labelCls}>
                    Mobile *
                  </label>
                  <input
                    id="consult-mobile"
                    type="tel"
                    required
                    value={cMobile}
                    onChange={(e) => setCMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="consult-email" className={labelCls}>
                    Email (optional)
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={cEmail}
                    onChange={(e) => setCEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="consult-date" className={labelCls}>
                    Preferred Date / Time
                  </label>
                  <input
                    id="consult-date"
                    type="datetime-local"
                    value={cPreferredTime}
                    onChange={(e) => setCPreferredTime(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="consult-service" className={labelCls}>
                    Service Interest
                  </label>
                  <select
                    id="consult-service"
                    value={cService}
                    onChange={(e) => setCService(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Select service</option>
                    {CONSULT_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="consult-msg" className={labelCls}>
                  Message
                </label>
                <textarea
                  id="consult-msg"
                  rows={3}
                  value={cMessage}
                  onChange={(e) => setCMessage(e.target.value)}
                  placeholder="Tell us briefly about your project..."
                  className={inputCls}
                />
              </div>

              {cError && (
                <p className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
                  {cError}
                </p>
              )}

              {cSuccess && (
                <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                  {cSuccess}
                </p>
              )}

              <button
                type="submit"
                disabled={cLoading}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <Send className="h-4 w-4" />
                {cLoading ? 'Submitting...' : 'Submit Consultation Request'}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Contact Us & Map with One-Click Copy */}
      <section
        id="contact"
        className="border-y border-slate-200 bg-slate-100/60 py-20 dark:border-slate-800 dark:bg-[#0a121b]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Reach Out
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Contact Us
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Get in touch for your website, app, or software needs in Nagpur
              and beyond.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#0d1722]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        <KTBrandText className="text-lg" />
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {SITE.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyClick('addr', SITE.addressFull, 'Address')
                    }
                    aria-label="Copy office address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-emerald-400"
                  >
                    {copiedKey === 'addr' ? (
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="flex flex-1 flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    {[
                      {
                        key: 'p1',
                        num: SITE.phonePrimary,
                        href: SITE.phonePrimaryHref,
                      },
                      {
                        key: 'p2',
                        num: SITE.phoneSecondary,
                        href: SITE.phoneSecondaryHref,
                      },
                    ].map((ph) => (
                      <div
                        key={ph.key}
                        className="flex items-center justify-between gap-2"
                      >
                        <a
                          href={ph.href}
                          className="text-sm font-semibold text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                        >
                          {ph.num}
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyClick(ph.key, ph.num, 'Phone number')
                          }
                          aria-label={`Copy ${ph.num}`}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-400"
                        >
                          {copiedKey === ph.key ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      WhatsApp
                    </p>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-slate-900 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                    >
                      {SITE.phonePrimary}
                    </a>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={SITE.phonePrimaryHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
                  >
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-100 dark:hover:border-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1722]">
                <iframe
                  title="KT Web Tech Location Map - Nagpur"
                  src={SITE.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full flex-1 border-0 lg:min-h-[340px]"
                />
                <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3 text-sm dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    Koradi Road, Nagpur, Maharashtra
                  </span>
                  <a
                    href={SITE.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Get a Free Quote */}
      <section
        id="quote"
        className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Start a Project
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Get a Free Quote
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Share your requirements. Final pricing depends on project scope.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <form
            onSubmit={handleQuoteSubmit}
            noValidate
            className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0d1722]"
          >
            <input
              type="text"
              name="website_url"
              value={qHp}
              onChange={(e) => setQHp(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <AnimatePresence>
              {quotePrefill?.banner && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-5 overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                    <span>{quotePrefill.banner}</span>
                    <button
                      type="button"
                      onClick={onClearPrefill}
                      aria-label="Clear prefill"
                      className="rounded p-0.5 hover:bg-emerald-200/60 dark:hover:bg-emerald-500/20"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-name" className={labelCls}>
                  Full Name *
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={qName}
                  onChange={(e) => setQName(e.target.value)}
                  placeholder="Your full name"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="quote-business" className={labelCls}>
                  Business Name
                </label>
                <input
                  id="quote-business"
                  type="text"
                  value={qBusiness}
                  onChange={(e) => setQBusiness(e.target.value)}
                  placeholder="Company / school / clinic / shop"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="quote-mobile" className={labelCls}>
                  Mobile *
                </label>
                <input
                  id="quote-mobile"
                  type="tel"
                  required
                  value={qMobile}
                  onChange={(e) => setQMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="quote-email" className={labelCls}>
                  Email
                </label>
                <input
                  id="quote-email"
                  type="email"
                  value={qEmail}
                  onChange={(e) => setQEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="quote-service" className={labelCls}>
                  Service
                </label>
                <select
                  id="quote-service"
                  value={qService}
                  onChange={(e) => setQService(e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select a service</option>
                  {SERVICE_FORM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="quote-budget" className={labelCls}>
                    Budget (optional)
                  </label>
                  <select
                    id="quote-budget"
                    value={qBudget}
                    onChange={(e) => setQBudget(e.target.value)}
                    className={inputCls}
                  >
                    <option value="Prefer not to say">Prefer not to say</option>
                    <option value="Under discussion">Under discussion</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-method" className={labelCls}>
                    Preferred Contact
                  </label>
                  <select
                    id="quote-method"
                    value={qMethod}
                    onChange={(e) => setQMethod(e.target.value)}
                    className={inputCls}
                  >
                    <option value="Call">Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="quote-details" className={labelCls}>
                Project Details
              </label>
              <textarea
                id="quote-details"
                rows={4}
                value={qDetails}
                onChange={(e) => setQDetails(e.target.value)}
                placeholder="Describe the pages, features, app requirements, or timeline you have in mind..."
                className={inputCls}
              />
            </div>

            {qError && (
              <p className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">
                {qError}
              </p>
            )}

            {qSuccess && (
              <p className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                {qSuccess}
              </p>
            )}

            <button
              type="submit"
              disabled={qLoading}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              <Send className="h-4 w-4" />
              {qLoading ? 'Submitting...' : 'Get My Quote'}
            </button>
          </form>
        </Reveal>
      </section>

      {/* Newsletter Band */}
      <section className="border-y border-slate-200 bg-slate-100/70 py-12 dark:border-slate-800 dark:bg-[#0a121b]">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Get Digital Tips &amp; Updates
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Optional updates on web, APK apps and digital growth. No spam.
            </p>
          </div>
          <form
            onSubmit={handleNewsletterSubmit}
            noValidate
            className="w-full max-w-sm"
          >
            <input
              type="text"
              name="website_url"
              value={newsHp}
              onChange={(e) => setNewsHp(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <div className="flex gap-2">
              <input
                type="email"
                required
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                className={inputCls}
              />
              <button
                type="submit"
                disabled={newsLoading}
                className="shrink-0 whitespace-nowrap rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                {newsLoading ? 'Submitting...' : 'Subscribe'}
              </button>
            </div>
            {newsError && (
              <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                {newsError}
              </p>
            )}
            {newsSuccess && (
              <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {newsSuccess}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="relative overflow-hidden bg-[#070d14] py-16 text-white">
        <div
          className="tech-grid-bg pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Have a Project in Mind?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-300">
            Let&apos;s turn your idea into a professional digital solution.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#quote"
              className="kt-pulse-glow inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={SITE.phonePrimaryHref}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-emerald-400 hover:text-emerald-300"
            >
              <Phone className="h-4 w-4" />
              Call Us
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-emerald-400 hover:text-emerald-300"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
