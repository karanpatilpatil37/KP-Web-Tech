import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  MessageCircle,
  Monitor,
  Phone,
  Share2,
  Smartphone,
  X,
  XCircle,
} from 'lucide-react';
import {
  BlogPost,
  getWhatsAppUrl,
  PortfolioItem,
  SITE,
} from '@/src/data/siteData';
import KTBrandText from '@/src/components/KTBrandText';

export interface FeedbackModalState {
  open: boolean;
  type: 'success' | 'error';
  title: string;
  message: string;
}

interface FooterAndOverlaysProps {
  portfolioModal: PortfolioItem | null;
  onClosePortfolioModal: () => void;
  onNavigatePortfolio: (direction: 'prev' | 'next') => void;
  onCopy: (text: string, label: string) => void;
  onRequestSimilarProject: (serviceValue: string, label: string) => void;
  blogModal: BlogPost | null;
  onCloseBlogModal: () => void;
  feedbackModal: FeedbackModalState;
  onCloseFeedbackModal: () => void;
  toastMessage: string | null;
}

type LegalType = 'privacy' | 'terms' | null;

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const FOOTER_SERVICES = [
  'Website Design',
  'Website Development',
  'E-Commerce',
  'School Website',
  'Clinic Website',
  'Temple Website',
  'Mobile App (APK)',
  'Digital Marketing',
];

export default function FooterAndOverlays({
  portfolioModal,
  onClosePortfolioModal,
  onNavigatePortfolio,
  onCopy,
  onRequestSimilarProject,
  blogModal,
  onCloseBlogModal,
  feedbackModal,
  onCloseFeedbackModal,
  toastMessage,
}: FooterAndOverlaysProps) {
  const [showTop, setShowTop] = useState(false);
  const [cookieOk, setCookieOk] = useState(true);
  const [legalModal, setLegalModal] = useState<LegalType>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>(
    'desktop'
  );

  useEffect(() => {
    if (portfolioModal) {
      setPreviewDevice('desktop');
    }
  }, [portfolioModal]);

  useEffect(() => {
    try {
      setCookieOk(localStorage.getItem('kt-cookie-ok') === '1');
    } catch {
      setCookieOk(true);
    }
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClosePortfolioModal();
        onCloseBlogModal();
        onCloseFeedbackModal();
        setLegalModal(null);
      } else if (portfolioModal && e.key === 'ArrowRight') {
        onNavigatePortfolio('next');
      } else if (portfolioModal && e.key === 'ArrowLeft') {
        onNavigatePortfolio('prev');
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [
    portfolioModal,
    onNavigatePortfolio,
    onClosePortfolioModal,
    onCloseBlogModal,
    onCloseFeedbackModal,
  ]);

  const acceptCookies = () => {
    setCookieOk(true);
    try {
      localStorage.setItem('kt-cookie-ok', '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <>
      <footer className="border-t border-slate-800 bg-[#050a10] pb-24 pt-14 text-slate-300 md:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-[#060d14] ring-1 ring-green-400/55 shadow-md">
                  <img
                    src={SITE.logoPath}
                    alt="KT Web Tech Logo"
                    className="h-full w-full object-cover"
                  />
                </span>
                <div>
                  <KTBrandText onDark className="text-xl" />
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-lime-300/90">
                    Web &amp; APK Tech
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Your Digital Partner for Web, Android APK, Software &amp;
                Technology.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                {SITE.addressFull}
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 transition-colors hover:text-emerald-400"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Services
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {FOOTER_SERVICES.map((svc) => (
                  <li key={svc}>
                    <a
                      href="#services"
                      className="text-slate-400 transition-colors hover:text-emerald-400"
                    >
                      {svc}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Contact
              </h3>
              <div className="mt-4 space-y-2 text-sm">
                <a
                  href={SITE.phonePrimaryHref}
                  className="block text-slate-300 hover:text-emerald-400"
                >
                  {SITE.phonePrimary}
                </a>
                <a
                  href={SITE.phoneSecondaryHref}
                  className="block text-slate-300 hover:text-emerald-400"
                >
                  {SITE.phoneSecondary}
                </a>
                <p className="pt-1 text-xs text-slate-500">
                  Nagpur, Maharashtra, India
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={SITE.phonePrimaryHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-semibold text-white hover:border-emerald-400 hover:text-emerald-300"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 KT Web Tech. All Rights Reserved.</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="transition-colors hover:text-emerald-400"
              >
                Privacy Policy
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="transition-colors hover:text-emerald-400"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Action Buttons */}
      <div className="fixed bottom-6 right-5 z-30 hidden flex-col items-end gap-2.5 md:flex">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.75, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.75, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-lg transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#0d1722] dark:text-slate-200 dark:hover:border-emerald-400"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="kt-pulse-glow inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-950/20 transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href={SITE.phonePrimaryHref}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-md transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#0d1722] dark:text-slate-100"
        >
          <Phone className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          Call
        </a>
        <a
          href="#quote"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-md transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#0d1722] dark:text-slate-100"
        >
          <ClipboardList className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          Quote
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-[#070d14]/95"
      >
        <a
          href={SITE.phonePrimaryHref}
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
        >
          <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          Call
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 border-x border-slate-200 py-2.5 text-[11px] font-semibold text-emerald-700 dark:border-slate-800 dark:text-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href="#quote"
          className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
        >
          <ClipboardList className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          Quote
        </a>
      </nav>

      {/* Subtle Copy Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-xl ring-1 ring-emerald-500/40 md:bottom-8"
          >
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Cookie Consent Bar */}
      <AnimatePresence>
        {!cookieOk && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            className="fixed bottom-16 left-4 right-4 z-30 mx-auto flex max-w-2xl flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:flex-row sm:items-center md:bottom-6 md:left-6 md:right-auto dark:border-slate-700 dark:bg-[#0d1722]"
          >
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              This site uses local storage to remember your theme preference. No
              third-party tracking cookies are added by KT Web Tech.
            </p>
            <button
              type="button"
              onClick={acceptCookies}
              className="shrink-0 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
            >
              Got it
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Portfolio Preview Modal with Desktop/Mobile Toggle */}
      <AnimatePresence>
        {portfolioModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
              onClick={onClosePortfolioModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0d1722]"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
                <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      previewDevice === 'desktop'
                        ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-800 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      previewDevice === 'mobile'
                        ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-800 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigatePortfolio('prev')}
                    aria-label="Previous concept"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigatePortfolio('next')}
                    aria-label="Next concept"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onCopy(
                        `${portfolioModal.name} — ${portfolioModal.details} (KT Web Tech: ${SITE.phonePrimary})`,
                        'Concept summary'
                      )
                    }
                    aria-label="Copy concept summary"
                    title="Copy concept summary"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onClosePortfolioModal}
                    aria-label="Close"
                    className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex justify-center bg-slate-950 p-5">
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className={`overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl ${
                    previewDevice === 'desktop'
                      ? 'aspect-[16/9] w-full rounded-lg'
                      : 'aspect-[9/16] w-56 rounded-[1.75rem] border-[6px] border-slate-800'
                  }`}
                >
                  <img
                    src={portfolioModal.image}
                    alt={portfolioModal.name}
                    className="kt-ken-burns h-full w-full object-cover"
                  />
                </motion.div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {portfolioModal.categoryLabel}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    Typical: {portfolioModal.timelineLabel}
                  </span>
                </div>
                <h3
                  id="portfolio-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {portfolioModal.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {portfolioModal.details}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {portfolioModal.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const svc = portfolioModal.formValue;
                      const lbl = portfolioModal.name;
                      onClosePortfolioModal();
                      onRequestSimilarProject(svc, lbl);
                    }}
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
                  >
                    Request Similar Project
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      `Hello KT Web Tech, I would like to discuss a ${portfolioModal.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-200"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Blog Article Reader Modal */}
      <AnimatePresence>
        {blogModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
              onClick={onCloseBlogModal}
            />
            <motion.article
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0d1722]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                <img
                  src={blogModal.image}
                  alt={blogModal.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={onCloseBlogModal}
                  aria-label="Close article"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-slate-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {blogModal.cat} · {blogModal.date} · {blogModal.readTime}
                </p>
                <h3
                  id="blog-modal-title"
                  className="mt-2 font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white"
                >
                  {blogModal.title}
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {blogModal.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#070d14]">
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    Key Takeaways
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {blogModal.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const title = blogModal.title;
                      onCloseBlogModal();
                      onRequestSimilarProject('Website Development', title);
                    }}
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
                  >
                    Discuss Your Project
                  </button>
                  <button
                    type="button"
                    onClick={onCloseBlogModal}
                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>

      {/* Global Success / Error Feedback Modal */}
      <AnimatePresence>
        {feedbackModal.open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
              onClick={onCloseFeedbackModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-2xl dark:border-slate-700 dark:bg-[#0d1722]"
            >
              <button
                type="button"
                onClick={onCloseFeedbackModal}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/15">
                {feedbackModal.type === 'success' ? (
                  <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
                )}
              </div>
              <h3
                id="feedback-modal-title"
                className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white"
              >
                {feedbackModal.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {feedbackModal.message}
              </p>
              <button
                type="button"
                onClick={onCloseFeedbackModal}
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
              >
                {feedbackModal.type === 'success' ? 'Done' : 'Close'}
              </button>
              <p className="mt-4 text-xs text-slate-500">
                <KTBrandText className="text-xs" /> · Nagpur
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Privacy Policy / Terms Modal */}
      <AnimatePresence>
        {legalModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
              onClick={() => setLegalModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#0d1722]"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {legalModal === 'privacy'
                    ? 'Privacy Policy'
                    : 'Terms & Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  aria-label="Close"
                  className="rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {legalModal === 'privacy' ? (
                  <>
                    <p>
                      KT Web Tech collects information you voluntarily submit
                      through our quote, consultation, or newsletter forms
                      solely to respond to your enquiry and provide requested
                      updates.
                    </p>
                    <p>
                      We do not sell your personal details. For questions or to
                      request removal of submitted enquiry details, call{' '}
                      {SITE.phonePrimary}.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Sample portfolio previews, client categories, blog posts,
                      and testimonials shown on this site are for layout and
                      capability demonstration unless marked otherwise.
                    </p>
                    <p>
                      Project timelines, deliverables, and pricing are finalized
                      in writing based on mutually agreed requirements.
                    </p>
                  </>
                )}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
