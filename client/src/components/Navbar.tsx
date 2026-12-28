import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './Logo';
import { useScrolled } from '../hooks/useScrolled';

const links = [
  { to: '/', label: 'Home' },
  { to: '/accommodation', label: 'Accommodation' },
  { to: '/restaurant', label: 'Restaurant' },
  { to: '/bar', label: 'Bar' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Close on route change (defensive)
  useEffect(() => {
    setOpen(false);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-500 ease-out"
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
    >
      <div
        className={`transition-all duration-500 ease-out ${
          scrolled
            ? 'bg-warmwhite/90 backdrop-blur-md shadow-[0_8px_30px_-12px_rgba(16,28,44,0.25)] border-b border-softgrey'
            : 'bg-warmwhite/95 backdrop-blur border-b border-softgrey'
        }`}
      >
        <div
          className={`h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-700 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`w-full px-4 sm:px-6 lg:px-8 flex items-center transition-all duration-500 ease-out ${
            scrolled ? 'h-16' : 'h-20'
          }`}
        >
          <Link
            to="/"
            aria-label="Freedom Palace home"
            className="flex items-center shrink-0 mr-6 lg:mr-10 transition-transform duration-500"
            style={{
              transform: scrolled ? 'scale(0.86)' : 'scale(1)',
              transformOrigin: 'left center'
            }}
          >
            <BrandMark size={46} />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 flex-1 justify-center">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `relative text-sm uppercase tracking-wider transition-all duration-300 whitespace-nowrap group ${
                    isActive ? 'text-gold' : 'text-navy hover:text-gold'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-1 h-[2px] bg-gold transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0 ml-auto">
            <a
              href={`tel:${siteConfig.phonePrimary.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-sm text-navy hover:text-gold transition-colors"
            >
              <Phone size={16} />
              <span className={`hidden xl:inline transition-all duration-500 ${scrolled ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
                {siteConfig.phonePrimary}
              </span>
            </a>
            <Link
              to="/accommodation"
              className={`btn-gold text-xs whitespace-nowrap transition-all duration-500 ${
                scrolled ? 'scale-95' : 'scale-100'
              }`}
            >
              Book Now
            </Link>
          </div>

          <button
            className="lg:hidden ml-auto text-navy"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 top-0 z-50 bg-warmwhite flex flex-col"
          role="dialog"
          aria-modal="true"
        >
          {/* Top bar with logo + close */}
          <div className="w-full px-4 sm:px-6 h-20 flex items-center justify-between border-b border-softgrey shrink-0">
            <Link
              to="/"
              aria-label="Freedom Palace home"
              onClick={() => setOpen(false)}
              className="flex items-center"
            >
              <BrandMark size={44} />
            </Link>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="text-navy p-2"
            >
              <X size={28} />
            </button>
          </div>

          {/* Links — scrollable if needed */}
          <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-4 text-base uppercase tracking-wider border-b border-softgrey/60 transition-colors ${
                    isActive ? 'text-gold' : 'text-navy hover:text-gold'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Bottom CTA */}
          <div className="px-6 py-5 border-t border-softgrey shrink-0 bg-warmwhite">
            <a
              href={`tel:${siteConfig.phonePrimary.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 text-sm text-navy mb-3"
            >
              <Phone size={16} />
              {siteConfig.phonePrimary}
            </a>
            <Link
              to="/accommodation"
              onClick={() => setOpen(false)}
              className="btn-gold w-full text-sm"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}