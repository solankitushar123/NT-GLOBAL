import Button from './Button';

const STEPS = [
  { num: 1, title: 'Source', body: 'Bought directly from farmers and mandis across our three hubs.' },
  { num: 2, title: 'Process', body: 'Cleaned, milled or stone-ground in our own facilities.' },
  { num: 3, title: 'Quality Check', body: 'Screened for moisture, purity and consistency before packing.' },
  { num: 4, title: 'Dispatch', body: 'Packed for export containers or domestic delivery, at any scale.' },
];

export function ProcessSteps({ dark = false }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-0 gap-y-10 relative">
      {STEPS.map((step, i) => (
        <div className="relative text-center px-5" key={step.num}>
          {i < STEPS.length - 1 && (
            <div className={`hidden lg:block absolute top-[26px] right-[-20%] w-[40%] border-t border-dashed ${dark ? 'border-white/20' : 'border-stone-300'}`}></div>
          )}
          <div className="w-[52px] h-[52px] rounded-full bg-forest-700 text-gold-400 font-display text-xl flex items-center justify-center mx-auto mb-4.5 relative z-10">
            {step.num}
          </div>
          <h3 className="text-[17px] mb-1.5">{step.title}</h3>
          <p className="text-[13.5px] mb-0">{step.body}</p>
        </div>
      ))}
    </div>
  );
}

export function CtaBanner({
  heading,
  body,
  image,
  primary = { to: '/contact', label: 'Request a Quote' },
  secondary = { href: 'tel:+919713318696', label: 'Call +91 97133 18696' },
}) {
  return (
    <div className="px-5 lg:px-10 py-6">
      <div className="relative max-w-[1320px] mx-auto rounded-[28px] overflow-hidden py-24 px-8 flex flex-col items-center text-center">
        {image ? (
          <>
            <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-forest-950/55 backdrop-blur-[2px]" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-forest-950 to-forest-800" />
        )}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 0%, rgba(201,162,77,0.18), transparent 65%)' }}
        ></div>
        <div className="relative max-w-[560px]">
          <h2 className="text-cream-100 text-[clamp(26px,3.2vw,36px)]">{heading}</h2>
          <p className="text-cream-100/75 text-base mb-7.5 max-w-[46ch] mx-auto">{body}</p>
          <div className="flex gap-3.5 justify-center flex-wrap">
            <Button to={primary.to} href={primary.href} size="lg" variant="filled">{primary.label}</Button>
            <Button to={secondary.to} href={secondary.href} size="lg" variant="outlined-gold">{secondary.label}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
