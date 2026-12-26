import { useState } from 'react';
import { FaCheck, FaWhatsapp, FaPhoneAlt, FaCheckCircle, FaLock } from 'react-icons/fa';
import FAQSection from '../../Components/FAQSection';
import ImageWithFallback from '../../Components/ImageWithFallback';
import CheckoutModal from '../../Components/CheckoutModal';
import { useStudioData } from '../../context/useStudioData';
import { api } from '../../services/api';

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Clean & Healthy Eating',
    desc: 'No supplements, no shakes, no crash diets. We build sustainable habits through real, wholesome food that fuels your body properly.',
  },
  {
    num: '02',
    title: 'All Live Classes Included',
    desc: 'Unlimited access to Zumba, Bolly-Bhangra Fit, Yoga, Aerobics, Pilates, and HIIT — live with your coaches every single day.',
  },
  {
    num: '03',
    title: 'Personal Dietician',
    desc: 'Your own dietician creates a personalised Fat Loss Diet Plan matched to your goals, lifestyle, and body for lasting results.',
  },
  {
    num: '04',
    title: 'Expert Class Guidance',
    desc: 'Our coaches guide you on exactly which classes to attend based on your goals, so every session moves you closer to transformation.',
  },
];

const MEMBER_STORIES = [
  {
    name: 'Akanksha S.',
    outcome: '12kg lost in 90 days',
    quote:
      'The plan was realistic from day one. I became stronger, more consistent, and I finally felt like I was doing this for myself.',
  },
  {
    name: 'Riya K.',
    outcome: '8kg lost in 45 days',
    quote:
      'I had tried so many diets before but nothing worked long-term. Fitness Mukkiyam gave me real structure and a coach who actually cared.',
  },
  {
    name: 'Pooja M.',
    outcome: '>3in off waist',
    quote:
      'My energy levels are through the roof. The live sessions kept me accountable and the diet plan never felt like a punishment.',
  },
];

export default function Transformation() {
  const { pricing } = useStudioData();
  const [checkoutPkg, setCheckoutPkg] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const oneMonthPack = pricing.find((p) => p.id === 'transformation-1m') || {
    id: 'transformation-1m',
    name: '1 MONTH WORKOUTS & DIET',
    duration: '1 Month',
    price: '₹3,000',
    monthlyBreakdown: '₹3,000 / month',
  };
  const ninetyDayPack = pricing.find((p) => p.id === 'transformation-90d') || {
    id: 'transformation-90d',
    name: '90-DAY TRANSFORMATION',
    duration: '90 Days',
    price: '₹8,499',
    monthlyBreakdown: 'Only ₹2,833 / month',
  };
  const personalOneMonthPack = pricing.find((p) => p.id === 'personal-elite-1m') || {
    id: 'personal-elite-1m',
    name: '1-ON-1 ELITE (1 MONTH)',
    duration: '1 Month',
    price: '₹4,699',
    monthlyBreakdown: '₹4,699 / month · Daily Monitoring',
  };
  const personalThreeMonthPack = pricing.find((p) => p.id === 'personal-elite-3m') || {
    id: 'personal-elite-3m',
    name: '1-ON-1 ELITE (3 MONTHS)',
    duration: '3 Months',
    price: '₹10,999',
    monthlyBreakdown: 'Only ₹3,666 / month · Daily Monitoring',
  };
  const [errorMsg, setErrorMsg] = useState('');
  const [callbackData, setCallbackData] = useState({
    name: '',
    phone: '',
    goal: 'Weight management',
    problem: '',
  });

  const handleCallbackSubmit = async (e) => {
    e.preventDefault();
    const digits = callbackData.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    setErrorMsg('');
    try {
      await api.createInquiry({
        name: callbackData.name,
        phone: callbackData.phone,
        program: `90-Day Transformation (${callbackData.goal})`,
        message: callbackData.problem,
      });
    } catch {
      // Allow UI confirmation even if offline
    }
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormSubmitted(false);
    setCallbackData({
      name: '',
      phone: '',
      goal: 'Weight management',
      problem: '',
    });
  };

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      {/* Split Poster Hero */}
      <section className="py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="font-mono text-xs font-semibold text-[#FF5A00]">
                90-DAY COACH-LED TRANSFORMATION · 25,000+ TRAINED
              </p>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] text-balance">
                Become your <span className="text-[#FF5A00]">strongest self.</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                A 90-day, coach-led transformation built around your body, your goals, and the
                home-cooked routine you actually live.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#callback-form"
                  className="px-7 py-4 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors whitespace-nowrap"
                >
                  Start Your Transformation
                </a>
                <a
                  href="#how-it-works"
                  className="px-6 py-4 bg-transparent hover:bg-white/5 text-white border border-white/25 font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  How It Works
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] sm:min-h-[380px] overflow-hidden border border-white/20 bg-[#111111]">
                <ImageWithFallback
                  src="/src/assets/images/transformation_coaching_1796481097682.jpg"
                  alt="Online nutrition and transformation coach reviewing meal plans"
                  fallbackTitle="90-Day Transformation Coaching"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold text-[#FF5A00]">HOW IT WORKS</p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707] leading-tight">
                No Shortcuts. No Crash Diets.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600">
                Just a real plan designed around your body, your goals, and your daily schedule.
              </p>
            </div>
            <a
              href="tel:+918637488702"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#070707] hover:text-[#FF5A00] transition-colors tabular-nums shrink-0"
            >
              <FaPhoneAlt className="text-[#FF5A00]" />
              <span>+91 86374 88702 / +91 95975 57006</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-[#F5F4F0]">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.num} className="p-7 space-y-4">
                <span className="font-display text-4xl font-extrabold text-[#FF5A00] tabular-nums block">
                  {item.num}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#070707]">{item.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Packs */}
      <section className="py-20 bg-[#070707] text-white border-b border-white/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold text-[#FF5A00]">TRANSFORMATION PACKS</p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Pick what fits your commitment level.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20">
            <div className="bg-[#0E0E0E] p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="font-mono text-xs font-semibold text-neutral-400">
                  {oneMonthPack.name}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-extrabold text-white tabular-nums">
                    {oneMonthPack.price}
                  </span>
                </div>
                <p className="font-mono text-xs text-neutral-400">
                  {oneMonthPack.monthlyBreakdown || '₹3,000 / month'} · 5% GST Excluded
                </p>

                <ul className="space-y-2.5 text-sm text-neutral-300 border-t border-white/15 pt-5">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Unlimited Live Classes
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Content Library
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Customized Home-Food Diet
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Weekly Monitoring &amp; Priority Support
                  </li>
                  <li className="text-neutral-500 text-xs pt-1">No Pause Option</li>
                </ul>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setCheckoutPkg(oneMonthPack)}
                  className="w-full py-3.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-center text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <FaLock className="text-xs" />
                  <span>Pay Online &amp; Activate ({oneMonthPack.price})</span>
                </button>
                <a
                  href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20start%20the%201%20Month%20Transformation%20with%20Fitness%20Mukkiyam."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-white/10 hover:bg-[#FF5A00] text-white font-bold text-center text-xs block transition-colors whitespace-nowrap"
                >
                  Enroll via WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-white text-[#070707] p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-[#FF5A00]">{ninetyDayPack.name}</span>
                  <span className="font-bold text-[#070707]">MOST RESULTS</span>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold text-[#070707] tabular-nums">
                      {ninetyDayPack.price}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#FF5A00] font-semibold mt-1 tabular-nums">
                    {ninetyDayPack.monthlyBreakdown || 'Only ₹2,833 / month'} · 5% GST Excluded
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-neutral-800 border-t border-black/15 pt-5">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Customized Diet + Daily Tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Weekly Video Counselling
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> 15 Days Pause Facility
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Unlimited Live Classes + Content Library
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#FF5A00] text-xs" /> Priority VIP Coach Support
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setCheckoutPkg(ninetyDayPack)}
                  className="w-full py-3.5 bg-[#FF5A00] hover:bg-[#070707] text-white font-bold text-center text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <FaLock className="text-xs" />
                  <span>Pay Online &amp; Activate ({ninetyDayPack.price})</span>
                </button>
                <a
                  href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20enroll%20in%20the%2090-Day%20Transformation%20with%20Fitness%20Mukkiyam."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 border border-black/20 hover:bg-[#070707] hover:text-white text-[#070707] font-bold text-center text-xs block transition-colors whitespace-nowrap"
                >
                  Enroll via WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* 1-on-1 Elite Personal Training (Daily Monitoring) */}
          <div className="pt-6 space-y-6">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold text-[#FF5A00]">
                1-ON-1 ELITE TRAINING PLAN · DAILY MONITORING
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Dedicated 1-on-1 Personal Coach with Daily Accountability.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20">
              {[personalOneMonthPack, personalThreeMonthPack].map((pack) => {
                const isFeatured = Boolean(pack.inverted || pack.id === 'personal-elite-3m');
                return (
                  <div
                    key={pack.id}
                    className={`p-8 flex flex-col justify-between space-y-8 ${
                      isFeatured ? 'bg-white text-[#070707]' : 'bg-[#0E0E0E] text-white'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-[#FF5A00]">{pack.name}</span>
                        <span className={isFeatured ? 'font-bold text-[#070707]' : 'text-neutral-300'}>
                          DAILY MONITORING
                        </span>
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display text-5xl font-extrabold tabular-nums">
                            {pack.price}
                          </span>
                        </div>
                        <p className="font-mono text-xs text-[#FF5A00] font-semibold mt-1 tabular-nums">
                          {pack.monthlyBreakdown} · 5% GST Excluded
                        </p>
                      </div>
                      <ul
                        className={`space-y-2.5 text-sm border-t pt-5 ${
                          isFeatured
                            ? 'border-black/15 text-neutral-800'
                            : 'border-white/15 text-neutral-300'
                        }`}
                      >
                        <li className="flex items-center gap-2">
                          <FaCheck className="text-[#FF5A00] text-xs" /> Dedicated 1-on-1 Personal Coach
                        </li>
                        <li className="flex items-center gap-2">
                          <FaCheck className="text-[#FF5A00] text-xs" /> Daily Weight, Meal &amp; Habit Monitoring
                        </li>
                        <li className="flex items-center gap-2">
                          <FaCheck className="text-[#FF5A00] text-xs" /> Customized Workout + Home Diet Plan
                        </li>
                        <li className="flex items-center gap-2">
                          <FaCheck className="text-[#FF5A00] text-xs" /> Daily WhatsApp Check-ins &amp; Form Feedback
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setCheckoutPkg(pack)}
                        className={`w-full py-3.5 bg-[#FF5A00] text-white font-bold text-center text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                          isFeatured ? 'hover:bg-[#070707]' : 'hover:bg-white hover:text-[#070707]'
                        }`}
                      >
                        <FaLock className="text-xs" />
                        <span>Pay Online &amp; Activate ({pack.price})</span>
                      </button>
                      <a
                        href={`https://wa.me/918637488702?text=${encodeURIComponent(
                          `Hi Fitness Mukkiyam! I want to enroll in the ${pack.name} (${pack.price}) with Daily Monitoring.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-2.5 font-bold text-center text-xs block transition-colors whitespace-nowrap ${
                          isFeatured
                            ? 'border border-black/20 hover:bg-[#070707] hover:text-white text-[#070707]'
                            : 'bg-white/10 hover:bg-[#FF5A00] text-white'
                        }`}
                      >
                        Enroll via WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Member Stories + Comparison Table */}
      <section className="py-20 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#FF5A00]">
                REAL MEMBERS. REAL RESULTS.
              </p>
              <h2 className="font-display text-4xl font-extrabold text-[#070707]">
                Verified 90-day outcomes from home.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-white">
              {MEMBER_STORIES.map((story) => (
                <article key={story.name} className="p-7 flex flex-col justify-between space-y-6">
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#070707]">{story.name}</span>
                    <span className="font-mono font-bold text-[#FF5A00] tabular-nums">
                      {story.outcome}
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-xs text-neutral-500 mt-4">
              * Individual results vary. Our coaches focus on sustainable, health-led progress.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="font-display text-3xl font-extrabold text-[#070707]">
              Fitness Mukkiyam vs Other Weight Loss Programs
            </h3>

            <div className="bg-white border border-black/15 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#070707] text-white font-mono text-xs">
                  <tr>
                    <th className="py-4 px-6 font-semibold">FEATURE</th>
                    <th className="py-4 px-6 font-semibold text-[#FF5A00]">FITNESS MUKKIYAM</th>
                    <th className="py-4 px-6 font-semibold text-neutral-400">OTHER PROGRAMS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/15">
                  <tr>
                    <td className="py-4 px-6 font-semibold">Weight Loss Approach</td>
                    <td className="py-4 px-6 text-[#070707] font-semibold">
                      Lasting weight loss with home food
                    </td>
                    <td className="py-4 px-6 text-neutral-500">Crash diets &amp; starvation</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold">Coach Accessibility</td>
                    <td className="py-4 px-6 text-[#070707] font-semibold">
                      Unlimited WhatsApp chat &amp; calls
                    </td>
                    <td className="py-4 px-6 text-neutral-500">Generic bot emails</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold">1-on-1 Guidance</td>
                    <td className="py-4 px-6 text-[#070707] font-semibold">
                      Scheduled video counselling
                    </td>
                    <td className="py-4 px-6 text-neutral-500">None / Extra charges</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold">Nutrition Support</td>
                    <td className="py-4 px-6 text-[#070707] font-semibold">
                      Tailored home-meal plans
                    </td>
                    <td className="py-4 px-6 text-neutral-500">Unrealistic calorie counting</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold">Workouts</td>
                    <td className="py-4 px-6 text-[#070707] font-semibold">
                      Progressive 2-way live video workouts
                    </td>
                    <td className="py-4 px-6 text-neutral-500">Pre-recorded videos</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Callback Form */}
      <section id="callback-form" className="py-20 bg-[#070707] text-white border-b border-white/15">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs font-semibold text-[#FF5A00]">TAKE ACTION</p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
              Your next chapter starts with one conversation.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400">
              Tell us what you&apos;re working toward. A Fitness Mukkiyam coach will reach out to
              find the right starting point.
            </p>
            <a
              href="https://wa.me/918637488702"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-semibold text-[#FF5A00] hover:text-white inline-flex items-center gap-1.5 transition-colors tabular-nums"
            >
              <FaWhatsapp />
              <span>Prefer WhatsApp? Chat at +91 86374 88702</span>
            </a>
          </div>

          <div className="bg-[#111111] border border-white/15 p-6 sm:p-8">
            {formSubmitted ? (
              <div className="space-y-4 py-4">
                <div className="flex items-start gap-3 text-white">
                  <FaCheckCircle className="text-[#FF5A00] text-2xl mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-display text-3xl font-bold">Callback Requested</h3>
                    <p className="text-sm text-neutral-300 mt-1">
                      Thank you, {callbackData.name}. A certified Fitness Mukkiyam coach will call{' '}
                      <span className="font-mono">{callbackData.phone}</span> shortly.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-bold transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="space-y-5">
                {errorMsg && (
                  <p className="text-xs font-semibold text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/30 px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="user-name" className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5">
                      YOUR NAME
                    </label>
                    <input
                      id="user-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={callbackData.name}
                      onChange={(e) => setCallbackData({ ...callbackData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00]"
                    />
                  </div>
                  <div>
                    <label htmlFor="user-phone" className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5">
                      PHONE NUMBER
                    </label>
                    <input
                      id="user-phone"
                      type="tel"
                      required
                      placeholder="+91 86374 88702"
                      value={callbackData.phone}
                      onChange={(e) => setCallbackData({ ...callbackData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="user-goal" className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5">
                    PRIMARY GOAL
                  </label>
                  <select
                    id="user-goal"
                    value={callbackData.goal}
                    onChange={(e) => setCallbackData({ ...callbackData, goal: e.target.value })}
                    className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00]"
                  >
                    <option value="Weight management">Weight management</option>
                    <option value="Strength & fitness">Strength &amp; fitness</option>
                    <option value="Better daily habits">Better daily habits</option>
                    <option value="Stress & energy">Stress &amp; energy</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="user-problem" className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5">
                    ROUTINE OR CHALLENGE (OPTIONAL)
                  </label>
                  <textarea
                    id="user-problem"
                    rows="3"
                    placeholder="e.g., Struggling with belly fat or busy desk job..."
                    value={callbackData.problem}
                    onChange={(e) => setCallbackData({ ...callbackData, problem: e.target.value })}
                    className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors"
                >
                  Request a Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <FAQSection />

      <CheckoutModal
        pkg={checkoutPkg}
        isOpen={Boolean(checkoutPkg)}
        onClose={() => setCheckoutPkg(null)}
      />
    </div>
  );
}
