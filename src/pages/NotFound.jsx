import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';
import Button from '../components/Button';

export default function NotFound() {
  useEffect(() => { document.title = 'Page Not Found | NT Global Exports'; }, []);
  return (
    <section className="min-h-[60vh] flex items-center bg-forest-950 text-cream-200">
      <div className="max-w-[1240px] mx-auto px-7 text-center w-full">
        <span className="inline-flex items-center gap-2.5 text-[12.5px] font-bold tracking-[0.18em] uppercase text-gold-400 mb-3.5 justify-center">404</span>
        <h1 className="text-cream-100 text-4xl">Page not found</h1>
        <p className="text-cream-100/70 mb-6">The page you're looking for doesn't exist or has moved.</p>
        <Button to="/" size="lg">Back to Home <ArrowIcon /></Button>
      </div>
    </section>
  );
}
