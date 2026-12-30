import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ContactQuote, { QuotePrefill } from '@/src/components/ContactQuote';
import ContentSections from '@/src/components/ContentSections';
import EstimatorPricing from '@/src/components/EstimatorPricing';
import FooterAndOverlays, {
  FeedbackModalState,
} from '@/src/components/FooterAndOverlays';
import Header from '@/src/components/Header';
import Hero from '@/src/components/Hero';
import QuickFinder from '@/src/components/QuickFinder';
import ServicesPortfolio from '@/src/components/ServicesPortfolio';
import {
  BlogPost,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from '@/src/data/siteData';

const TRACKED_SECTIONS = [
  'home',
  'about',
  'services',
  'portfolio',
  'pricing',
  'faq',
  'contact',
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kt-dark') === '1';
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const [portfolioModal, setPortfolioModal] = useState<PortfolioItem | null>(
    null
  );
  const [blogModal, setBlogModal] = useState<BlogPost | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [feedbackModal, setFeedbackModal] = useState<FeedbackModalState>({
    open: false,
    type: 'success',
    title: '',
    message: '',
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('kt-dark', isDark ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const scrollToQuote = () => {
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleOption = (label: string) => {
    setSelectedOptions((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleApplyToQuote = (timelineText: string) => {
    if (selectedOptions.length > 0) {
      setQuotePrefill({
        details: `Selected scope: ${selectedOptions.join(', ')}\nEstimated timeline: ${timelineText}`,
        banner: `Scope Helper applied (${selectedOptions.length} features · Est. ${timelineText})`,
        stamp: Date.now(),
      });
    }
    scrollToQuote();
  };

  const handleQuickQuote = (serviceValue: string, label: string) => {
    setQuotePrefill({
      service: serviceValue,
      details: `Enquiry for: ${label}`,
      banner: `Pre-selected service: ${label}`,
      stamp: Date.now(),
    });
    scrollToQuote();
  };

  const handleSelectPlan = (planName: string, formService: string) => {
    setQuotePrefill({
      service: formService,
      details: `Interested in the ${planName} plan. Please share a customized quote and timeline.`,
      banner: `Selected plan: ${planName}`,
      stamp: Date.now(),
    });
    scrollToQuote();
  };

  const handleNavigatePortfolio = (direction: 'prev' | 'next') => {
    if (!portfolioModal) return;
    const idx = PORTFOLIO_ITEMS.findIndex((p) => p.id === portfolioModal.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % PORTFOLIO_ITEMS.length
        : (idx - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length;
    setPortfolioModal(PORTFOLIO_ITEMS[nextIdx]);
  };

  const handleCopy = (text: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(`${label} copied`))
        .catch(() => showToast(`${label}: ${text}`));
    } else {
      showToast(`${label}: ${text}`);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#070d14] dark:text-slate-100">
        <Header
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onOpenSearch={() => setSearchOpen(true)}
          activeSection={activeSection}
        />

        <main>
          <Hero />
          <ServicesPortfolio
            onSelectPortfolio={setPortfolioModal}
            onQuickQuote={handleQuickQuote}
          />
          <EstimatorPricing
            selectedOptions={selectedOptions}
            onToggleOption={handleToggleOption}
            onClearOptions={() => setSelectedOptions([])}
            onApplyToQuote={handleApplyToQuote}
            onSelectPlan={handleSelectPlan}
            onCopy={handleCopy}
          />
          <ContentSections onSelectBlog={setBlogModal} />
          <ContactQuote
            scopeOptions={selectedOptions}
            quotePrefill={quotePrefill}
            onClearPrefill={() => setQuotePrefill(null)}
            onSuccess={(title, message) =>
              setFeedbackModal({ open: true, type: 'success', title, message })
            }
            onError={(message) =>
              setFeedbackModal({
                open: true,
                type: 'error',
                title: 'Something went wrong',
                message,
              })
            }
            onCopy={handleCopy}
          />
        </main>

        <FooterAndOverlays
          portfolioModal={portfolioModal}
          onClosePortfolioModal={() => setPortfolioModal(null)}
          onNavigatePortfolio={handleNavigatePortfolio}
          onCopy={handleCopy}
          onRequestSimilarProject={handleQuickQuote}
          blogModal={blogModal}
          onCloseBlogModal={() => setBlogModal(null)}
          feedbackModal={feedbackModal}
          onCloseFeedbackModal={() =>
            setFeedbackModal((prev) => ({ ...prev, open: false }))
          }
          toastMessage={toastMessage}
        />

        <QuickFinder
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onQuickQuote={handleQuickQuote}
          onSelectPortfolio={setPortfolioModal}
          onSelectBlog={setBlogModal}
        />
      </div>
    </MotionConfig>
  );
}
