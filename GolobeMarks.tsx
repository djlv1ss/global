import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function GolobeLogo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#112211]';
  const planeColor = '#8dd3bb';

  return (
    <span className={`inline-flex items-center font-display text-[26px] font-bold tracking-[-0.04em] leading-none whitespace-nowrap shrink-0 select-none ${textColor} ${className}`}>
      g
      <span className="relative inline-flex items-center justify-center mx-[1px]">
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="translate-y-[1px]"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.8" />
          <path
            d="M15.6 8.4L6.8 11.7L10.3 13.1L11.7 16.6L15.6 8.4Z"
            fill={planeColor}
          />
        </svg>
      </span>
      lobe
    </span>
  );
}

interface PosterProps {
  theme: 'tokyo' | 'dubai' | 'sydney';
  className?: string;
}

export function DestinationPoster({ theme, className = '' }: PosterProps) {
  if (theme === 'tokyo') {
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br from-[#17332d] via-[#112211] to-[#234d42] ${className}`}>
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <circle cx="78" cy="36" r="20" fill="#ff8682" fillOpacity="0.82" />
          <path d="M58 106 L64 42 L70 106 Z" fill="#cdeae1" fillOpacity="0.9" />
          <rect x="52" y="64" width="24" height="4" rx="1" fill="#8dd3bb" />
          <rect x="56" y="49" width="16" height="3" rx="1" fill="#8dd3bb" />
          <path d="M10 106 Q36 82 64 90 T118 80 L118 120 L0 120 Z" fill="#0c190c" fillOpacity="0.55" />
          <path d="M18 106 L18 76 L32 76 L32 106 Z" fill="#1e4036" />
          <path d="M84 106 L84 68 L104 68 L104 106 Z" fill="#21463b" />
          <circle cx="24" cy="84" r="1.5" fill="#8dd3bb" />
          <circle cx="94" cy="76" r="1.5" fill="#cdeae1" />
          <circle cx="94" cy="86" r="1.5" fill="#cdeae1" />
        </svg>
      </div>
    );
  }

  if (theme === 'dubai') {
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br from-[#1d3f37] via-[#132922] to-[#325b4d] ${className}`}>
        <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
          <circle cx="34" cy="38" r="18" fill="#f3c98b" fillOpacity="0.82" />
          <path d="M56 112 L59 18 L61 18 L64 112 Z" fill="#cdeae1" />
          <path d="M48 112 L52 54 L56 112 Z" fill="#8dd3bb" fillOpacity="0.85" />
          <path d="M64 112 L68 48 L72 112 Z" fill="#8dd3bb" fillOpacity="0.7" />
          <path d="M76 112 Q96 86 80 60 L78 112 Z" fill="#e5f4ee" fillOpacity="0.82" />
          <path d="M0 100 Q40 88 76 96 T120 92 L120 120 L0 120 Z" fill="#0d1d17" fillOpacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-[#1a434a] via-[#112a2e] to-[#286058] ${className}`}>
      <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <circle cx="84" cy="34" r="15" fill="#cdeae1" fillOpacity="0.78" />
        <path d="M22 92 Q42 48 64 92 Z" fill="#f1f7f5" fillOpacity="0.92" />
        <path d="M48 92 Q66 56 84 92 Z" fill="#cdeae1" fillOpacity="0.9" />
        <path d="M74 92 Q88 64 102 92 Z" fill="#8dd3bb" fillOpacity="0.85" />
        <rect x="0" y="92" width="120" height="28" fill="#0f2f35" />
        <path d="M16 102 H52 M66 107 H106 M28 112 H76" stroke="#8dd3bb" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.55" />
      </svg>
    </div>
  );
}

export function MailboxIllustration() {
  return (
    <svg viewBox="0 0 340 240" className="w-full max-w-[340px] h-auto" aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="176" cy="212" rx="110" ry="12" fill="#8dd3bb" fillOpacity="0.45" />
      {/* Mailbox pole */}
      <rect x="206" y="132" width="18" height="80" rx="4" fill="#112211" />
      {/* Outer mailbox arch */}
      <path d="M112 96 C112 58 140 36 176 36 H224 C258 36 286 64 286 98 V150 H112 V96 Z" fill="#4f5f55" />
      {/* Inside compartment */}
      <path d="M112 98 C112 64 138 38 170 38 C202 38 228 64 228 98 V150 H112 V98 Z" fill="#112211" />
      {/* Open door flap */}
      <path d="M48 150 H148 C148 150 144 176 112 176 H64 C52 176 48 164 48 150 Z" fill="#112211" />
      {/* Envelopes peeking out */}
      <g transform="rotate(-12 146 112)">
        <rect x="120" y="92" width="68" height="44" rx="4" fill="#ffffff" />
        <path d="M122 95 L154 118 L186 95" stroke="#8dd3bb" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="rotate(8 184 116)">
        <rect x="148" y="96" width="64" height="40" rx="4" fill="#ff8682" />
        <path d="M150 99 L180 120 L210 99" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Red/coral flag */}
      <rect x="242" y="42" width="7" height="62" rx="3" fill="#ff8682" />
      <rect x="242" y="34" width="32" height="22" rx="3" fill="#ff8682" />
      <circle cx="245.5" cy="104" r="6" fill="#112211" />
      {/* Paper plane accents */}
      <path d="M72 64 L106 50 L92 84 L84 70 L72 64 Z" fill="#ffffff" stroke="#112211" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M42 98 C66 86 80 86 90 74" stroke="#112211" strokeWidth="1.8" strokeDasharray="4 5" fill="none" strokeLinecap="round" />
      <circle cx="132" cy="24" r="4" fill="#8dd3bb" />
      <circle cx="298" cy="78" r="5" fill="#112211" fillOpacity="0.2" />
    </svg>
  );
}
