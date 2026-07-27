import { motion } from 'motion/react';

// Fade + slide-up on scroll into view, using real spring physics.
// `delay` staggers multiple Reveals in the same section (in seconds).
export default function Reveal({ as = 'div', className = '', delay = 0, y = 22, children, ...rest }) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
