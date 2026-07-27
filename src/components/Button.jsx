import { Link } from 'react-router-dom';

/**
 * Centralized button. Sizing matches the reference spec exactly so it
 * never drifts between pages again:
 *   sm:  padding 10px 20px, 12px text
 *   md:  padding 16px 28px, 14px text   (default)
 *   lg:  padding 20px 36px, 16px text
 * All variants: pill radius, font-weight 600, whitespace-nowrap.
 */
const SIZES = {
  sm: 'px-5 py-2.5 text-xs',
  md: 'px-7 py-4 text-sm',
  lg: 'px-9 py-5 text-base',
};

const VARIANTS = {
  filled: 'bg-gold-500 text-forest-950 hover:bg-gold-400',
  outlined: 'border border-forest-800 text-forest-900 hover:bg-forest-900 hover:text-cream-100',
  'outlined-light': 'border border-white/40 text-cream-100 hover:bg-cream-100 hover:text-forest-950',
  'outlined-gold': 'border border-gold-400 text-gold-300 hover:bg-gold-500 hover:text-forest-950',
  'dark-on-light': 'bg-forest-900 text-cream-100 hover:bg-forest-800',
};

export default function Button({
  to,
  href,
  variant = 'filled',
  size = 'md',
  block = false,
  className = '',
  children,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2.5 rounded-full font-bold whitespace-nowrap transition-all duration-250 hover:-translate-y-0.5 ${
    SIZES[size]
  } ${VARIANTS[variant]} ${block ? 'w-full' : ''} ${className}`.trim();

  if (to) {
    return <Link to={to} className={classes} {...rest}>{children}</Link>;
  }
  if (href) {
    return <a href={href} className={classes} {...rest}>{children}</a>;
  }
  return <button className={classes} {...rest}>{children}</button>;
}
