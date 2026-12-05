import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaHeart } from 'react-icons/fa';
import FAQSection from '../../Components/FAQSection';

const WORKOUT_PLANS = [
  {
    name: 'STARTER',
    duration: '1 Month',
    price: '₹1,699',
    originalPrice: '₹1,999',
    monthlyBreakdown: '₹1,699 / month',
    features: [
      '30 Live Classes',
      'Certified Form Correction',
      'All Batches (Morning & Evening)',
      'No Pause Facility',
      'No Content Library',
    ],
  },
  {
    name: 'STANDARD',
    duration: '3+1 Months (+1 Month FREE)',
    price: '₹2,900',
    originalPrice: '₹3,999',
    monthlyBreakdown: 'Only ₹725 / month',
    note: 'Festive Offer',
    features: [
      '120 Sessions + 1 Month FREE',
      '10 Days Pause Facility',
      'Complete Content Library',
      'Workout Form Guidance',
      'UPI · Cards · Wallets',
    ],
  },
  {
    name: 'PRO',
    duration: '6+2 Months (+2 Months FREE)',
    price: '₹4,600',
    originalPrice: '₹5,999',
    monthlyBreakdown: 'Only ₹575 / month',
    note: 'Most Popular',
    inverted: true,
    features: [
      'Unlimited Live Classes',
      '20 Days Pause Facility',
      'Complete Content Library',
      'Workout & Recovery Guidance',
      '2 Months Extra FREE',
    ],
  },
  {
    name: 'ELITE',
    duration: '1 Year + 3 Months (+3 Months FREE)',
    price: '₹5,900',
    originalPrice: '₹8,999',
    monthlyBreakdown: 'Only ₹394 / month',
    note: 'Best Value',
    features: [
      'Unlimited Classes For 15 Months',
      '30 Days Pause Facility',
      'Full Content Library Access',
      'Priority Coach Check-ins',
      '3 Months Extra FREE',
    ],
  },
];

const TRANSFORMATION_PLANS = [
  {
    name: '1 MONTH TRANSFORMATION',
    duration: '1 Month',
    price: '₹3,500',
    originalPrice: '₹4,000',
    monthlyBreakdown: '₹3,500 / month',
    features: [
      'Unlimited Live Classes',
      'Personal Dietician Assigned',
      'Customized Home-Food Diet',
      'Weekly Weight & Inch Monitoring',
      'Priority Coach WhatsApp Support',
      'No Pause Option',
    ],
  },
  {
    name: '90-DAY TRANSFORMATION',
    duration: '90 Days',
    price: '₹6,000',
    originalPrice: '₹12,000',
    monthlyBreakdown: 'Only ₹2,000 / month',
    note: '50% OFF · Most Results',
    inverted: true,
    features: [
      'Unlimited Live Classes (All 7 Days)',
      'Customized Diet + Daily Tracking',
      'Weekly Video Counselling',
      '15 Days Pause Facility',
      'Content Library Access',
      'Priority VIP Support',
    ],
  },
  {
    name: '3 MONTHS PREMIUM',
    duration: '3 Months',
    price: '₹4,999',
    originalPrice: '₹6,499',
    monthlyBreakdown: 'Only ₹1,667 / month',
    note: 'Popular Diet Pack',
    features: [
      'Unlimited Live Classes',
      'Monthly Diet Consultation',
      '10 Days Pause Facility',
      'Content Library Included',
      'Full Habit Tracking',
    ],
  },
];

const FAMILY_PLAN = {
  name: 'FAMILY FITNESS PLAN',
  duration: '3 Months Membership',
  price: '₹5,000',
  originalPrice: '₹6,000',
  monthlyBreakdown: 'Only ₹1,667 / month (For Entire Family)',
  features: [
    'Valid for up to 3 Family Members',
    'Unlimited Live Classes for all 3 profiles',
    'Complete Content Library Access',
    'Buy Now, Start Later Guarantee',
    'All batches: Yoga, HIIT, Zumba & Strength',
  ],
};

export default function Pricing() {
  const [activeTab, setActiveTab] = useState('workout');

  const getWhatsAppEnrollUrl = (planName, price) => {
    const msg = `Hi Fitness Mukkiyam! I want to enroll in the ${planName} plan (${price}). Please guide me with payment and batch onboarding.`;
    return `https://wa.me/918637488702?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      {/* Signal Orange Banner */}
      <section className="bg-[#FF5500] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-bold text-black/80">
              SEASONAL FIT OFFER · BUY NOW, START LATER
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white leading-none">
              Buy Now, Start Later — Up to 50% OFF
            </h1>
            <p className="text-sm sm:text-base text-white/95 font-medium">
              Lock in your membership today and activate whenever ready. Every multi-month pack
              includes full multi-week Training Plans and the 21-Day Fat to Fit Challenge.
            </p>
          </div>
          <div className="bg-[#070707] text-white p-5 space-y-1 shrink-0 font-mono text-xs tabular-nums">
            <p className="text-neutral-400">DIRECT ENROLLMENT DESK</p>
            <p className="text-sm font-bold">+91 86374 88702</p>
            <p className="text-sm font-bold text-neutral-300">+91 95975 57006</p>
          </div>
        </div>
      </section>

      {/* Plans Matrix */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/15 mb-12">
          <div className="inline-flex flex-wrap border border-white/20 bg-[#111111]">
            {[
              { id: 'workout', label: 'Workout Plans' },
              { id: 'transformation', label: 'Workout + Diet Plans' },
              { id: 'family', label: 'Family Fitness' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#FF5500] text-white'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-neutral-400">5% GST EXCLUDED · INSTANT ONBOARDING</p>
        </div>

        {activeTab === 'workout' && (
          <div className="space-y-8">
            <div className="max-w-2xl space-y-1">
              <h2 className="font-display text-4xl font-extrabold text-white">
                Daily Workout Plans
              </h2>
              <p className="text-sm text-neutral-400">
                Live daily workouts with Fitness Mukkiyam — Yoga, HIIT, Zumba &amp; Strength
                Training.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20">
              {WORKOUT_PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`p-7 flex flex-col justify-between space-y-8 ${
                    plan.inverted ? 'bg-white text-[#070707]' : 'bg-[#0E0E0E] text-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="font-bold text-[#FF5500]">{plan.name}</span>
                      {plan.note && (
                        <span className={plan.inverted ? 'text-[#070707] font-bold' : 'text-neutral-300'}>
                          {plan.note}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-sm font-semibold font-sans ${
                        plan.inverted ? 'text-neutral-700' : 'text-neutral-200'
                      }`}
                    >
                      {plan.duration}
                    </h3>

                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-5xl font-extrabold tabular-nums">
                          {plan.price}
                        </span>
                        <span className="text-xs text-neutral-500 line-through tabular-nums">
                          {plan.originalPrice}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-[#FF5500] font-semibold mt-1 tabular-nums">
                        {plan.monthlyBreakdown}
                      </p>
                    </div>

                    <ul
                      className={`space-y-2.5 text-xs border-t pt-4 ${
                        plan.inverted
                          ? 'border-black/15 text-neutral-800'
                          : 'border-white/15 text-neutral-300'
                      }`}
                    >
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <FaCheck className="text-[#FF5500] mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-4 border-t space-y-2 ${
                      plan.inverted ? 'border-black/15' : 'border-white/15'
                    }`}
                  >
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 px-4 font-bold text-center text-xs sm:text-sm block transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'bg-[#FF5500] hover:bg-[#070707] text-white'
                          : 'bg-white/10 hover:bg-[#FF5500] text-white'
                      }`}
                    >
                      Enroll Now
                    </a>
                    <span className="block text-[11px] text-center text-neutral-500 font-mono">
                      UPI · Cards · Wallets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'transformation' && (
          <div className="space-y-8">
            <div className="max-w-2xl space-y-1">
              <h2 className="font-display text-4xl font-extrabold text-white">
                Workout + Diet Plans
              </h2>
              <p className="text-sm text-neutral-400">
                Complete transformation with personalised diet consultations, weekly monitoring, and
                priority coach support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20">
              {TRANSFORMATION_PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`p-7 sm:p-8 flex flex-col justify-between space-y-8 ${
                    plan.inverted ? 'bg-white text-[#070707]' : 'bg-[#0E0E0E] text-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs gap-2">
                      <span className="font-bold text-[#FF5500]">{plan.name}</span>
                      {plan.note && (
                        <span className={plan.inverted ? 'text-[#070707] font-bold' : 'text-neutral-300'}>
                          {plan.note}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-sm font-semibold font-sans ${
                        plan.inverted ? 'text-neutral-700' : 'text-neutral-200'
                      }`}
                    >
                      {plan.duration}
                    </h3>

                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-5xl font-extrabold tabular-nums">
                          {plan.price}
                        </span>
                        <span className="text-xs text-neutral-500 line-through tabular-nums">
                          {plan.originalPrice}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-[#FF5500] font-semibold mt-1 tabular-nums">
                        {plan.monthlyBreakdown}
                      </p>
                    </div>

                    <ul
                      className={`space-y-2.5 text-xs sm:text-sm border-t pt-4 ${
                        plan.inverted
                          ? 'border-black/15 text-neutral-800'
                          : 'border-white/15 text-neutral-300'
                      }`}
                    >
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <FaCheck className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-4 border-t space-y-2 ${
                      plan.inverted ? 'border-black/15' : 'border-white/15'
                    }`}
                  >
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 px-4 font-bold text-center text-xs sm:text-sm block transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'bg-[#FF5500] hover:bg-[#070707] text-white'
                          : 'bg-white/10 hover:bg-[#FF5500] text-white'
                      }`}
                    >
                      Enroll Now
                    </a>
                    <span className="block text-[11px] text-center text-neutral-500 font-mono">
                      UPI · Cards · Wallets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'family' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white text-[#070707] p-8 sm:p-10 border border-white/20 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/15 pb-5">
                <div>
                  <p className="font-mono text-xs font-bold text-[#FF5500]">
                    {FAMILY_PLAN.name} · UP TO 3 FAMILY MEMBERS
                  </p>
                  <h2 className="font-display text-4xl font-extrabold text-[#070707] mt-1">
                    {FAMILY_PLAN.duration}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-extrabold text-[#070707] tabular-nums">
                      {FAMILY_PLAN.price}
                    </span>
                    <span className="text-xs text-neutral-500 line-through tabular-nums">
                      {FAMILY_PLAN.originalPrice}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#FF5500] font-semibold tabular-nums">
                    {FAMILY_PLAN.monthlyBreakdown}
                  </p>
                </div>
              </div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                Train together from home with unlimited live classes and full content library
                access for up to three family profiles under one membership.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-neutral-800">
                {FAMILY_PLAN.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <FaCheck className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-black/15">
                <a
                  href={getWhatsAppEnrollUrl(FAMILY_PLAN.name, FAMILY_PLAN.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 bg-[#FF5500] hover:bg-[#070707] text-white font-bold text-center text-sm block transition-colors whitespace-nowrap"
                >
                  Secure Family Spot &amp; Enroll Now
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 bg-[#111111] border border-white/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <p className="font-mono text-xs font-semibold text-[#FF5500]">
              SPONSOR A MEMBERSHIP
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Donate to help a student or senior citizen join live classes free.
            </h3>
            <p className="text-xs text-neutral-400">
              Contributions starting at ₹299 go directly into tuition scholarships.
            </p>
          </div>
          <Link
            to="/donate"
            className="px-6 py-3.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <FaHeart className="text-xs" />
            <span>Donate Now</span>
          </Link>
        </div>

        <p className="font-mono text-xs text-neutral-500 mt-8">
          * All plans include community support and structured training tracks. 5% GST excluded.
        </p>
      </section>

      <FAQSection />
    </div>
  );
}
