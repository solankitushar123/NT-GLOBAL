import { motion } from 'motion/react';
import { notchMask } from '../lib/notch';
import { ArrowIcon } from './Icons';

/**
 * Image card with a circular "notch" bitten out of one corner, holding a
 * small icon badge. Used for the two hero feature cards and the product
 * category grid. `notchCorner` controls which corner the icon sits in.
 */
export default function NotchCard({
  image,
  alt = '',
  badge,
  title,
  body,
  tags = [],
  notchCorner = 'bottom-right',
  ratio = '4 / 3',
  className = '',
}) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <div
        className="relative w-full overflow-hidden rounded-3xl bg-cream-200"
        style={{ aspectRatio: ratio }}
      >
        <motion.img
          src={image}
          alt={alt}
          loading="lazy"
          className="w-full h-full object-cover"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        />
        {badge && (
          <span
            className={`absolute top-3 right-3 z-[3] inline-flex items-center px-3 py-1.5 text-[11px] font-bold tracking-[0.05em] uppercase rounded-full text-white ${
              badge === 'Sourced' ? 'bg-forest-700' : 'bg-gold-600'
            }`}
          >
            {badge}
          </span>
        )}

        {/* Notch + arrow icon */}
        <div
          className="absolute z-[2] w-14 h-14"
          style={{
            ...{ top: notchCorner.includes('top') ? 0 : 'auto', bottom: notchCorner.includes('bottom') ? 0 : 'auto', left: notchCorner.includes('left') ? 0 : 'auto', right: notchCorner.includes('right') ? 0 : 'auto' },
          }}
        >
          <div className="absolute inset-0 bg-cream-100" style={notchMask(notchCorner, 56)} />
          <motion.div
            className="absolute inset-0 m-2 rounded-full border border-stone-300 flex items-center justify-center text-ink-700"
            variants={{ rest: { backgroundColor: 'rgba(0,0,0,0)', color: '#3a473f', borderColor: '#e4dcc6' }, hover: { backgroundColor: '#0f331f', color: '#faf7ef', borderColor: '#0f331f' } }}
            transition={{ duration: 0.25 }}
          >
            <ArrowIcon />
          </motion.div>
        </div>
      </div>

      {(title || body) && (
        <div className="pt-3.5">
          {title && <h3 className="text-xl mb-1.5">{title}</h3>}
          {body && <p className="text-sm text-ink-500 line-clamp-2 mb-0">{body}</p>}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {tags.map((t) => (
                <span key={t} className="text-[11px] font-semibold text-ink-500 after:content-['·'] after:ml-1.5 after:text-gold-500 last:after:content-none">{t}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
