import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Plants', href: '#trending' },
  { label: 'Shop', href: '#top-selling' },
  { label: 'Contact', href: '#footer' },
];

function SearchIcon() {
  return (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <circle cx="11" cy="11" r="7" />
      <path d="M17 17l4 4" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 6h18M16 10a4 4 0 01-8 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark/95 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#home" className="flex items-center gap-2 group" aria-label="PlantCo Home">
            <div className="w-8 h-8 bg-lime rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A0F0A">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20C19 20 22 3 22 3c-1 2-8 2-8 2C14 7 13 12 13 12c4 0 6-4 6-4-2 0-5 1-5 1s-4 1-5.5 3C7 14 6 15.5 6 17c0 .66.12 1.29.34 1.89L3.82 21.34A21 21 0 013 15C3 9 10 6 17 8z" />
              </svg>
            </div>
            <span className="font-display text-xl font-bold text-white">
              Plant<span className="text-lime">Co</span>
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-body text-sm font-medium text-text-secondary hover:text-lime transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-lime rounded-full transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 md:gap-2">
            {[SearchIcon, UserIcon].map((Icon, i) => (
              <button
                key={i}
                className="w-9 h-9 flex items-center justify-center text-text-secondary rounded-full hover:bg-white/5 hover:text-lime transition-all duration-200 focus:outline-none"
                aria-label={['Search', 'Account'][i]}
              >
                <Icon />
              </button>
            ))}
            <button className="relative w-9 h-9 flex items-center justify-center text-text-secondary hover:text-lime transition-colors">
              <CartIcon />
              <span className="absolute top-1 right-1 w-4 h-4 bg-lime text-dark text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden ml-2 w-9 h-9 flex flex-col items-center justify-center gap-1.5 focus:outline-none rounded-md ${menuOpen ? 'hamburger-open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className="hamburger-line line1" />
              <span className="hamburger-line line2" />
              <span className="hamburger-line line3" />
            </button>
          </div>
        </div>

        <div className={`mobile-menu md:hidden overflow-hidden ${menuOpen ? 'open' : 'closed'}`} aria-hidden={!menuOpen}>
          <ul className="flex flex-col py-4 border-t border-white/5" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center px-2 py-3 font-body text-sm font-medium text-text-secondary hover:text-lime transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-3 pt-3 border-t border-white/5">
              <a href="#trending" onClick={() => setMenuOpen(false)} className="btn-primary inline-flex w-full justify-center">
                Shop Now
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
