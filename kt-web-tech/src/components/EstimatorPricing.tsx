import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  LayoutGrid,
  MessageCircle,
  Minus,
  Table2,
} from 'lucide-react';
import {
  ESTIMATOR_OPTIONS,
  getWhatsAppUrl,
  PRICING_PLANS,
} from '@/src/data/siteData';
import { Reveal } from '@/src/components/MotionPrimitives';

interface EstimatorPricingProps {
  selectedOptions: string[];
  onToggleOption: (label: string) => void;
  onClearOptions: () => void;
  onApplyToQuote: (timelineText: string) => void;
  onSelectPlan: (planName: string, formService: string) => void;
  onCopy: (text: string, label: string) => void;
}

const COMPARE_ROWS: {
  feature: string;
  values: [boolean | string, boolean | string, boolean | string, boolean | string];
}[] = [
  { feature: 'Responsive Multi-Page Design', values: [true, true, true, true] },
  { feature: 'Contact & Enquiry Form', values: [true, true, true, true] },
  { feature: 'WhatsApp & Call Integration', values: [true, true, true, true] },
  { feature: 'Basic SEO Setup', values: [true, true, true, true] },
  { feature: 'Portfolio / Photo Gallery', values: [false, true, true, true] },
  { feature: 'Google Maps Embed', values: [false, true, true, true] },
  { feature: 'E-Commerce / Cart / Payments', values: [false, false, true, true] },
  { feature: 'Admin Panel / Dashboard', values: [false, false, true, true] },
  { feature: 'Android App (APK) / ERP', values: [false, false, 'Optional', true] },
  { feature: 'Custom API Integrations', values: [false, false, true, true] },
  { feature: 'Delivery Approach', values: ['Standard', 'Standard', 'Phased', 'Custom'] },
];

export default function EstimatorPricing({
  selectedOptions,
  onToggleOption,
  onClearOptions,
  onApplyToQuote,
  onSelectPlan,
  onCopy,
}: EstimatorPricingProps) {
  const [pricingView, setPricingView] = useState<'cards' | 'compare'>('cards');

  const chosenMeta = ESTIMATOR_OPTIONS.filter((opt) =>
    selectedOptions.includes(opt.label)
  );
  const totalWeeks = chosenMeta.reduce((acc, o) => acc + o.weeks, 0);
  const totalWeight = chosenMeta.reduce((acc, o) => acc + o.weight, 0);

  const estimatedTimeline =
    selectedOptions.length === 0
      ? '—'
      : totalWeeks <= 2
        ? '2–3 weeks'
        : totalWeeks <= 5
          ? '3–6 weeks'
          : totalWeeks <= 9
            ? '6–10 weeks'
            : '10+ weeks';

  const complexityLabel =
    selectedOptions.length === 0
      ? 'Select features'
      : totalWeight <= 2
        ? 'Starter Scope'
        : totalWeight <= 5
          ? 'Business Scope'
          : 'Advanced / Custom Scope';

  const scopeSummaryText =
    selectedOptions.length > 0
      ? `KT Web Tech — Project Scope Brief\n` +
        `================================\n` +
        `Complexity: ${complexityLabel}\n` +
        `Estimated Timeline: ${estimatedTimeline}\n` +
        `Selected Features (${selectedOptions.length}):\n` +
        selectedOptions.map((o) => `- ${o}`).join('\n') +
        `\n\nContact: +91 92254 05902 / +91 86689 14801\n` +
        `Location: Nagpur, Maharashtra, India\n` +
        `Note: Rough estimate only; final pricing depends on requirements.`
      : '';

  const whatsappScopeText =
    selectedOptions.length > 0
      ? `Hello KT Web Tech, I outlined my project using the Scope Helper:\n• Features: ${selectedOptions.join(', ')}\n• Estimated timeline: ${estimatedTimeline}\nPlease share a quote and next steps.`
      : 'Hello KT Web Tech, I would like help estimating my project scope.';

  const handleDownloadBrief = () => {
    if (!scopeSummaryText) return;
    const blob = new Blob([scopeSummaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KT-Web-Tech-Project-Brief.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderCell = (val: boolean | string) => {
    if (val === true) {
      return (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
          <Check className="h-3.5 w-3.5" />
        </span>
      );
    }
    if (val === false) {
      return <Minus className="mx-auto h-4 w-4 text-slate-300 dark:text-slate-700" />;
    }
    return (
      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        {val}
      </span>
    );
  };

  return (
    <>
      {/* Project Scope & Timeline Helper */}
      <section
        id="estimator"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <Reveal>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-[#0d1722]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                Interactive Scope Planner
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Project Scope &amp; Timeline Helper
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                Select features to see a rough delivery estimate, download your
                project brief, send it on WhatsApp, or pre-fill the quote form.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {ESTIMATOR_OPTIONS.map((option) => {
                const selected = selectedOptions.includes(option.label);
                return (
                  <motion.button
                    key={option.label}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    aria-pressed={selected}
                    onClick={() => onToggleOption(option.label)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-sm font-medium transition-all ${
                      selected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-emerald-500/40'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        selected
                          ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#070d14]">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {complexityLabel}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      <Clock className="h-4 w-4" />
                      Est. Timeline: {estimatedTimeline}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {selectedOptions.length > 0
                      ? `${selectedOptions.length} selected: ${selectedOptions.join(', ')}`
                      : 'Select options above. Final timeline and pricing depend on detailed requirements.'}
                  </p>
                </div>

                {selectedOptions.length > 0 && (
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onCopy(scopeSummaryText, 'Project brief')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#0d1722] dark:text-slate-200"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadBrief}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#0d1722] dark:text-slate-200"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Save Brief
                    </button>
                    <button
                      type="button"
                      onClick={onClearOptions}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <a
                  href={getWhatsAppUrl(whatsappScopeText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#0d1722] dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => onApplyToQuote(estimatedTimeline)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-[0.98] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                >
                  Request Official Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Pricing Plans with Cards / Compare Matrix Toggle */}
      <section
        id="pricing"
        className="border-y border-slate-200 bg-slate-100/60 py-20 dark:border-slate-800 dark:bg-[#0a121b]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-400">
                Flexible Engagement
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Pricing Plans
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                Contact for pricing based on your requirements. Switch views to
                compare packages side-by-side.
              </p>
            </Reveal>

            <div className="inline-flex self-start rounded-lg border border-slate-200 bg-white p-1 sm:self-auto dark:border-slate-700 dark:bg-[#0d1722]">
              <button
                type="button"
                onClick={() => setPricingView('cards')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  pricingView === 'cards'
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Plans
              </button>
              <button
                type="button"
                onClick={() => setPricingView('compare')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  pricingView === 'compare'
                    ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Table2 className="h-3.5 w-3.5" />
                Compare
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {pricingView === 'cards' ? (
              <motion.div
                key="pricing-cards"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
              >
                {PRICING_PLANS.map((plan) => (
                  <div
                    key={plan.name}
                    className={`flex h-full flex-col rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                      plan.featured
                        ? 'border-emerald-500 bg-white shadow-lg shadow-emerald-950/5 ring-1 ring-emerald-500/30 dark:border-emerald-400 dark:bg-[#0d1722] dark:ring-emerald-400/20'
                        : 'border-slate-200 bg-white hover:border-emerald-400 dark:border-slate-800 dark:bg-[#0d1722] dark:hover:border-emerald-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          Popular
                        </span>
                      )}
                    </div>

                    <p className="mt-3 font-display text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                      {plan.priceLabel}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {plan.audience}
                    </p>

                    <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-slate-200 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.name, plan.formService)}
                      className={`mt-6 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                        plan.featured
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400'
                          : 'border border-slate-300 text-slate-800 hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-300'
                      }`}
                    >
                      {plan.ctaLabel}
                    </button>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="pricing-table"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24 }}
                className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1722]"
              >
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#070d14]">
                      <th className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Feature
                      </th>
                      {PRICING_PLANS.map((plan) => (
                        <th
                          key={plan.name}
                          className="px-4 py-4 text-center font-display text-sm font-bold text-slate-900 dark:text-white"
                        >
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {COMPARE_ROWS.map((row) => (
                      <tr key={row.feature}>
                        <td className="px-5 py-3 font-medium text-slate-700 dark:text-slate-300">
                          {row.feature}
                        </td>
                        {row.values.map((v, idx) => (
                          <td key={idx} className="px-4 py-3 text-center">
                            {renderCell(v)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-[#070d14]">
                      <td className="px-5 py-4 text-xs text-slate-500">
                        Select a plan to pre-fill quote
                      </td>
                      {PRICING_PLANS.map((plan) => (
                        <td key={plan.name} className="px-3 py-4 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              onSelectPlan(plan.name, plan.formService)
                            }
                            className={`inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                              plan.featured
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950'
                                : 'border border-slate-300 text-slate-800 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-200'
                            }`}
                          >
                            Choose
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tfoot>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
