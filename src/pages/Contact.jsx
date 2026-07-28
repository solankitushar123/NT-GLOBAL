import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';
import Button from '../components/Button';
import { IMAGES } from '../data/images';
import { PhoneIcon, MailIcon, PinIcon, WhatsAppIcon, ArrowIcon } from '../components/Icons';

const INTERESTS = [
  'Raw Seeds', 'Grains & Millets', 'Rice', 'Stone Ground Spices',
  'Wood Pressed Oils', 'Herbs & Medicinal', 'Powders & Blends', 'Multiple categories',
];

const inputClass = 'w-full px-4 py-3.5 rounded-xl border border-stone-300 bg-white font-body text-[14.5px] text-ink-900 focus:outline-none focus:border-gold-500 focus:ring-3 focus:ring-gold-500/20 transition';
const labelClass = 'block text-[13px] font-bold text-forest-900 mb-2';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => { document.title = 'Contact | NT Global Exports'; }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Enquiry from ${form.name || 'Website'}${form.interest ? ' — ' + form.interest : ''}`;
    const bodyLines = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '-'}`,
      `Product interest: ${form.interest || '-'}`,
      '',
      form.message,
    ];
    const mailto = `mailto:ntglobelexportindia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailto;
    setStatus('Opening your email app with this enquiry filled in — hit send there to reach us.');
  };

  return (
    <>
      <PageHero
      image={IMAGES.contactBanner}
        alt="Contact NT Global Exports"
        crumb="Contact"
        title="Let's talk trade"
        body="Whether it's a container of rice for export or a domestic order of stone-ground spices — tell us what you need and we'll get back with pricing and availability."
        minH="46vh"
      />

      <section className="py-24">
        <div className="max-w-[1520px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14">
            <div>
              <Reveal className="bg-forest-950 text-cream-100 rounded-3xl p-9">
                <h3 className="text-cream-100 text-2xl">Reach Us Directly</h3>
                <div className="flex flex-col gap-5.5 mt-6.5">
                  <div className="flex gap-3.5">
                    <PhoneIcon className="text-gold-400 mt-0.5 w-5.5 h-5.5" />
                    <div><strong className="block text-xs tracking-[0.08em] uppercase text-gold-400 mb-1">Phone</strong><a href="tel:+919713318696" className="text-[15.5px] text-cream-100/85">+91 97133 18696</a></div>
                  </div>
                  <div className="flex gap-3.5">
                    <MailIcon className="text-gold-400 mt-0.5 w-5.5 h-5.5" />
                    <div><strong className="block text-xs tracking-[0.08em] uppercase text-gold-400 mb-1">Email</strong><a href="mailto:ntglobelexportindia@gmail.com" className="text-[15.5px] text-cream-100/85">ntglobelexportindia@gmail.com</a></div>
                  </div>
                  <div className="flex gap-3.5">
                    <WhatsAppIcon className="text-gold-400 mt-0.5 w-5.5 h-5.5" />
                    <div><strong className="block text-xs tracking-[0.08em] uppercase text-gold-400 mb-1">WhatsApp</strong><a href="https://wa.me/919713318696" target="_blank" rel="noopener noreferrer" className="text-[15.5px] text-cream-100/85">Chat with us</a></div>
                  </div>
                  <div className="flex gap-3.5">
                    <PinIcon className="text-gold-400 mt-0.5 w-5.5 h-5.5" />
                    <div><strong className="block text-xs tracking-[0.08em] uppercase text-gold-400 mb-1">Locations</strong><span className="text-[15.5px] text-cream-100/85">Indore, Bhopal &amp; Betul, Madhya Pradesh, India</span></div>
                  </div>
                </div>
                <div className="flex gap-2.5 flex-wrap mt-7.5 pt-6.5 border-t border-white/10">
                  <span className="text-[12.5px] font-bold px-3.5 py-2 border border-gold-400/40 rounded-full text-gold-300">Indore — Export Desk</span>
                  <span className="text-[12.5px] font-bold px-3.5 py-2 border border-gold-400/40 rounded-full text-gold-300">Bhopal — Operations</span>
                  <span className="text-[12.5px] font-bold px-3.5 py-2 border border-gold-400/40 rounded-full text-gold-300">Betul — Sourcing</span>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="rounded-3xl overflow-hidden border border-stone-300 mt-6.5">
                <iframe
                  src="https://www.google.com/maps?q=Indore,Madhya%20Pradesh,India&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NT Global Exports — Indore, Madhya Pradesh"
                  className="w-full h-[320px] border-0 block grayscale-[15%] contrast-[1.03]"
                />
              </Reveal>
            </div>

            <Reveal delay={0.15} className="bg-cream-100 border border-stone-300 rounded-3xl p-10">
              <h3 className="text-[26px]">Request a Quote</h3>
              <p className="text-[14.5px] mb-6.5">Fill in the details below — this opens your email app with everything filled in, ready to send to us.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                  <div className="mb-4.5">
                    <label htmlFor="name" className={labelClass}>Full name</label>
                    <input type="text" id="name" name="name" required placeholder="Your name" value={form.name} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="mb-4.5">
                    <label htmlFor="email" className={labelClass}>Email address</label>
                    <input type="email" id="email" name="email" required placeholder="you@company.com" value={form.email} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                  <div className="mb-4.5">
                    <label htmlFor="phone" className={labelClass}>Phone number</label>
                    <input type="tel" id="phone" name="phone" placeholder="+91 or country code" value={form.phone} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="mb-4.5">
                    <label htmlFor="interest" className={labelClass}>Product interest</label>
                    <select id="interest" name="interest" value={form.interest} onChange={handleChange} className={inputClass}>
                      <option value="">Select a category</option>
                      {INTERESTS.map((opt) => <option key={opt}>{opt}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mb-4.5">
                  <label htmlFor="message" className={labelClass}>Tell us what you need</label>
                  <textarea id="message" name="message" required placeholder="Product, quantity, destination (export or domestic), and timeline" value={form.message} onChange={handleChange} rows={5} className={`${inputClass} resize-y min-h-[120px]`} />
                </div>
                <Button type="submit" size="lg" block>Send Enquiry</Button>
                <p className="text-[12.5px] text-ink-500 mt-3.5">Prefer not to use email? Call or WhatsApp us at +91 97133 18696 — we typically respond within one business day.</p>
                {status && <p className="mt-4 text-sm font-bold text-forest-700">{status}</p>}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
