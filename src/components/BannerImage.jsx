// Simple reusable image slot. Pass a key from src/data/images.js as `src`,
// or any URL directly. Swap the URL in src/data/images.js later and every
// usage updates at once — see public/images/README.txt for details.
export default function BannerImage({ src, alt = '', ratio = '16 / 9', className = '', rounded = true }) {
  return (
    <div
      className={`relative w-full overflow-hidden ${rounded ? 'rounded-2xl' : ''} bg-forest-800 border border-stone-300/60 ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover block" />
    </div>
  );
}
