import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  HelpCircle,
  MessageCircle,
  Phone,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  FAQS,
  getWhatsAppUrl,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  SERVICES,
  SITE,
} from '@/src/data/siteData';

interface QuickFinderProps {
  open: boolean;
  onClose: () => void;
  onQuickQuote: (serviceValue: string, label: string) => void;
  onSelectPortfolio: (item: PortfolioItem) => void;
  onSelectBlog: (post: BlogPost) => void;
}

interface SearchEntry {
  id: string;
  group: 'Services' | 'Portfolio' | 'Articles' | 'FAQs' | 'Quick Actions';
  title: string;
  subtitle: string;
  action: () => void;
}

export default function QuickFinder({
  open,
  onClose,
  onQuickQuote,
  onSelectPortfolio,
  onSelectBlog,
}: QuickFinderProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const entries = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [
      {
        id: 'qa-quote',
        group: 'Quick Actions',
        title: 'Get a Free Quote',
        subtitle: 'Jump to the quote request form',
        action: () => {
          onClose();
          document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'qa-call',
        group: 'Quick Actions',
        title: `Call ${SITE.phonePrimary}`,
        subtitle: 'Speak with KT Web Tech directly',
        action: () => {
          onClose();
          window.location.href = SITE.phonePrimaryHref;
        },
      },
      {
        id: 'qa-wa',
        group: 'Quick Actions',
        title: 'Chat on WhatsApp',
        subtitle: 'Instant message on WhatsApp',
        action: () => {
          onClose();
          const link = document.createElement('a');
          link.href = getWhatsAppUrl();
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      },
      {
        id: 'qa-est',
        group: 'Quick Actions',
        title: 'Project Scope & Timeline Helper',
        subtitle: 'Estimate features and delivery weeks',
        action: () => {
          onClose();
          document
            .getElementById('estimator')
            ?.scrollIntoView({ behavior: 'smooth' });
        },
      },
    ];

    SERVICES.forEach((svc) => {
      list.push({
        id: `svc-${svc.id}`,
        group: 'Services',
        title: svc.name,
        subtitle: svc.feat,
        action: () => {
          onClose();
          onQuickQuote(svc.formValue, svc.name);
        },
      });
    });

    PORTFOLIO_ITEMS.forEach((item) => {
      list.push({
        id: `port-${item.id}`,
        group: 'Portfolio',
        title: item.name,
        subtitle: `${item.categoryLabel} · ${item.timelineLabel}`,
        action: () => {
          onClose();
          onSelectPortfolio(item);
        },
      });
    });

    BLOG_POSTS.forEach((post) => {
      list.push({
        id: `blog-${post.id}`,
        group: 'Articles',
        title: post.title,
        subtitle: `${post.cat} · ${post.readTime}`,
        action: () => {
          onClose();
          onSelectBlog(post);
        },
      });
    });

    FAQS.forEach((faq, idx) => {
      list.push({
        id: `faq-${idx}`,
        group: 'FAQs',
        title: faq.q,
        subtitle: faq.a,
        action: () => {
          onClose();
          document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
        },
      });
    });

    return list;
  }, [onClose, onQuickQuote, onSelectPortfolio, onSelectBlog]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return entries.filter(
        (e) =>
          e.group === 'Quick Actions' ||
          e.group === 'Services' ||
          e.group === 'Portfolio'
      ).slice(0, 12);
    }
    return entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [entries, query]);

  const getGroupIcon = (group: SearchEntry['group']) => {
    switch (group) {
      case 'Services':
        return Wrench;
      case 'Portfolio':
        return Briefcase;
      case 'Articles':
        return BookOpen;
      case 'FAQs':
        return HelpCircle;
      default:
        return ArrowRight;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Quick search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#0d1722]"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
              <Search className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, portfolio, FAQs, articles..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    No matches for &ldquo;{query}&rdquo;.
                  </p>
                  <div className="mt-4 flex justify-center gap-2">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Ask on WhatsApp
                    </a>
                    <a
                      href={SITE.phonePrimaryHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call Us
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-0.5">
                  {filtered.map((item) => {
                    const Icon = getGroupIcon(item.group);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.action}
                        className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                            {item.title}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {item.group} · {item.subtitle}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-slate-600 dark:group-hover:text-emerald-400" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800">
              <span>Press Esc to close</span>
              <span>Ctrl + K to search anytime</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
