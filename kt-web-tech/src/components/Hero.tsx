import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  MessageCircle,
  Phone,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  getWhatsAppUrl,
  MARQUEE_CAPABILITIES,
  SITE,
} from '@/src/data/siteData';
import KTBrandText from '@/src/components/KTBrandText';

const QUICK_ACTIONS = [
  {
    icon: Globe,
    title: 'Website Development',
    sub: 'Business, School, Clinic & Temple',
    msg: 'Hello KT Web Tech, I am interested in Website Development.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App (APK)',
    sub: 'Android & cross-platform apps',
    msg: 'Hello KT Web Tech, I am interested in Mobile App Development.',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce',
    sub: 'Catalogue, cart & payments',
    msg: 'Hello KT Web Tech, I am interested in E-Commerce Development.',
  },
  {
    icon: Zap,
    title: 'Custom Software',
    sub: 'ERP, dashboards & automation',
    msg: 'Hello KT Web Tech, I am interested in Custom Software Development.',
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#070d14]"
    >
      <div
        className="tech-grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <motion.div
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-0 h-[28rem] w-[28rem] rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400"
            >
              Nagpur · Web &amp; APK Tech Partner
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Build Your Digital Future With
              <span className="mt-2.5 flex items-center">
                <KTBrandText className="text-[1.05em]" />
              </span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="mt-4 h-1 w-36 rounded-full bg-gradient-to-r from-slate-400 via-emerald-500 to-lime-400"
              aria-hidden="true"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-slate-700 dark:text-slate-200"
            >
              Websites, Software, Mobile Apps (APK) &amp; Digital Solutions
              Designed for Your Business.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400"
            >
              KT Web Tech provides professional digital solutions for
              businesses, schools, clinics, temples, organizations and
              entrepreneurs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#quote"
                className="kt-pulse-glow inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                Get a Free Quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
              >
                Explore Services
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.36 }}
              className="mt-5 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300"
            >
              <a
                href={SITE.phonePrimaryHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {SITE.phonePrimary}
              </a>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="kt-card-edge rounded-2xl p-[1.5px] shadow-2xl shadow-emerald-950/25 dark:shadow-black/60">
                <div className="overflow-hidden rounded-[15px] bg-[#060d14] p-2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900">
                    <motion.img
                      style={{ y: imageY, scale: imageScale }}
                      src={SITE.heroImagePath}
                      alt="KT Web Tech web analytics dashboard and Android APK showcase"
                      className="kt-ken-burns h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d14]/90 via-[#060d14]/20 to-transparent" />
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="h-12 w-14 shrink-0 overflow-hidden rounded-lg border border-green-400/60 bg-[#060d14] shadow-md">
                          <img
                            src={SITE.logoPath}
                            alt="KT Web Tech"
                            className="h-full w-full object-cover"
                          />
                        </span>
                        <div>
                          <KTBrandText onDark className="text-base" />
                          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-lime-300/95">
                            Web &amp; APK Tech
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle floating highlight card */}
              <div className="kt-float-slow pointer-events-none absolute right-3 -top-3.5 hidden items-center gap-2 rounded-xl border border-emerald-500/35 bg-[#070d14]/95 px-3.5 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md sm:flex">
                <Sparkles className="h-3.5 w-3.5 text-lime-300" />
                <span>Responsive Web &amp; APK</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_ACTIONS.map(({ icon: Icon, title, sub, msg }, idx) => (
            <motion.a
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.35 + idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              href={getWhatsAppUrl(msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/80 p-4 transition-colors duration-200 hover:border-emerald-400 hover:bg-white hover:shadow-md hover:shadow-emerald-900/5 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/50 dark:hover:bg-[#111e2d]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-500/15 dark:text-emerald-400 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {title}
                </h2>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {sub}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Smooth infinite capability marquee */}
      <div className="overflow-hidden border-t border-slate-200 bg-slate-950 py-3 dark:border-slate-800">
        <div className="kt-marquee-track items-center gap-8 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
          {[...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES].map((cap, i) => (
            <span key={`${cap}-${i}`} className="flex shrink-0 items-center gap-8">
              <span>{cap}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
