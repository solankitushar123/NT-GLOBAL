// Small uppercase pill badge used above every section heading site-wide.
export default function SectionLabel({ children, dark = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center text-xs font-bold tracking-[0.08em] uppercase px-4 py-1.5 rounded-full mb-4 ${
        dark ? 'bg-white/10 text-gold-300' : 'bg-forest-900/8 text-forest-700'
      } ${className}`}
    >
      {children}
    </span>
  );
}
