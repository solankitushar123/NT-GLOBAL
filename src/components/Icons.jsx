// Small inline-SVG icon components shared across the site.
// Kept as simple stroke icons so they inherit color via currentColor.

export function PhoneIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20.6c0 .6-.4 1-1 1C10.6 21.6 2.4 13.4 2.4 3.7c0-.6.4-1 1-1H7c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8Z" />
    </svg>
  );
}

export function MailIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 6 8 7 8-7" />
    </svg>
  );
}

export function PinIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  );
}

export function ArrowIcon({ className = '', ...rest }) {
  return (
    <svg className="i icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...rest}>
      <path d="M6 18 18 6M9 6h9v9" />
    </svg>
  );
}

export function PlusIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...rest}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function WhatsAppIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8.9 19L4 20Z" />
      <path d="M8.5 9.5c.3 2.6 2.4 4.7 5 5" />
    </svg>
  );
}

export function InstagramIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" />
    </svg>
  );
}

export function MilletIcon({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <path d="M12 21c4.5-2.6 7-6 7-10a7 7 0 0 0-14 0c0 4 2.5 7.4 7 10Z" />
      <circle cx="12" cy="11" r="2.4" />
    </svg>
  );
}

export function RiceIcon({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <ellipse cx="12" cy="12" rx="4" ry="9" />
    </svg>
  );
}

export function SpiceIcon({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <path d="M12 2c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" />
    </svg>
  );
}

export function HerbIcon({ className = '', ...rest }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...rest}>
      <path d="m3 12 8-9 8 9-8 9-8-9Z" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...rest}>
      <path d="M9 12.5l2 2 4-4.5" />
      <path d="M12 21c4.5-2.6 7-6 7-10a7 7 0 0 0-14 0c0 4 2.5 7.4 7 10Z" />
    </svg>
  );
}

export function ScaleIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...rest}>
      <path d="M3 12h18M12 3c2.5 2.6 4 5.7 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.7-4-9s1.5-6.4 4-9Z" />
    </svg>
  );
}

export function ScaleUpIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...rest}>
      <rect x="3" y="13" width="7" height="7" />
      <rect x="14" y="9" width="7" height="11" />
      <rect x="8" y="4" width="7" height="16" />
    </svg>
  );
}

export function BuildingIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...rest}>
      <path d="M4 21V9l8-6 8 6v12" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

export function TruckIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...rest}>
      <rect x="3" y="7" width="13" height="10" rx="1" />
      <path d="M16 10h3l2 3v4h-5" />
      <circle cx="7.5" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </svg>
  );
}

export function SeedIcon({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 64 58" fill="none" {...rest}>
      <ellipse cx="20" cy="30" rx="7" ry="10" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="34" cy="20" rx="6" ry="9" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="44" cy="34" rx="7" ry="10" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function GrainIcon({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 64 58" fill="none" {...rest}>
      <path d="M32 6c8 6 12 14 12 22a12 12 0 0 1-24 0c0-8 4-16 12-22Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M32 20v26" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function RiceCardIcon({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 64 58" fill="none" {...rest}>
      <ellipse cx="24" cy="20" rx="6" ry="15" transform="rotate(-20 24 20)" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="38" cy="30" rx="6" ry="15" transform="rotate(-20 38 30)" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="30" cy="42" rx="6" ry="15" transform="rotate(-20 30 42)" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function SpiceCardIcon({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 64 58" fill="none" {...rest}>
      <path d="M32 6c5 6 9 13 9 20a9 9 0 0 1-18 0c0-7 4-14 9-20Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 44h24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function OilCardIcon({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 64 58" fill="none" {...rest}>
      <path d="M32 6c7 9 13 18 13 26a13 13 0 0 1-26 0c0-8 6-17 13-26Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function HerbCardIcon({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 64 58" fill="none" {...rest}>
      <path d="M32 50V18M32 18c0-8 6-12 14-12-2 9-6 14-14 14Zm0 8c0-8-6-12-14-12 2 9 6 14 14 14Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function PowderCardIcon({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 64 58" fill="none" {...rest}>
      <rect x="18" y="14" width="28" height="32" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M18 24h28M24 14v-4h16v4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function ChevronDownIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" {...rest}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...rest}>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ className = '', ...rest }) {
  return (
    <svg className={`w-[1em] h-[1em] shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...rest}>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  );
}
