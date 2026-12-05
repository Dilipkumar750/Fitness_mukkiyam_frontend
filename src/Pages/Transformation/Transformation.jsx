import { useState } from 'react';
import {
  FaCheck,
  FaWhatsapp,
  FaPhoneAlt,
  FaQuoteLeft,
} from 'react-icons/fa';
import FAQSection from '../../Components/FAQSection';

export default function Transformation() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [callbackData, setCallbackData] = useState({
    name: '',
    phone: '',
    goal: 'Weight management',
    problem: '',
  });

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setCallbackData({
        name: '',
        phone: '',
        goal: 'Weight management',
        problem: '',
      });
    }, 4000);
  };

  return (
    <div className="bg-[#000000] text-white min-h-screen">
      {/* Hero with Gradient */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-[#1a1a1a] via-[#0d0d0d] to-[#000000] border-b border-[#333333] px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-[#ff6600]/20 border border-[#ff6600]/40 text-[#ff6600] text-xs font-black uppercase tracking-widest inline-block shadow-sm">
            90-DAY COACH-LED TRANSFORMATION • FITNESS MUKKIYAM
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight">
            Become your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] via-[#ff8533] to-amber-300">
              strongest self.
            </span>
          </h1>
          <p className="text-gray-300 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
            A 90-day, coach-led transformation designed around your body, your goals, and the life
            you actually live.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#callback-form"
              className="px-8 py-4 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full shadow-lg shadow-[#ff6600]/30 transition-transform hover:scale-105 uppercase tracking-wider text-sm"
            >
              Start your transformation ↗
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-4 bg-[#1a1a1a] hover:bg-[#333333] text-white font-bold rounded-full border border-gray-700 transition-colors uppercase tracking-wider text-sm"
            >
              Explore the program ↓
            </a>
          </div>

          <p className="text-xs text-gray-400 pt-4">
            ★ 25,000+ members trained live with Fitness Mukkiyam
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
              No Shortcuts. No Crash Diets.
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Just a real plan designed around your body, your goals, and your life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between hover:border-orange-200 transition-all duration-300">
              <div>
                <span className="text-3xl font-black text-[#ff6600]">01</span>
                <h3 className="text-xl font-black text-black mt-3 mb-2">Clean &amp; Healthy Eating</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  No supplements, no shakes, no crash diets. We build sustainable habits through real,
                  wholesome food that fuels your body properly.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between hover:border-orange-200 transition-all duration-300">
              <div>
                <span className="text-3xl font-black text-[#ff6600]">02</span>
                <h3 className="text-xl font-black text-black mt-3 mb-2">All Live Classes Included</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Unlimited access to Zumba, Bolly Bhangra Fit, Yoga, Aerobics, Pilates, and HIIT —
                  live with your coaches every single day.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between hover:border-orange-200 transition-all duration-300">
              <div>
                <span className="text-3xl font-black text-[#ff6600]">03</span>
                <h3 className="text-xl font-black text-black mt-3 mb-2">Personal Dietician</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Your own dietician creates a personalised Fat Loss Diet Plan matched to your goals,
                  lifestyle, and body — for faster, lasting results.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between hover:border-orange-200 transition-all duration-300">
              <div>
                <span className="text-3xl font-black text-[#ff6600]">04</span>
                <h3 className="text-xl font-black text-black mt-3 mb-2">Expert Class Guidance</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our coaches guide you on exactly which classes to attend based on your goals, so
                  every session moves you closer to your transformation.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <a
              href="tel:+918637488702"
              className="inline-flex items-center gap-2 text-black font-extrabold hover:text-[#ff6600] text-sm uppercase tracking-wider"
            >
              <FaPhoneAlt className="text-[#ff6600]" />
              <span>Call Us: +91 86374 88702 / +91 95975 57006 ↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Transformation Pricing Packs */}
      <section className="py-20 bg-gradient-to-b from-[#000000] via-[#0d0d0d] to-[#141414] text-white border-b border-[#333333]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
              Start Your Transformation Today
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
              Life-Changing Results
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Pick what fits your commitment level with Fitness Mukkiyam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 1 Month */}
            <div className="bg-[#1a1a1a] border border-[#333333] rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">
                  1 MONTH TRANSFORMATION
                </span>
                <div className="my-4">
                  <span className="text-4xl font-black text-white">₹3,500</span>
                  <span className="text-sm text-gray-500 line-through ml-2">₹4,000</span>
                  <p className="text-xs text-gray-400 mt-1">5% GST Excluded</p>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-gray-300 border-t border-[#333333] pt-5">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Unlimited Live Classes
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Content Library
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Customized Diet
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Weekly Monitoring
                  </li>
                  <li className="flex items-center gap-2 text-gray-400">
                    ✕ No Pause Option
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Priority Support
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20start%20the%201%20Month%20Transformation%20with%20Fitness%20Mukkiyam."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-8 py-3.5 bg-[#333333] hover:bg-[#ff6600] text-white font-extrabold rounded-full text-center text-xs sm:text-sm uppercase tracking-wider block transition-colors"
              >
                Start My Transformation →
              </a>
            </div>

            {/* 90 Days */}
            <div className="bg-[#1a1a1a] border border-[#ff6600] rounded-3xl p-8 flex flex-col justify-between relative shadow-2xl shadow-[#ff6600]/25">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white text-[10px] uppercase font-black px-4 py-0.5 rounded-full whitespace-nowrap shadow-md">
                ⭐ 50% OFF — Most Results
              </span>

              <div>
                <span className="text-xs font-black text-[#ff6600] uppercase tracking-widest">
                  90-DAY TRANSFORMATION
                </span>
                <div className="my-4">
                  <span className="text-4xl font-black text-white">₹6,000</span>
                  <span className="text-sm text-gray-500 line-through ml-2">₹12,000</span>
                  <p className="text-xs text-[#ff6600] font-bold mt-1">Only ₹2,000/month</p>
                  <p className="text-xs text-gray-400">5% GST Excluded</p>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-gray-300 border-t border-[#333333] pt-5">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Customized Diet + Daily Tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Weekly Counselling
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> 15 Days Pause
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Unlimited Live Classes
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Content Library
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Priority Support
                  </li>
                </ul>
              </div>

              <a
                href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20enroll%20in%20the%2090-Day%20Transformation%20at%2050%25%20off%20with%20Fitness%20Mukkiyam."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-8 py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full text-center text-xs sm:text-sm uppercase tracking-wider block transition-colors shadow-lg"
              >
                Start My Transformation →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Member Transformation Stories */}
      <section className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
              What Our Members Say
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
              Real Members. Real Results.
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Stories from members who committed to the 90-day program and changed their lives with Fitness Mukkiyam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between">
              <div>
                <FaQuoteLeft className="text-2xl text-[#ff6600]/30 mb-4" />
                <p className="text-gray-700 text-sm leading-relaxed italic mb-6">
                  &ldquo;The plan was realistic from day one. I became stronger, more consistent, and I
                  finally felt like I was doing this for myself.&rdquo;
                </p>
              </div>
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-black text-sm">Akanksha S.</h4>
                  <p className="text-[11px] text-gray-500">Fitness Mukkiyam Member</p>
                </div>
                <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full font-black text-xs">
                  12kg lost in 90 days
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between">
              <div>
                <FaQuoteLeft className="text-2xl text-[#ff6600]/30 mb-4" />
                <p className="text-gray-700 text-sm leading-relaxed italic mb-6">
                  &ldquo;I had tried so many diets before but nothing worked long-term. Fitness Mukkiyam gave me
                  real structure and a coach who actually cared.&rdquo;
                </p>
              </div>
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-black text-sm">Riya K.</h4>
                  <p className="text-[11px] text-gray-500">Fitness Mukkiyam Member</p>
                </div>
                <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full font-black text-xs">
                  8kg lost in 45 days
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between">
              <div>
                <FaQuoteLeft className="text-2xl text-[#ff6600]/30 mb-4" />
                <p className="text-gray-700 text-sm leading-relaxed italic mb-6">
                  &ldquo;My energy levels are through the roof. The live sessions kept me accountable and
                  the diet plan never felt like a punishment.&rdquo;
                </p>
              </div>
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-black text-sm">Pooja M.</h4>
                  <p className="text-[11px] text-gray-500">Fitness Mukkiyam Member</p>
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full font-black text-xs">
                  &gt;3in off waist
                </span>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-gray-500 mt-8 italic">
            * Individual results vary. Our coaches focus on sustainable, health-led progress.
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-black">
              Fitness Mukkiyam Transformation vs Other Weight Loss Programs
            </h2>
          </div>

          <div className="border border-gray-200 rounded-3xl overflow-hidden shadow-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#000000] text-white">
                <tr>
                  <th className="py-4 px-6 text-xs uppercase font-black">Feature</th>
                  <th className="py-4 px-6 text-xs uppercase font-black text-[#ff6600]">
                    FITNESS MUKKIYAM
                  </th>
                  <th className="py-4 px-6 text-xs uppercase font-black text-gray-400">
                    OTHER PROGRAMS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <td className="py-4 px-6 font-semibold">Weight Loss Approach</td>
                  <td className="py-4 px-6 text-[#ff6600] font-bold">Lasting weight loss with home food</td>
                  <td className="py-4 px-6 text-gray-500">Crash diets &amp; starvation</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold">Coach Accessibility</td>
                  <td className="py-4 px-6 text-[#ff6600] font-bold">Unlimited WhatsApp chat &amp; calls</td>
                  <td className="py-4 px-6 text-gray-500">Generic bot emails</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold">1-on-1 Guidance</td>
                  <td className="py-4 px-6 text-[#ff6600] font-bold">Scheduled video counselling</td>
                  <td className="py-4 px-6 text-gray-500">None / Extra charges</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold">Nutrition Support</td>
                  <td className="py-4 px-6 text-[#ff6600] font-bold">Tailored home-meal plans</td>
                  <td className="py-4 px-6 text-gray-500">Unrealistic calorie counting</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold">Workouts</td>
                  <td className="py-4 px-6 text-[#ff6600] font-bold">Progressive 2-way live video workouts</td>
                  <td className="py-4 px-6 text-gray-500">Boring pre-recorded videos</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Callback request form */}
      <section id="callback-form" className="py-20 bg-[#000000] text-white border-b border-[#333333]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
              Take Action
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1">
              Your next chapter starts with one small yes.
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Tell us what you&apos;re working toward. A Fitness Mukkiyam coach will help you find the right
              starting point.
            </p>
            <div className="mt-3">
              <a
                href="https://wa.me/918637488702"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5"
              >
                <FaWhatsapp className="text-sm" />
                <span>Prefer WhatsApp? Chat with us at +91 86374 88702 ↗</span>
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] p-8 rounded-3xl border border-[#333333] shadow-2xl">
            {formSubmitted ? (
              <div className="bg-green-600/20 border border-green-500/40 text-green-300 p-6 rounded-2xl text-center">
                <h3 className="font-bold text-lg">Callback Requested!</h3>
                <p className="text-xs text-green-200 mt-1">
                  A certified Fitness Mukkiyam transformation coach will call you within a few hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-4">
                <div>
                  <label htmlFor="user-name" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                    Your name
                  </label>
                  <input
                    id="user-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={callbackData.name}
                    onChange={(e) => setCallbackData({ ...callbackData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600]"
                  />
                </div>

                <div>
                  <label htmlFor="user-phone" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                    Phone number
                  </label>
                  <input
                    id="user-phone"
                    type="tel"
                    required
                    placeholder="e.g. +91 86374 88702"
                    value={callbackData.phone}
                    onChange={(e) => setCallbackData({ ...callbackData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600]"
                  />
                </div>

                <div>
                  <label htmlFor="user-goal" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                    What would you like to work on?
                  </label>
                  <select
                    id="user-goal"
                    value={callbackData.goal}
                    onChange={(e) => setCallbackData({ ...callbackData, goal: e.target.value })}
                    className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600]"
                  >
                    <option value="Weight management">Weight management</option>
                    <option value="Strength & fitness">Strength &amp; fitness</option>
                    <option value="Better daily habits">Better daily habits</option>
                    <option value="Stress & energy">Stress &amp; energy</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="user-problem" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                    Describe your problem in your own words (optional)
                  </label>
                  <textarea
                    id="user-problem"
                    rows="3"
                    placeholder="e.g., Struggling with belly fat after pregnancy or busy desk job..."
                    value={callbackData.problem}
                    onChange={(e) => setCallbackData({ ...callbackData, problem: e.target.value })}
                    className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full uppercase tracking-wider text-sm transition-colors shadow-lg shadow-[#ff6600]/30"
                >
                  Request a callback ↗
                </button>
                <p className="text-[11px] text-gray-400 text-center">
                  By continuing, you agree to be contacted by Fitness Mukkiyam about its Transformation program.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ on Transformation */}
      <FAQSection />
    </div>
  );
}
