import { useEffect } from 'react';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';
import SectionLabel from '../components/SectionLabel';
import { ProcessSteps, CtaBanner } from '../components/Shared';
import { IMAGES } from '../data/images';
import { PinIcon, ShieldCheckIcon, ScaleIcon, ScaleUpIcon, BuildingIcon, TruckIcon, MilletIcon } from '../components/Icons';

const VALUES = [
  { icon: PinIcon, title: 'Direct Sourcing', body: 'Bought straight from farmers and mandis around Indore, Bhopal and Betul.' },
  { icon: ShieldCheckIcon, title: 'Quality Controlled', body: "Every lot is checked for moisture, purity and grade before it's packed." },
  { icon: ScaleIcon, title: 'Export + Domestic', body: 'One sourcing and packing network serving overseas and Indian buyers alike.' },
  { icon: ScaleUpIcon, title: 'Built to Scale', body: 'From sample-size orders to full container loads, without changing suppliers.' },
];

const certified = [
  { icon: ShieldCheckIcon, title: 'FSSAI', body: 'Food Safety and Standards Authority of India' },
  { icon: ShieldCheckIcon, title: 'ISO 22000', body: 'Food Safety Management System' },
  { icon: ShieldCheckIcon, title: 'HACCP', body: 'Hazard Analysis and Critical Control Points' },
  { icon: ShieldCheckIcon, title: 'Organic', body: 'Certified organic by accredited agencies' },
  {
    icon: ShieldCheckIcon,
    title: "ISO 22000:2018",
    body: "Food Safety Management Systems",
  },
];

const HUBS = [
  {
    icon: BuildingIcon,
    city: "Indore",
    role: "Corporate & Export Office",
    body:
      "Our headquarters manages exports, documentation, buyer communication, quotations and international business development.",
    image: IMAGES.indoreHub,
  },
  {
    icon: TruckIcon,
    city: "Bhopal",
    role: "Operations & Logistics",
    body:
      "Warehousing, inventory management and domestic distribution ensure timely dispatch across India and export ports.",
    image: IMAGES.bhopalHub,
  },
  {
    icon: MilletIcon,
    city: "Betul",
    role: "Farm-Gate Procurement",
    body:
      "Direct sourcing from trusted farmers and producer groups for premium millets, grains, seeds and agro commodities.",
    image: IMAGES.betulHub,
  },
];

export default function Company() {
  useEffect(() => { document.title = 'Company | NT Global Exports'; }, []);

  return (
    <>
      <PageHero
        image={IMAGES.companyBanner}
        alt="NT Global Exports — Company"
        crumb="Company"
        title="Built in Madhya Pradesh, trading worldwide"
        body="NT Global Exports connects India's grain, millet, rice and spice belts to food brands and distributors — overseas and across the country."
      />

      <section className="py-20 px-2">
        <div className="max-w-[1520px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="rounded-[40px] overflow-hidden" style={{ aspectRatio: '4 / 3' }}>
                <img src={IMAGES.companyPhoto} alt="Our story" className="w-full h-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionLabel>Our Story</SectionLabel>
              <h2 className="text-[clamp(28px,3.6vw,42px)]">A trading house rooted in the region we source from</h2>
              <p className="text-ink-700 mb-4">NT Global Exports was built to move agro produce from Madhya Pradesh's farms and mandis to buyers who need it — whether that's a food brand overseas or a distributor two states away.</p>
              <p className="text-ink-700 mb-4">We work across the full range that the region grows and processes well: raw seeds, whole grains, millets, maize, rice, spices, oils, herbs and powders. Some of it we buy and ship as-is; the rest we clean, mill, stone-grind or press ourselves before it goes out.</p>
              <p className="text-ink-700">Running both export and domestic supply out of the same sourcing network means the quality standard doesn't change depending on where an order is headed.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream-200">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <Reveal className="max-w-[680px] mx-auto text-center mb-14">
            <SectionLabel className="mx-auto">What We Stand For</SectionLabel>
            <h2 className="text-[clamp(28px,3.6vw,42px)]">How we operate</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.06} className="bg-cream-100 rounded-3xl p-7">
                  <Icon className="w-8 h-8 text-gold-600 mb-4" />
                  <h3 className="text-lg mb-1.5">{v.title}</h3>
                  <p className="text-sm mb-0">{v.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream-100">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <Reveal className="max-w-[680px] mx-auto text-center mb-14">
            <SectionLabel className="mx-auto">Certifications</SectionLabel>
            <h2 className="text-[clamp(28px,3.6vw,42px)]">Compliant and certified</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certified.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.06} className="bg-cream-200 rounded-3xl p-8">
                  <Icon className="w-8 h-8 text-gold-600 mb-4" />
                  <h3 className="text-lg mb-1.5">{v.title}</h3>
                  <p className="text-sm mb-0">{v.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FCFBF8]">
  <div className="max-w-[1320px] mx-auto px-6 lg:px-10" >

    <Reveal className="max-w-[680px] mx-auto text-center mb-14">
      <SectionLabel className="mx-auto">
        Company Details
      </SectionLabel>

      <h2 className="font-serif text-[#13263A] text-[clamp(28px,3.6vw,42px)] leading-none">
        Registration &amp; legal
      </h2>
    </Reveal>

    <Reveal>
      <div className="max-w-5xl mx-auto divide-y divide-[#ECE7DE]">

  {/* Company Name */}
  <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 py-6">
    <h3 className="text-[18px] font-semibold text-[#13263A]">
      Company Name
    </h3>

    <p className="md:col-span-2 text-[17px] text-[#4B5563] md:text-right">
      NT Global Exports
    </p>
  </div>

  {/* IEC */}
  <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 py-6">
    <h3 className="text-[18px] font-semibold text-[#13263A]">
      IEC
    </h3>

    <p className="md:col-span-2 text-[17px] text-[#4B5563] md:text-right">
      Applied / Available on Request
    </p>
  </div>

  {/* GST */}
  <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 py-6">
    <h3 className="text-[18px] font-semibold text-[#13263A]">
      GSTIN
    </h3>

    <p className="md:col-span-2 text-[17px] text-[#4B5563] md:text-right">
      Available on Request
    </p>
  </div>

  {/* FSSAI */}
  <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 py-6">
    <h3 className="text-[18px] font-semibold text-[#13263A]">
      FSSAI Licence
    </h3>

    <p className="md:col-span-2 text-[17px] text-[#4B5563] md:text-right">
      As Per Product Category
    </p>
  </div>

  {/* APEDA */}
  <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 py-6">
    <h3 className="text-[18px] font-semibold text-[#13263A]">
      APEDA Registration
    </h3>

    <p className="md:col-span-2 text-[17px] text-[#4B5563] md:text-right">
      Available for Export Operations
    </p>
  </div>

  {/* Address */}
  <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 py-6">
    <h3 className="text-[18px] font-semibold text-[#13263A]">
      Registered Address
    </h3>

    <p className="md:col-span-2 text-[17px] leading-7 text-[#4B5563] md:text-right">
      Indore, Madhya Pradesh, India
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-1 items-center gap-6 py-6">
    <p className="text-center text-[#6B7280] text-xl mt-6">
      Additional certifications available on business need.
    </p>
  </div>

</div>
    </Reveal>

  </div>
</section>

      <section className="py-20 bg-[#F7F5F0]">
  <div className="max-w-7xl mx-auto px-6 lg:px-10">

    <Reveal className="text-center max-w-3xl mx-auto mb-16">
      <SectionLabel className="mx-auto">
        Our Network
      </SectionLabel>

      <h2 className="font-serif text-[clamp(40px,5vw,64px)] text-[#13263A] mb-5">
        Three cities, one supply chain
      </h2>

      <p className="text-[#5F6772] text-lg leading-8">
        Strategically located across Madhya Pradesh to ensure seamless
        sourcing, processing and global exports.
      </p>
    </Reveal>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

      {HUBS.map((hub, i) => (
        <Reveal
          key={hub.city}
          delay={i * 0.08}
          className="overflow-hidden rounded-[30px] bg-white shadow-sm border border-[#ECE7DE] hover:-translate-y-2 transition duration-300"
        >
          <div className="h-60 overflow-hidden">
            <img
              src={hub.image}
              alt={hub.city}
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>

          <div className="p-8">

            <span className="inline-block px-4 py-2 rounded-full bg-[#F2E5BF] text-[#8B6A1A] text-xs font-semibold uppercase tracking-wider mb-5">
              {hub.role}
            </span>

            <h3 className="font-serif text-3xl text-[#13263A] mb-4">
              {hub.city}
            </h3>

            <p className="text-[#5F6772] leading-8 text-[17px]">
              {hub.body}
            </p>

          </div>
        </Reveal>
      ))}

    </div>

  </div>
</section>

      <section className="py-20 bg-cream-100">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <Reveal className="max-w-[680px] mx-auto text-center mb-14">
            <SectionLabel className="mx-auto">How We Work</SectionLabel>
            <h2 className="text-[clamp(28px,3.6vw,42px)]">From farm gate to your warehouse</h2>
          </Reveal>
          <Reveal><ProcessSteps /></Reveal>
        </div>
      </section>

      <CtaBanner
        heading="Want to know more about how we work?"
        body="Talk to us about your product needs, order volumes and delivery timelines."
        image={IMAGES.ctaBanner}
        primary={{ to: '/contact', label: 'Contact Us' }}
        secondary={{ to: '/products', label: 'View Products' }}
      />
    </>
  );
}
