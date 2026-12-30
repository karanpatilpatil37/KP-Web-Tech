import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Compass,
  Gem,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Laptop,
  MessageCircle,
  Palette,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  UserCheck,
  Zap,
} from 'lucide-react';
import {
  CLIENT_TYPES,
  getWhatsAppUrl,
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  PortfolioFilter,
  PortfolioItem,
  SERVICES,
} from '@/src/data/siteData';
import {
  AnimatedImage,
  CountUp,
  Reveal,
} from '@/src/components/MotionPrimitives';
import KTBrandText from '@/src/components/KTBrandText';

interface ServicesPortfolioProps {
  onSelectPortfolio: (item: PortfolioItem) => void;
  onQuickQuote: (serviceValue: string, label: string) => void;
}

const TRUST_STATS = [
  { value: 10, suffix: '+', label: 'Core Digital Services' },
  { value: 7, suffix: '-Step', label: 'Delivery Process' },
  { value: 100, suffix: '%', label: 'Responsive Layouts' },
  { value: 6, suffix: '+', label: 'Industry Solutions' },
];

const TRUST_ITEMS = [
  { icon: Palette, label: 'Professional Design' },
  { icon: Smartphone, label: 'Responsive Technology' },
  { icon: Layers, label: 'Custom Solutions' },
  { icon: ShieldCheck, label: 'Reliable Support' },
];

const ABOUT_PILLARS = [
  {
    icon: Rocket,
    title: 'Mission',
    desc: 'To help businesses and organizations build a strong, professional and effective digital presence using modern technology and creative solutions.',
  },
  {
    icon: Compass,
    title: 'Vision',
    desc: 'To become a trusted digital technology partner for businesses and organizations by delivering practical, innovative and reliable technology solutions.',
  },
  {
    icon: Zap,
    title: 'Our Approach',
    desc: 'We understand requirements, plan structure, design clear UI/UX, develop carefully, test thoroughly, launch and support.',
  },
  {
    icon: Gem,
    title: 'Our Values',
    desc: 'Quality, clear communication, solutions matched to real needs, respect for scope and continuous improvement.',
  },
];

const CLIENT_ICONS = [
  Store,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Rocket,
  Building2,
  UserCheck,
];

export default function ServicesPortfolio({
  onSelectPortfolio,
  onQuickQuote,
}: ServicesPortfolioProps) {
  const [filter, setFilter] = useState<PortfolioFilter>('all');

  const filteredPortfolio =
    filter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.tags.includes(filter));

  return (
    <>
      {/* Animated Key Highlights Strip */}
      <section
        aria-label="Key strengths and highlights"
        className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0a121b]"
      >
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {TRUST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center border-slate-200 text-center lg:border-r lg:last:border-r-0 dark:border-slate-800"
              >
                <span className="font-display text-3xl font-extrabold tracking-tight text-emerald-600 sm:text-4xl dark:text-emerald-400">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </span>
                <span className="mt-1 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 lg:grid-cols-4 dark:border-slate-800">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-center gap-2.5 text-center sm:justify-start sm:text-left"
              >
                <Icon className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Who We Are
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            About <KTBrandText className="text-[1.03em]" />
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            KT Web Tech is a Nagpur-based digital technology company providing
            website, software, mobile application (APK), design, marketing and
            customized digital solutions. We focus on quality, creativity,
            technology, performance and long-term support.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_PILLARS.map(({ icon: Icon, title, desc }, idx) => (
            <Reveal key={title} delay={idx * 0.06}>
              <div className="h-full rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/50">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="border-y border-slate-200 bg-slate-100/60 py-20 dark:border-slate-800 dark:bg-[#0a121b]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Our Services
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Complete digital solutions for businesses, schools, clinics,
              temples and organizations.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 9).map((service, index) => (
              <Reveal key={service.id} delay={(index % 3) * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-950/5 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/50 dark:hover:shadow-black/40">
                  <AnimatedImage src={service.image} alt={service.name}>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 font-display text-xs font-bold tracking-wider text-emerald-300">
                      {service.num}
                    </span>
                  </AnimatedImage>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {service.desc}
                    </p>
                    <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {service.feat}
                    </p>

                    <div className="mt-auto flex items-center gap-2.5 pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          onQuickQuote(service.formValue, service.name)
                        }
                        className="inline-flex flex-1 items-center justify-center rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                      >
                        Get Quote
                      </button>
                      <a
                        href={getWhatsAppUrl(
                          `Hello KT Web Tech, I am interested in ${service.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {SERVICES[9] && (
            <Reveal delay={0.1} className="mt-6">
              <article className="group grid overflow-hidden rounded-2xl border border-emerald-500/25 bg-white shadow-sm transition-all duration-300 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-950/5 lg:grid-cols-12 dark:border-emerald-500/25 dark:bg-[#0d1722] dark:hover:border-emerald-500/50">
                <div className="lg:col-span-5">
                  <AnimatedImage
                    src={SERVICES[9].image}
                    alt={SERVICES[9].name}
                    aspectClass="aspect-[16/9] lg:h-full lg:aspect-auto"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 font-display text-xs font-bold tracking-wider text-emerald-300">
                      {SERVICES[9].num}
                    </span>
                  </AnimatedImage>
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
                    End-to-End Package
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {SERVICES[9].name}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                    {SERVICES[9].desc}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {SERVICES[9].feat}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onQuickQuote(SERVICES[9].formValue, SERVICES[9].name)
                      }
                      className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                    >
                      Get Quote
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        `Hello KT Web Tech, I am interested in ${SERVICES[9].name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </section>

      {/* Portfolio Section */}
      <section
        id="portfolio"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Project Showcase
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Portfolio
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Interactive project concepts — click any card to preview desktop
            &amp; mobile layouts.
            <span className="ml-1.5 text-slate-500">
              (Demo content only)
            </span>
          </p>
        </Reveal>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter portfolio projects"
        >
          {PORTFOLIO_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'text-white dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-800 dark:bg-[#0d1722] dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-tab-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-emerald-600 dark:bg-emerald-500"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPortfolio.map((item) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectPortfolio(item)}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-950/5 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/50 dark:hover:shadow-black/40"
              >
                <AnimatedImage
                  src={item.image}
                  alt={item.name}
                  aspectClass="aspect-[16/10]"
                >
                  <span className="absolute right-3 top-3 rounded-md bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 backdrop-blur-sm">
                    {item.timelineLabel}
                  </span>
                </AnimatedImage>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {item.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-emerald-700 group-hover:underline dark:text-emerald-400">
                    <Laptop className="h-3.5 w-3.5" />
                    Preview desktop &amp; mobile
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Our Clients Section */}
      <section className="border-t border-slate-200 bg-slate-100/60 py-16 dark:border-slate-800 dark:bg-[#0a121b]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Who We Support
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Sample client categories we build for — real logos can be added
              when provided.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CLIENT_TYPES.map((client, idx) => {
              const Icon = CLIENT_ICONS[idx % CLIENT_ICONS.length];
              return (
                <Reveal key={client.label} delay={(idx % 4) * 0.05}>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-400 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-emerald-700 dark:bg-slate-800 dark:text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                        {client.label}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {client.sub}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
