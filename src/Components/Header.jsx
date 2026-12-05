import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaWhatsapp, FaDumbbell, FaPhoneAlt } from 'react-icons/fa';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isTransformationActive = location.pathname.startsWith('/transformation');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-2xl backdrop-blur-md bg-black/95">
      {/* Top ₹1 Trial Announcement Bar — animated gradient */}
      <div className="animated-gradient-bg text-white text-xs sm:text-sm font-semibold py-2 px-4 text-center flex flex-wrap items-center justify-center gap-2 shadow-md">
        <span className="bg-black/90 text-white text-[10px] sm:text-xs uppercase tracking-wider px-2.5 py-0.5 rounded-full font-black shadow-inner">
          TRIAL CLASS
        </span>
        <span className="font-medium">
          Start your fitness journey today with a trial class at just ₹1.
        </span>
        <a
          href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-black hover:text-black transition-colors ml-1 inline-flex items-center gap-1"
        >
          Book Now &gt;
        </a>
        <span className="hidden lg:inline-block text-black font-extrabold mx-2">•</span>
        <a
          href="tel:+918637488702"
          className="hidden lg:inline-flex items-center gap-1 font-bold text-black/90 hover:text-white"
        >
          <FaPhoneAlt className="text-[10px]" />
          <span>+91 86374 88702</span>
        </a>
      </div>

      {/* Main Brand & Tab Bar */}
      <div className="bg-[#000000] text-white px-4 sm:px-6 lg:px-8 border-b border-[#333333]">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-20">
          {/* Logo with Gradient */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 bg-gradient-to-tr from-[#ff6600] via-[#ff3b00] to-[#ff944d] rounded-xl flex items-center justify-center text-white text-xl font-black shadow-lg shadow-[#ff6600]/30 transform -skew-x-6 group-hover:scale-105 group-hover:rotate-1 transition-all duration-300">
              <FaDumbbell className="text-white text-lg transform skew-x-6" />
            </div>
            <div className="leading-tight">
              <span className="font-display-gym text-xl sm:text-3xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-[#ff6600] gym-text-glow">
                FITNESS <span className="text-orange-gradient">MUKKIYAM</span>
              </span>
              <span className="text-[9px] font-gym-heading tracking-widest text-gray-400 block -mt-1 uppercase">
                Online Live Workout Studio
              </span>
            </div>
          </Link>

          {/* Top Switcher Tabs (Fitness vs Transformation) */}
          <div className="hidden md:flex items-center space-x-8 text-xs font-black tracking-widest">
            <Link
              to="/"
              className={`py-5 border-b-2 transition-all duration-200 ${
                !isTransformationActive
                  ? 'border-[#ff6600] text-[#ff6600] drop-shadow-[0_0_8px_rgba(255,102,0,0.6)]'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              FITNESS
            </Link>
            <Link
              to="/transformation"
              className={`py-5 border-b-2 transition-all duration-200 ${
                isTransformationActive
                  ? 'border-[#ff6600] text-[#ff6600] drop-shadow-[0_0_8px_rgba(255,102,0,0.6)]'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              TRANSFORMATION
            </Link>
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20at%20just%20%E2%82%B91."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white rounded-full text-xs font-black shadow-md transition-all duration-200"
            >
              <FaWhatsapp className="text-sm" />
              <span>₹1 Trial</span>
            </a>
            <Link
              to="/pricing"
              className="px-5 sm:px-6 py-2.5 btn-orange-animate text-white text-xs sm:text-sm font-gym-heading uppercase rounded-full shadow-lg shadow-[#ff6600]/30 tracking-wider"
            >
              JOIN NOW
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Navbar */}
      <div className="bg-[#ffffff] border-b border-gray-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-center space-x-8 h-11 text-sm font-semibold">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `transition-colors py-2.5 border-b-2 font-bold ${
                    isActive
                      ? 'border-[#ff6600] text-[#ff6600]'
                      : 'border-transparent text-[#333333] hover:text-[#ff6600]'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#000000] border-b border-[#333333] px-6 py-5 space-y-3">
          <div className="flex border-b border-[#333333] pb-3 mb-2 gap-4 text-xs font-bold">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`flex-1 text-center py-2 rounded ${
                !isTransformationActive ? 'bg-[#ff6600] text-white' : 'text-gray-400'
              }`}
            >
              FITNESS
            </Link>
            <Link
              to="/transformation"
              onClick={() => setIsOpen(false)}
              className={`flex-1 text-center py-2 rounded ${
                isTransformationActive ? 'bg-[#ff6600] text-white' : 'text-gray-400'
              }`}
            >
              TRANSFORMATION
            </Link>
          </div>

          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 text-sm font-semibold rounded-md ${
                  isActive ? 'bg-[#ff6600] text-white' : 'text-gray-200 hover:bg-[#333333]'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div className="pt-2 border-t border-[#333333] space-y-2 text-xs text-gray-300">
            <p className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#ff6600]" />
              <span>+91 86374 88702 / +91 95975 57006</span>
            </p>
            <p className="text-gray-400">nknandhu.fitness@gmail.com</p>
          </div>

          <a
            href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20at%20just%20%E2%82%B91."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-2 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl text-center font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
          >
            <FaWhatsapp className="text-lg" />
            <span>Book ₹1 Trial on WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
