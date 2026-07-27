import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import logo from '../assets/logo.png';
import { ArrowIcon, MenuIcon, CloseIcon } from './Icons';
import Button from './Button';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/company', label: 'Company' },
  { to: '/products', label: 'Products' },
]

const pill = 'bg-forest-950/95 backdrop-blur-md border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.25)]';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeNav = () => setNavOpen(false);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1, top: scrolled ? 10 : 28 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 z-[100] px-6 lg:px-10"
    >
      <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-3">
        {/* Logo pill */}
        <Link
          to="/"
          onClick={closeNav}
          className={`flex items-center gap-2.5 shrink-0 h-[60px] pl-2.5 pr-5 rounded-full ${pill}`}
          aria-label="NT Global Exports — Home"
        >
          <img src={logo} alt="NT Global Exports" className="h-[42px] w-auto rounded-full" />
          <span className="font-display text-cream-100 text-lg leading-none">
            NT Global
            <span className="block font-body text-[9px] font-bold tracking-[0.24em] text-gold-400 uppercase mt-0.5">Exports</span>
          </span>
        </Link>

        {/* Desktop nav pill */}
        <nav className={`hidden lg:flex items-center h-[52px] px-2 gap-1 rounded-full ${pill}`} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative px-9 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive ? 'text-forest-950' : 'text-cream-100/75 hover:text-cream-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-gold-500 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* CTA pill — gold, so it reads as the one action among the dark glass pills */}
        <div className="hidden lg:block">
          <Button to="/contact" size="sm" className="h-[52px] shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
            Contact Us <ArrowIcon />
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden flex items-center justify-center w-[52px] h-[52px] rounded-full text-cream-100 ${pill}`}
          aria-label="Toggle navigation"
          aria-expanded={navOpen}
          onClick={() => setNavOpen((v) => !v)}
        >
          {navOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {navOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-forest-950/60 z-40"
              onClick={closeNav}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed top-0 right-0 h-screen w-[80%] max-w-[340px] bg-forest-950 px-8 pt-[120px] pb-8 z-50"
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={closeNav}
                      className={({ isActive }) =>
                        `block px-3 py-3.5 rounded-full text-[15px] font-semibold ${
                          isActive ? 'bg-gold-500 text-forest-950' : 'text-cream-100/80'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-6 border-t border-white/10">
                <Button to="/contact" onClick={closeNav} block>Contact Us <ArrowIcon /></Button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
