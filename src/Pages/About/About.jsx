import { Link } from 'react-router-dom';
import { FaUsers, FaVideo, FaHeartbeat, FaWhatsapp } from 'react-icons/fa';
import FAQSection from '../../Components/FAQSection';

export default function About() {
  return (
    <div className="bg-[#000000] text-white min-h-screen">
      {/* Header with Gradient */}
      <section className="py-20 bg-gradient-to-b from-[#1a1a1a] via-[#0d0d0d] to-[#000000] border-b border-[#333333] text-center px-4">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="px-4 py-1.5 rounded-full bg-[#ff6600]/20 border border-[#ff6600]/40 text-[#ff6600] text-xs font-black uppercase tracking-widest inline-block shadow-sm">
            FITNESS MUKKIYAM • INDIA&apos;S PREMIER ONLINE FITNESS STUDIO
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white">
            Redefining Virtual Fitness From Home
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            At <strong>Fitness Mukkiyam</strong>, our mission is to bring the energy of a premium boutique gym
            directly into your living room through high-performance live interactive workout classes.
          </p>
        </div>
      </section>

      {/* Main Philosophy */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Why Members{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-amber-300">
                Choose Us
              </span>
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              Whether you&apos;re looking for online yoga classes to find your zen, or high-energy
              fitness classes for weight loss, Fitness Mukkiyam provides a seamless, live,
              high-definition 2-way experience that keeps you motivated every single day.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-5 bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] rounded-2xl text-center shadow-md">
                <span className="text-3xl sm:text-4xl font-black text-[#ff6600]">95%</span>
                <p className="text-xs sm:text-sm text-gray-400 mt-1 font-semibold">
                  Attendance Rate
                </p>
              </div>
              <div className="p-5 bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] rounded-2xl text-center shadow-md">
                <span className="text-3xl sm:text-4xl font-black text-white">30,000+</span>
                <p className="text-xs sm:text-sm text-gray-400 mt-1 font-semibold">
                  Active Members
                </p>
              </div>
              <div className="p-5 bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] rounded-2xl text-center shadow-md">
                <span className="text-3xl sm:text-4xl font-black text-[#ff6600]">25+</span>
                <p className="text-xs sm:text-sm text-gray-400 mt-1 font-semibold">
                  Certified Coaches
                </p>
              </div>
              <div className="p-5 bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] rounded-2xl text-center shadow-md">
                <span className="text-3xl sm:text-4xl font-black text-white">4.9 ★</span>
                <p className="text-xs sm:text-sm text-gray-400 mt-1 font-semibold">
                  500+ Verified Reviews
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] p-8 rounded-3xl shadow-xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                <FaVideo />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Live Online Yoga Classes in India</h3>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                  Experience authentic online live yoga classes with certified gurus. From Hatha to
                  Power Yoga, our sessions are designed for all levels — beginner to advanced.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                <FaHeartbeat />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Online HIIT &amp; Zumba Fitness Sessions</h3>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                  Join high-octane live online fitness sessions including HIIT, Zumba, and Strength
                  Training. Real-time coaching means real-time results from home.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                <FaUsers />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Community &amp; Accountability</h3>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">
                  Zero judgment, warm high-fives, and mentors who check in when you miss a class.
                  Fitness is easier and sustainable when you do it together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusive Section */}
      <section className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200 text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
            Our Culture
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
            Who Can Join?
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-orange-600 my-4">
            &ldquo;No age limit. No judgement. Just progress.&rdquo;
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            From beginners taking their very first squat to busy working moms managing kids and
            careers, Fitness Mukkiyam is built to adapt seamlessly to your lifestyle.
          </p>

          <div className="pt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2 shadow-lg shadow-[#ff6600]/30"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book ₹1 Trial On WhatsApp (+91 86374 88702)</span>
            </a>
            <Link
              to="/programs"
              className="px-8 py-3.5 bg-black hover:bg-[#333333] text-white font-bold rounded-full text-xs sm:text-sm uppercase tracking-wider transition-colors"
            >
              Explore Our Programs
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />
    </div>
  );
}
