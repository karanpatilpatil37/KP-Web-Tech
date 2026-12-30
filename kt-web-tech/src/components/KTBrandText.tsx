import { useId } from 'react';

interface KTBrandTextProps {
  /** Force the glowing chrome-silver + neon-green dark-surface emblem */
  onDark?: boolean;
  /** Optional wordmark suffix next to the KT graphic emblem */
  suffix?: 'web-tech' | 'apk-tech' | 'kt-only';
  /** Extra Tailwind sizing/spacing classes */
  className?: string;
}

function KTGraphicMark({
  variant,
  uid,
}: {
  variant: 'light' | 'dark';
  uid: string;
}) {
  const kGradId = `kt-k-${variant}-${uid}`;
  const tGradId = `kt-t-${variant}-${uid}`;
  const arcGradId = `kt-arc-${variant}-${uid}`;
  const strokeK = variant === 'dark' ? '#f8fafc' : '#0f172a';
  const strokeT = variant === 'dark' ? '#d9f99d' : '#14532d';

  return (
    <svg
      viewBox="0 0 112 64"
      fill="none"
      aria-hidden="true"
      className={`kt-svg-glow inline-block h-[1.12em] w-auto shrink-0 align-middle ${
        variant === 'dark' ? 'kt-svg-dark-only' : 'kt-svg-light-only'
      }`}
    >
      <defs>
        <linearGradient id={kGradId} x1="0" y1="0" x2="0" y2="1">
          {variant === 'dark' ? (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="38%" stopColor="#cbd5e1" />
              <stop offset="56%" stopColor="#64748b" />
              <stop offset="82%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#94a3b8" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="42%" stopColor="#475569" />
              <stop offset="60%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#334155" />
            </>
          )}
        </linearGradient>

        <linearGradient id={tGradId} x1="0" y1="0" x2="0.2" y2="1">
          {variant === 'dark' ? (
            <>
              <stop offset="0%" stopColor="#d9f99d" />
              <stop offset="32%" stopColor="#4ade80" />
              <stop offset="68%" stopColor="#16a34a" />
              <stop offset="100%" stopColor="#86efac" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="42%" stopColor="#16a34a" />
              <stop offset="78%" stopColor="#15803d" />
              <stop offset="100%" stopColor="#22c55e" />
            </>
          )}
        </linearGradient>

        <linearGradient id={arcGradId} x1="0" y1="0" x2="1" y2="0">
          {variant === 'dark' ? (
            <>
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.2" />
              <stop offset="45%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#a3e635" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#16a34a" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Dynamic swoosh arc echoing the KT logo */}
      <path
        d="M6 52C28 60 66 54 102 18"
        stroke={`url(#${arcGradId})`}
        strokeWidth="4.2"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M52 10C72 3 93 6 105 18"
        stroke={`url(#${tGradId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Faceted Italic Chrome K */}
      <path
        d="M17 11H31L27 29L45 11H62L39 32L52 53H37L27 36L23 53H9L17 11Z"
        fill={`url(#${kGradId})`}
        stroke={strokeK}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Specular diagonal bevel on K */}
      <path
        d="M19 14H28L25 26"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity={variant === 'dark' ? 0.65 : 0.25}
      />

      {/* Faceted Italic Neon-Green T */}
      <path
        d="M58 11H104L101 23H84L77 53H63L70 23H55L58 11Z"
        fill={`url(#${tGradId})`}
        stroke={strokeT}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Specular highlight edge on T crossbar */}
      <path
        d="M61 14H99"
        stroke="#ecfccb"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity={variant === 'dark' ? 0.8 : 0.45}
      />
    </svg>
  );
}

export default function KTBrandText({
  onDark = false,
  suffix = 'web-tech',
  className = '',
}: KTBrandTextProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap leading-none ${
        onDark ? 'kt-on-dark' : ''
      } ${className}`}
    >
      <span className="sr-only">KT</span>
      <KTGraphicMark variant="light" uid={uid} />
      <KTGraphicMark variant="dark" uid={uid} />
      {suffix === 'web-tech' && (
        <span className="kt-font-brand inline-flex items-baseline gap-1.5 text-[0.76em] font-extrabold uppercase tracking-[0.04em]">
          <span className="kt-wordmark-web">Web</span>
          <span className="kt-wordmark-tech">Tech</span>
        </span>
      )}
      {suffix === 'apk-tech' && (
        <span className="kt-font-brand inline-flex items-baseline gap-1.5 text-[0.68em] font-extrabold uppercase tracking-[0.06em]">
          <span className="kt-wordmark-web">Web &amp; APK</span>
          <span className="kt-wordmark-tech">Tech</span>
        </span>
      )}
    </span>
  );
}
