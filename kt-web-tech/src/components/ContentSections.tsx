import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Gauge,
  Handshake,
  Layers,
  MessageSquare,
  Palette,
  RefreshCw,
  Search,
  Smartphone,
  Star,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPost,
  FAQS,
  PROCESS_STEPS,
  TESTIMONIALS,
  WHY_CHOOSE,
} from '@/src/data/siteData';
import { AnimatedImage, Reveal } from '@/src/components/MotionPrimitives';
import KTBrandText from '@/src/components/KTBrandText';

interface ContentSectionsProps {
  onSelectBlog: (post: BlogPost) => void;
}

const WHY_ICONS = [
  Layers,
  Cpu,
  Smartphone,
  Gauge,
  Palette,
  Handshake,
  MessageSquare,
  RefreshCw,
];

const TECH_CATEGORIES = [
  'All',
  'Frontend',
  'Backend',
  'Database & Cloud',
  'Mobile APK',
] as const;

type TechCategory = (typeof TECH_CATEGORIES)[number];

const TECH_ITEMS: { name: string; cat: Exclude<TechCategory, 'All'> }[] = [
  { name: 'HTML5', cat: 'Frontend' },
  { name: 'CSS3', cat: 'Frontend' },
  { name: 'JavaScript', cat: 'Frontend' },
  { name: 'Bootstrap', cat: 'Frontend' },
  { name: 'Tailwind CSS', cat: 'Frontend' },
  { name: 'React', cat: 'Frontend' },
  { name: 'Node.js', cat: 'Backend' },
  { name: 'PHP', cat: 'Backend' },
  { name: 'REST APIs', cat: 'Backend' },
  { name: 'MySQL', cat: 'Database & Cloud' },
  { name: 'Supabase', cat: 'Database & Cloud' },
  { name: 'Cloud Services', cat: 'Database & Cloud' },
  { name: 'Android (APK)', cat: 'Mobile APK' },
];

export default function ContentSections({
  onSelectBlog,
}: ContentSectionsProps) {
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0]?.q ?? null);
  const [techCat, setTechCat] = useState<TechCategory>('All');

  const filteredTech =
    techCat === 'All'
      ? TECH_ITEMS
      : TECH_ITEMS.filter((t) => t.cat === techCat);

  const filteredFaqs = FAQS.filter((item) => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* Blog Section with Clickable Reader Cards */}
      <section
        id="blog"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Insights
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Blog
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Practical guides for growing businesses. Click any article to read.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.06}>
              <button
                type="button"
                onClick={() => onSelectBlog(post)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-950/5 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/50 dark:hover:shadow-black/40"
              >
                <AnimatedImage
                  src={post.image}
                  alt={post.title}
                  aspectClass="aspect-[16/10]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {post.cat} · {post.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {post.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-emerald-700 group-hover:underline dark:text-emerald-400">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ Section with Animated Accordion */}
      <section
        id="faq"
        className="border-y border-slate-200 bg-slate-100/60 py-20 dark:border-slate-800 dark:bg-[#0a121b]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
              Answers
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Answers about our services and how to get in touch.
            </p>
          </Reveal>

          <div className="mx-auto mt-8 max-w-md">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search FAQs"
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-[#0d1722] dark:text-white dark:placeholder:text-slate-500"
              />
            </div>
            {faqQuery.trim() && (
              <div className="mt-2 flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {filteredFaqs.length} matching{' '}
                  {filteredFaqs.length === 1 ? 'question' : 'questions'}
                </span>
                <button
                  type="button"
                  onClick={() => setFaqQuery('')}
                  className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>

          <div className="mt-8 space-y-3">
            {filteredFaqs.length === 0 ? (
              <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-[#0d1722] dark:text-slate-400">
                No matching questions found. Try another keyword or contact us
                directly.
              </p>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openFaq === faq.q;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-emerald-300 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/40"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : faq.q)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-slate-900 transition-colors hover:text-emerald-700 sm:text-base dark:text-white dark:hover:text-emerald-400"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen
                            ? 'rotate-180 text-emerald-600 dark:text-emerald-400'
                            : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Feedback Preview
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Testimonials
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            Sample feedback style for layout — real client reviews will replace
            these when available.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 0.06}>
              <figure className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/40">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600/10 font-display text-sm font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                    {item.initials}
                  </span>
                  <div>
                    <figcaption className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </figcaption>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.role}
                    </p>
                  </div>
                </div>

                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  “{item.text}”
                </blockquote>

                <div
                  className="mt-4 flex items-center gap-0.5 text-amber-500"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < item.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why Choose KT Web Tech */}
      <section className="border-y border-slate-200 bg-slate-100/60 py-20 dark:border-slate-800 dark:bg-[#0a121b]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Why Choose <KTBrandText className="text-[1.03em]" />
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <Reveal key={item.title} delay={(idx % 4) * 0.05}>
                  <div className="h-full rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/40">
                    <Icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
            Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Our Process
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            A clear path from discussion to launch and support.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 0.05}>
              <div className="h-full rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/40">
                <span className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Technologies We Use */}
      <section className="border-t border-slate-200 bg-slate-100/60 py-16 dark:border-slate-800 dark:bg-[#0a121b]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Technologies We Use
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Modern tools for reliable web, software, and Android APK
              solutions.
            </p>
          </Reveal>

          <div className="mt-6 flex flex-wrap gap-2">
            {TECH_CATEGORIES.map((cat) => {
              const active = techCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTechCat(cat)}
                  className={`relative whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-800 dark:bg-[#0d1722] dark:text-slate-300'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-cat-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-emerald-600 dark:bg-emerald-500"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="mt-6 flex flex-wrap gap-2.5">
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech) => (
                <motion.span
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-800 dark:bg-[#0d1722] dark:text-slate-200 dark:hover:border-emerald-500/40 dark:hover:text-emerald-300"
                >
                  {tech.name}
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
