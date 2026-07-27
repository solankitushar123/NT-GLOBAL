import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDownIcon } from './Icons';

export default function Accordion({ items, initialOpen = 0, light = false }) {
  const [openIndex, setOpenIndex] = useState(initialOpen);
  const borderColor = light ? 'border-stone-300' : 'border-white/10';

  return (
    <div className={`border-t ${borderColor}`}>
      {items.map((item, i) => {
        const active = openIndex === i;
        return (
          <div key={item.title} className={`border-b ${borderColor}`}>
            <div
              className="flex items-center gap-5 py-6 cursor-pointer select-none"
              role="button"
              tabIndex={0}
              onClick={() => setOpenIndex(active ? -1 : i)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpenIndex(active ? -1 : i); }}
            >
              <span className="font-display text-lg text-gold-500 min-w-[32px]">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-grow font-body text-[17px] font-semibold">{item.title}</span>
              <motion.div
                animate={{ rotate: active ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  active ? (light ? 'bg-gold-500/15 text-gold-600' : 'bg-gold-500/20 text-gold-300') : (light ? 'bg-cream-200 text-ink-700' : 'bg-white/5 text-cream-100/70')
                }`}
              >
                <ChevronDownIcon className="w-4 h-4" />
              </motion.div>
            </div>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`pb-6 pl-[52px] max-w-[64ch] ${light ? 'text-ink-700' : 'text-cream-100/70'}`}>{item.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
