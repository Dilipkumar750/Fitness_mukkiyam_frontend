import { Link } from 'react-router-dom';
import { FaDumbbell, FaWhatsapp, FaInstagram, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#000000] text-[#ffffff] border-t border-[#333333]">
      {/* Top Banner inside Footer */}
      <div className="bg-gradient-to-r from-[#ff6600] via-[#ff3b00] to-[#ff8533] text-black py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest bg-black text-white px-3 py-1 rounded-full shadow-sm">
            Limited Seats This Week · ₹1 Offer Ends Sunday
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Welcome to the Fitness Mukkiyam Family
          </h2>
          <p className="text-white/95 text-sm sm:text-base font-semibold">
            Where sweat, support, and success intertwine. Join thousands already transformed.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/pricing"
              className="px-6 py-2.5 bg-black hover:bg-[#333333] text-white font-extrabold rounded-full transition-colors text-sm shadow-md"
            >
              Enroll Now →
            </Link>
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20just%20visited%20your%20website%20and%20I%20want%20to%20book%20a%20trial%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-white hover:bg-gray-100 text-black font-extrabold rounded-full transition-colors text-sm inline-flex items-center gap-2 shadow-md"
            >
              <FaWhatsapp className="text-green-600 text-lg" />
              <span>Book a Trial at Just ₹1</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-tr from-[#ff6600] to-[#ff3b00] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#ff6600]/30">
                <FaDumbbell className="text-base" />
              </div>
              <span className="text-xl font-black tracking-wider">
                FITNESS <span className="text-[#ff6600]">MUKKIYAM</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Where sweat, support, and success intertwine. High-performance live online classes
              in Yoga, HIIT, Zumba &amp; Strength Training tailored for real daily routines.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/918637488702"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#ff6600] border border-[#333333] flex items-center justify-center text-white transition-colors"
                aria-label="WhatsApp Support"
              >
                <FaWhatsapp className="text-lg" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#ff6600] border border-[#333333] flex items-center justify-center text-white transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#ff6600] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:text-[#ff6600] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-[#ff6600] transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#ff6600] transition-colors">
                  Plans &amp; Pricing
                </Link>
              </li>
              <li>
                <Link to="/transformation" className="hover:text-[#ff6600] transition-colors">
                  90-Day Transformation
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="hover:text-[#ff6600] transition-colors">
                  Live Class Schedule
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#ff6600] transition-colors">
                  Reviews &amp; Transformations
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#ff6600] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#ff6600] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#ff6600] mb-4">
              Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link to="/contact" className="hover:text-[#ff6600] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#ff6600] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#ff6600] transition-colors">
                  Cancellation &amp; Refund
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#ff6600] transition-colors">
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#ff6600] mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3.5 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-[#ff6600] mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+918637488702" className="hover:text-[#ff6600] block font-bold">
                    +91 86374 88702
                  </a>
                  <a href="tel:+919597557006" className="hover:text-[#ff6600] block font-bold text-gray-400 hover:text-white">
                    +91 95975 57006
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-green-500 flex-shrink-0 text-base" />
                <a
                  href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 font-semibold"
                >
                  WhatsApp Booking Support
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#ff6600] flex-shrink-0" />
                <a
                  href="mailto:nknandhu.fitness@gmail.com"
                  className="hover:text-[#ff6600] text-xs sm:text-sm break-all font-medium"
                >
                  nknandhu.fitness@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#333333] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {CURRENT_YEAR} Fitness Mukkiyam. All rights reserved.</p>
          <p className="text-gray-400">
            India&apos;s Premier Online Fitness Studio • Mon-Sun, All 7 Days Live
          </p>
        </div>
      </div>
    </footer>
  );
}
