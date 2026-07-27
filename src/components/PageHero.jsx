import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function PageHero({ image, alt, crumb, title, body, minH = '52vh' }) {
  return (
    <section className="">
      <div
        className="relative max-w-[1520px] mx-auto overflow-hidden flex items-end"
        style={{ minHeight: minH }}
      >
        <img src={image} alt={alt} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/75 via-forest-950/45 to-forest-950/85" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 55% 60% at 90% 10%, rgba(201,162,77,0.16), transparent 60%)' }}
        />
        <div className="relative w-full px-8 lg:px-14 pt-[130px] pb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex gap-2 items-center text-[13px] font-semibold text-cream-100/55 mb-4">
              <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link> / <span>{crumb}</span>
            </div>
            <h1 className="text-cream-100 text-[clamp(30px,3.8vw,46px)] leading-[1.12] tracking-tight max-w-[20ch] mb-3">{title}</h1>
            <p className="text-cream-100/70 text-base max-w-[56ch]">{body}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
