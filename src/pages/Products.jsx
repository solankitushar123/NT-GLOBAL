import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';
import NotchCard from '../components/NotchCard';
import { CtaBanner } from '../components/Shared';
import { IMAGES } from '../data/images';

const GROUPS = [
  {
    id: 'seeds', filter: 'seeds', tag: 'Sourced', image: IMAGES.categorySeeds,
    title: 'Raw Seeds',
    lede: 'Nutrient-rich seeds sourced directly from producers across Madhya Pradesh, cleaned and graded for bulk supply.',
    products: [
      { name: 'Flaxseed', body: 'Brown and golden varieties, cleaned and graded.' },
      { name: 'Chia Seed', body: 'High-purity chia for food and supplement use.' },
      { name: 'Pumpkin Seed', body: 'Hulled and unhulled, available in bulk.' },
      { name: 'Sunflower Seed', body: 'Confectionery and oil-grade options.' },
      { name: 'Groundnut', body: 'Bold and Java varieties, shelled or in-shell.' },
      { name: 'Sesame Seed', body: 'Natural and hulled, sortex-cleaned.' },
    ],
  },
  {
    id: 'grains', filter: 'grains', tag: 'Sourced', image: IMAGES.categoryGrains,
    title: 'Grains & Millets',
    lede: 'Maize and ancient millets grown across the region, meeting modern bulk and export demand.',
    products: [
      { name: 'Maize (Corn)', body: 'Feed and milling grade, available year-round.' },
      { name: 'Pearl Millet (Bajra)', body: 'Cleaned and graded for food and feed use.' },
      { name: 'Sorghum (Jowar)', body: 'White and yellow varieties in bulk.' },
      { name: 'Finger Millet (Ragi)', body: 'Sourced for health food and flour manufacturers.' },
      { name: 'Foxtail Millet', body: 'Cleaned, polished, ready for packaging.' },
      { name: 'Khapli Wheat', body: 'Ancient emmer wheat, low-volume specialty supply.' },
    ],
  },
  {
    id: 'rice', filter: 'rice', tag: 'Sourced', image: IMAGES.categoryRice,
    title: 'Rice',
    lede: 'Milled and graded rice for export containers and domestic distribution.',
    products: [
      { name: 'Basmati Rice', body: 'Long-grain, aged and standard options.' },
      { name: 'Non-Basmati Rice', body: 'Common bulk varieties for food service and retail.' },
      { name: 'Parboiled Rice', body: 'Processed for extended shelf life and texture.' },
      { name: 'Broken Rice', body: '25% and 100% broken, for food and feed processing.' },
    ],
  },
  {
    id: 'spices', filter: 'spices', tag: 'Manufactured', image: IMAGES.categorySpices,
    title: 'Stone Ground Spices',
    lede: 'Traditionally stone-ground in our own facilities — no additives, no blending.',
    products: [
      { name: 'Turmeric Powder', body: 'High-curcumin, stone-ground for colour and aroma.' },
      { name: 'Red Chilli Powder', body: 'Regular and extra-hot grades available.' },
      { name: 'Coriander Powder', body: 'Freshly ground, packed to preserve aroma.' },
      { name: 'Cumin', body: 'Whole and ground, sortex-cleaned.' },
    ],
  },
  {
    id: 'oils', filter: 'oils', tag: 'Manufactured', image: IMAGES.categoryOils,
    title: 'Wood Pressed Oils',
    lede: 'Extracted on traditional wooden ghanis to retain natural flavour and nutrients.',
    products: [
      { name: 'Groundnut Oil', body: 'Cold-pressed, unrefined and filtered.' },
      { name: 'Mustard Oil', body: 'Traditional pungency, wood-pressed.' },
      { name: 'Coconut Oil', body: 'Cold-pressed virgin coconut oil.' },
      { name: 'Sesame Oil', body: 'Pressed from natural sesame seed.' },
    ],
  },
  {
    id: 'herbs', filter: 'herbs', tag: 'Sourced', image: IMAGES.categoryHerbs,
    title: 'Herbs & Medicinal',
    lede: 'Roots, leaves and botanicals for wellness and supplement manufacturers.',
    products: [
      { name: 'Ashwagandha', body: 'Root, cut or whole, for extraction use.' },
      { name: 'Moringa Leaf', body: 'Dried leaf, sourced for powder manufacturing.' },
      { name: 'Psyllium Husk (Isabgol)', body: 'Food and pharma grade options.' },
      { name: 'Fenugreek', body: 'Seed and leaf, cleaned and graded.' },
    ],
  },
  {
    id: 'powders', filter: 'powders', tag: 'Manufactured', image: IMAGES.categoryPowders,
    title: 'Powders & Blends',
    lede: 'Milled and blended in-house for private label and bulk supply programmes.',
    products: [
      { name: 'Moringa Powder', body: 'Fine-milled, packed for supplements and food.' },
      { name: 'Peanut Powder', body: 'Defatted and full-fat options.' },
      { name: 'Psyllium Husk Powder', body: 'Fine mesh, consistent particle size.' },
      { name: 'Custom Spice Blends', body: 'Formulated to your specification for private label.' },
    ],
  },
];

const TABS = [
  { key: 'all', label: 'All Products' },
  { key: 'seeds', label: 'Raw Seeds' },
  { key: 'grains', label: 'Grains & Millets' },
  { key: 'rice', label: 'Rice' },
  { key: 'spices', label: 'Spices' },
  { key: 'oils', label: 'Oils' },
  { key: 'herbs', label: 'Herbs & Medicinal' },
  { key: 'powders', label: 'Powders & Blends' },
];

export default function Products() {
  const [active, setActive] = useState('all');
  const { hash } = useLocation();

  useEffect(() => { document.title = 'Products | NT Global Exports'; }, []);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      if (GROUPS.some((g) => g.id === id)) setActive(id);
    }
  }, [hash]);

  return (
    <>
      <PageHero
        image={IMAGES.productsBanner}
        alt="NT Global Exports — Products"
        crumb="Products"
        title="Our product range"
        body="Seven categories, sourced and manufactured across Madhya Pradesh, packed for export or domestic delivery. Ask us about specifications, MOQs and private label."
        minH="46vh"
      />

      <section className="py-24">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <Reveal as="div" className="flex gap-2.5 flex-wrap mb-14">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActive(tab.key)}
                className={`px-5 py-2.5 rounded-full border text-[13.5px] font-bold transition-colors ${
                  active === tab.key
                    ? 'bg-forest-900 text-cream-100 border-forest-900'
                    : 'bg-cream-100 text-ink-700 border-stone-300 hover:border-gold-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </Reveal>

          {GROUPS.filter((g) => active === 'all' || g.filter === active).map((group) => (
            <Reveal key={group.id} id={group.id} className="mb-20 last:mb-0">
              <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-8 items-center mb-9">
                <NotchCard image={group.image} alt={group.title} badge={group.tag} notchCorner="bottom-right" ratio="4 / 3" />
                <div>
                  <h2 className="text-[28px]">{group.title}</h2>
                  <p className="text-[15px] text-ink-500">{group.lede}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.products.map((p) => (
                  <div className="bg-cream-100 border border-stone-300 rounded-2xl p-6.5 hover:-translate-y-1 hover:border-gold-400 transition-all" key={p.name}>
                    <span className={`inline-block text-[11px] font-bold tracking-[0.1em] uppercase px-2.5 py-1.5 rounded-full mb-3 ${group.tag === 'Sourced' ? 'bg-forest-700/10 text-forest-700' : 'bg-gold-500/15 text-gold-600'}`}>{group.tag}</span>
                    <h3 className="text-[19px] mb-1.5">{p.name}</h3>
                    <p className="text-sm mb-0">{p.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner
        heading="Looking for a specification we haven't listed?"
        body="Tell us the product, quantity and destination — we'll confirm availability and pricing."
        image={IMAGES.ctaBanner}
        secondary={{ href: 'mailto:ntglobelexportindia@gmail.com', label: 'Email Us' }}
      />
    </>
  );
}
