import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaWhatsapp, FaPhoneAlt, FaUser } from 'react-icons/fa';
import { getMemberToken } from '../services/api';
import BrandLogo from './BrandLogo';

const PRIMARY_NAV = [
  { name: 'Home', path: '/' },
  { name: 'Programs', path: '/programs' },
  { name: 'Plans', path: '/training-plans' },
  { name: 'Schedule', path: '/schedule' },
  { name: 'Transformation', path: '/transformation' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Blogs', path: '/blogs' },
  { name: 'Coaches', path: '/trainers' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const MOBILE_NAV = [
  { name: 'Home', path: '/' },
  { name: 'Programs', path: '/programs' },
  { name: 'Training Plans', path: '/training-plans' },
  { name: 'Schedule', path: '/schedule' },
  { name: 'Transformation', path: '/transformation' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Blogs', path: '/blogs' },
  { name: 'Coaches', path: '/trainers' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const [hasToken, setHasToken] = useState(() => Boolean(getMemberToken()));

  useEffect(() => {
    const syncAuth = () => setHasToken(Boolean(getMemberToken()));
    window.addEventListener('fm-auth-change', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('fm-auth-change', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  const isMemberLoggedIn = hasToken || Boolean(pathname && getMemberToken());

  return (
    <header className="sticky top-0 z-50 bg-[#070707]/95 backdrop-blur-md border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Official Brand Logo */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          aria-label="Fitness Mukkiyam Home"
          className="inline-flex items-center shrink-0 py-1"
        >
          <BrandLogo className="h-10 xl:h-11 w-auto" />
        </Link>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-2.5 xl:gap-4 text-[11px] xl:text-[13px] font-medium text-neutral-300"
        >
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-white font-semibold after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#FF5A00]'
                    : 'hover:text-white after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-[#FF5A00] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary sharp action + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to={isMemberLoggedIn ? '/member' : '/login'}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-white/25 hover:border-[#FF5A00] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <FaUser className="text-[#FF5A00] text-[11px]" />
            <span>{isMemberLoggedIn ? 'My Dashboard' : 'Member Login'}</span>
          </Link>

          <a
            href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Book ₹1 Trial
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 inline-flex items-center justify-center text-white border border-white/20 hover:border-[#FF5A00] transition-colors"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#070707] border-t border-white/15 px-4 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-white/15 border border-white/15">
            {MOBILE_NAV.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FF5A00] text-white font-semibold'
                      : 'bg-[#070707] text-neutral-200 hover:bg-[#141414]'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 space-y-3">
            <Link
              to={isMemberLoggedIn ? '/member' : '/login'}
              onClick={() => setIsOpen(false)}
              className="w-full py-3 px-4 border border-white/25 hover:border-[#FF5A00] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <FaUser className="text-[#FF5A00] text-xs" />
              <span>{isMemberLoggedIn ? 'Open Member Dashboard' : 'Member Login / Register'}</span>
            </Link>

            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full py-3.5 px-4 bg-[#FF5A00] hover:bg-[#E04B00] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <FaWhatsapp className="text-base" />
              <span>Book ₹1 Trial on WhatsApp</span>
            </a>

            <div className="flex items-center justify-between text-xs text-neutral-400 font-mono tabular-nums">
              <a href="tel:+918637488702" className="inline-flex items-center gap-1.5 hover:text-white">
                <FaPhoneAlt className="text-[#FF5A00]" />
                <span>+91 86374 88702</span>
              </a>
              <span>Mon–Sun Live</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
