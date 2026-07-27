import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Reveal from '../components/Reveal';
import Accordion from '../components/Accordion';
import NotchCard from '../components/NotchCard';
import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import { ProcessSteps, CtaBanner } from '../components/Shared';
import { notchMask } from '../lib/notch';
import { IMAGES } from '../data/images';
import { ArrowIcon } from '../components/Icons';

const STATS = [
  { value: '7+', label: 'Product Categories', accent: true },
  { value: '3', label: 'Sourcing Hubs in MP' },
  { value: '3', label: 'Global Markets' },
];

const CATEGORIES = [
  { id: 'seeds', badge: 'Sourced', title: 'Raw Seeds', body: 'Nutrient-rich seeds sourced directly from producers across Madhya Pradesh.', image: IMAGES.categorySeeds },
  { id: 'grains', badge: 'Sourced', title: 'Grains & Millets', body: 'Maize and ancient millets meeting modern bulk demand, grown across the region.', image: IMAGES.categoryGrains },
  { id: 'rice', badge: 'Sourced', title: 'Rice', body: 'Basmati and non-basmati varieties, milled and graded for export and domestic buyers.', image: IMAGES.categoryRice },
  { id: 'spices', badge: 'Manufactured', title: 'Stone Ground Spices', body: 'Traditionally stone-ground in our facilities — no additives, no blending.', image: IMAGES.categorySpices },
  { id: 'herbs', badge: 'Sourced', title: 'Herbs & Medicinal', body: 'Roots, leaves and botanicals for wellness and supplement manufacturers.', image: IMAGES.categoryHerbs },
  { id: 'powders', badge: 'Manufactured', title: 'Powders & Blends', body: 'Milled and blended in-house for private label and bulk supply programmes.', image: IMAGES.categoryPowders },
];

const WHY_ITEMS = [
  { title: 'Direct Farm & Mandi Connections', body: 'We buy directly from producers around Indore, Bhopal and Betul — no unnecessary middlemen, so pricing stays competitive and supply stays traceable.' },
  { title: 'Export & Domestic, Under One Roof', body: 'We serve overseas buyers and Indian distributors from the same sourcing and packing network, so pricing and quality stay consistent across both channels.' },
  { title: 'In-House Processing', body: 'Stone-ground spices, wood-pressed oils and milled powders are processed in our own facilities, with quality checks at every stage.' },
  { title: 'Built to Scale with You', body: 'Start with sample quantities and scale up to full container loads as your order volumes grow.' },
];

function FeatureCard({ image, alt, badge, title, body, tags, notchCorner, imgFirst }) {
  const Image = (
    <div className="w-[38%] shrink-0 p-3">
      <div className="w-full h-full rounded-2xl overflow-hidden">
        <img src={image} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      </div>
    </div>
  );
  const Body = (
    <div className={`flex-1 flex flex-col justify-center p-7 ${imgFirst ? 'pr-16' : 'pl-16'}`}>
      <h3 className="text-xl mb-2.5">{title}</h3>
      <p className="text-sm text-ink-700 mb-3.5">{body}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span key={t} className={`text-[11px] font-bold tracking-[0.04em] uppercase px-2.5 py-1 rounded-full ${badge === 'Sourced' ? 'bg-forest-700/15 text-forest-700' : 'bg-gold-600/15 text-gold-700'}`}>{t}</span>
        ))}
      </div>
    </div>
  );

  return (
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.3 }} className="relative">
      <Link to="/products" className="relative flex bg-cream-100 rounded-3xl overflow-hidden min-h-[220px]">
        {imgFirst ? <>{Image}{Body}</> : <>{Body}{Image}</>}
      </Link>
      <div className={`absolute top-0 ${notchCorner.includes('right') ? 'right-0' : 'left-0'} w-14 h-14`}>
        <div className="absolute inset-0 bg-cream-100" style={notchMask(notchCorner, 56)} />
        <div className="absolute inset-0 m-2 rounded-full bg-forest-900 text-cream-100 flex items-center justify-center">
          <ArrowIcon />
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  useEffect(() => { document.title = 'NT Global Exports | Premium Indian Agro Exports & Domestic Supply'; }, []);

  return (
    <>
      {/* HERO */}
      <section className="">
        <div className="relative max-w-[1520px] mx-auto overflow-hidden min-h-[92vh] flex flex-col justify-center">
          <img src={IMAGES.heroBanner} alt="NT Global Exports" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-forest-950/90 via-forest-950/60 to-forest-950/40" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 50% at 85% 0%, rgba(201,162,77,0.18), transparent 60%)' }}
          />

          <div className="relative w-full px-6 sm:px-10 lg:px-14 pt-[150px] pb-14">
            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] uppercase text-gold-400 mb-5 before:content-[''] before:w-5.5 before:h-px before:bg-gold-500">
                  Export &amp; Domestic Agro Trading
                </span>
                <h1 className="text-cream-100 text-[clamp(34px,4.6vw,58px)] leading-[1.08] tracking-tight max-w-[16ch] mb-4">
                  Premium Indian grains, rice &amp; spices for modern food brands
                </h1>
                <p className="text-cream-100/80 text-base max-w-[48ch] mb-8">
                  Sourced across Madhya Pradesh, processed in our own facilities, and supplied to food brands and distributors — overseas and across India.
                </p>
                <Button to="/products" size="lg">Explore Products <ArrowIcon /></Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-row lg:flex-col gap-3 flex-wrap lg:items-end"
              >
                {STATS.map((s) => (
                  <div
                    key={s.label}
                    className={`rounded-3xl px-7 py-6 min-w-[190px] flex-1 lg:flex-none ${
                      s.accent ? 'bg-gold-500 text-forest-950' : 'bg-white/8 backdrop-blur-xl border border-white/12 text-cream-100'
                    }`}
                  >
                    <div className="font-display text-5xl leading-none mb-1.5">{s.value}</div>
                    <div className="text-sm font-medium">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Feature cards overlapping hero bottom */}
          <div className="relative px-4 sm:px-8 pb-8 -mt-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FeatureCard
                image={IMAGES.heroFeature1}
                alt="Sourced ingredients"
                badge="Sourced"
                title="Sourced Across the Belt"
                body="Raw seeds, grains, millets and rice bought directly from farms and mandis across Indore, Bhopal and Betul."
                tags={['Seeds', 'Millets', 'Grains', 'Rice']}
                notchCorner="top-right"
                imgFirst
              />
              <FeatureCard
                image={IMAGES.heroFeature2}
                alt="In-house processing"
                badge="Manufactured"
                title="Processed In-House"
                body="Spices stone-ground, oils wood-pressed, and powders milled and blended in our own facilities."
                tags={['Spices', 'Oils', 'Powders', 'Blends']}
                notchCorner="top-left"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Trade */}
      <section className="py-24">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <Reveal className="max-w-[680px] mx-auto text-center mb-14">
            <SectionLabel className="mx-auto">What We Trade</SectionLabel>
            <h2 className="text-[clamp(28px,3.6vw,42px)]">Seven categories, one reliable supply chain</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {CATEGORIES.map((cat, i) => (
              <Reveal key={cat.id} delay={(i % 3) * 0.08}>
                <Link to={`/products#${cat.id}`}>
                  <NotchCard
                    image={cat.image}
                    alt={cat.title}
                    badge={cat.badge}
                    title={cat.title}
                    body={cat.body}
                    notchCorner="bottom-right"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 bg-cream-200">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <Reveal className="max-w-[680px] mx-auto text-center mb-14">
            <SectionLabel className="mx-auto">How We Work</SectionLabel>
            <h2 className="text-[clamp(28px,3.6vw,42px)]">From farm gate to your warehouse</h2>
          </Reveal>
          <Reveal><ProcessSteps /></Reveal>
        </div>
      </section>

      {/* Why NT Global */}
      <section className="py-24">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <Reveal className="mb-12">
            <SectionLabel>Why NT Global</SectionLabel>
            <h2 className="text-[clamp(28px,3.6vw,42px)]">Why trade with us</h2>
          </Reveal>
          <Reveal><Accordion items={WHY_ITEMS} light /></Reveal>
        </div>
      </section>

      {/* About preview */}
      <section className="py-24 bg-cream-200">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="rounded-[40px] overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
                <img src={IMAGES.aboutPhoto2} alt="About NT Global Exports" className="w-full h-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionLabel>About Us</SectionLabel>
              <h2 className="text-[clamp(28px,3.6vw,42px)]">Trading from Madhya Pradesh's agro belt</h2>
              <p className="text-ink-700 mb-4">NT Global Exports operates out of Indore, Bhopal and Betul — sourcing raw seeds, grains, millets, maize and rice from farms and mandis across the region, and manufacturing stone-ground spices, wood-pressed oils and powders in our own facilities.</p>
              <p className="text-ink-700 mb-6">We supply both export buyers and domestic distributors from the same network, so quality and pricing stay consistent whichever market you're in.</p>
              <Button to="/company" variant="outlined">Learn More <ArrowIcon /></Button>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Ready to source premium agro ingredients?"
        body="Get in touch for pricing, product specifications, sample requests and shipping options — export or domestic."
        image={IMAGES.ctaBanner}
      />
    </>
  );
}
