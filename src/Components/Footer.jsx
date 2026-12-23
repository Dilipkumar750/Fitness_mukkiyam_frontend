import { Link } from 'react-router-dom';
import { FaWhatsapp, FaInstagram, FaPhoneAlt, FaEnvelope, FaHeart } from 'react-icons/fa';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#070707] text-white border-t border-white/15">
      {/* Bold Signal-Orange Conversion Band */}
      <div className="bg-[#FF5500] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono text-xs font-semibold text-black/75">
              Online Live Studio · Mon–Sun All 7 Days
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#070707] leading-none text-balance">
              Start your 60-minute live trial class for ₹1.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#070707] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaWhatsapp className="text-base text-[#FF5500]" />
              <span>Book ₹1 Trial</span>
            </a>
            <Link
              to="/training-plans"
              className="px-6 py-3.5 bg-white text-[#070707] hover:bg-[#070707] hover:text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              Training Plans
            </Link>
            <Link
              to="/donate"
              className="px-6 py-3.5 bg-[#070707]/15 border border-black/25 text-[#070707] hover:bg-[#070707] hover:text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaHeart className="text-xs" />
              <span>Donate</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Architectural Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link to="/" className="font-display text-3xl font-extrabold tracking-tight text-white inline-block uppercase">
              Fitness <span className="text-[#FF5500]">Mukkiyam</span>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Interactive live online classes in Yoga, HIIT, Zumba, Pilates, and Strength Training
              tailored for real daily routines.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://wa.me/918637488702"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Support"
                className="w-10 h-10 bg-[#111111] border border-white/15 hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white flex items-center justify-center text-neutral-300 transition-colors"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 bg-[#111111] border border-white/15 hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white flex items-center justify-center text-neutral-300 transition-colors"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-semibold text-[#FF5500] mb-4">
              Programs &amp; Plans
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link to="/programs" className="hover:text-white transition-colors">
                  Workout Programs
                </Link>
              </li>
              <li>
                <Link to="/training-plans" className="hover:text-white transition-colors">
                  Multi-Week Training Plans
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="hover:text-white transition-colors">
                  Live Class Schedule
                </Link>
              </li>
              <li>
                <Link to="/transformation" className="hover:text-white transition-colors">
                  90-Day Transformation
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Membership Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono font-semibold text-[#FF5500] mb-4">
              Studio &amp; Community
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link to="/reviews" className="hover:text-white transition-colors">
                  Member Stories
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-white transition-colors">
                  Fitness Journal &amp; Blogs
                </Link>
              </li>
              <li>
                <Link to="/trainers" className="hover:text-white transition-colors">
                  Certified Coaches
                </Link>
              </li>
              <li>
                <Link to="/donate" className="hover:text-white transition-colors">
                  Donate / Community Fund
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Member Portal
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Fitness Mukkiyam
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono font-semibold text-[#FF5500] mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <FaPhoneAlt className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                <div className="tabular-nums font-mono text-xs space-y-1">
                  <a href="tel:+918637488702" className="block text-neutral-200 hover:text-white font-semibold">
                    +91 86374 88702
                  </a>
                  <a href="tel:+919597557006" className="block hover:text-white">
                    +91 95975 57006
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <FaEnvelope className="text-[#FF5500] shrink-0 text-xs" />
                <a
                  href="mailto:nknandhu.fitness@gmail.com"
                  className="hover:text-white break-all text-xs font-mono"
                >
                  nknandhu.fitness@gmail.com
                </a>
              </li>
              <li className="text-xs text-neutral-500 pt-1">
                Morning 5:00 AM – 10:30 AM · Evening 4:00 PM – 8:00 PM IST
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4 font-mono">
          <p>© {CURRENT_YEAR} Fitness Mukkiyam. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/cancellation-and-refunds" className="hover:text-white transition-colors">
              Cancellation &amp; Refunds
            </Link>
            <span className="hidden md:inline text-neutral-600">
              India · UAE · UK · USA — 100% Live Virtual Studio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
