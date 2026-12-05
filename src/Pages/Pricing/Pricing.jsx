import { useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import FAQSection from '../../Components/FAQSection';

export default function Pricing() {
  const [activeTab, setActiveTab] = useState('workout'); // 'workout' | 'transformation' | 'family'

  const workoutPlans = [
    {
      name: 'STARTER',
      tag: 'Basic Access',
      duration: '1 Month',
      price: '₹1,699',
      originalPrice: '₹1,999',
      monthlyBreakdown: '₹1,699/month',
      badge: null,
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
      tag: 'Festive Offer',
      duration: '3+1 Months (+1 Month FREE)',
      price: '₹2,900',
      originalPrice: '₹3,999',
      monthlyBreakdown: 'Only ₹725/month',
      badge: 'Festive Offer',
      highlight: true,
      features: [
        '120 Sessions + 1 Month FREE',
        '10 Days Pause Facility',
        'Complete Content Library',
        'Workout Form Guidance',
        'Secure · UPI · Cards · Wallets',
      ],
    },
    {
      name: 'PRO',
      tag: 'Most Popular',
      duration: '6+2 Months (+2 Months FREE)',
      price: '₹4,600',
      originalPrice: '₹5,999',
      monthlyBreakdown: 'Only ₹575/month',
      badge: 'Most Popular',
      highlight: true,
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
      tag: 'Best Value',
      duration: '1 Year + 3 Months (+3 Months FREE)',
      price: '₹5,900',
      originalPrice: '₹8,999',
      monthlyBreakdown: 'Only ₹394/month',
      badge: 'Best Value',
      features: [
        'Unlimited Classes For 15 Months',
        '30 Days Pause Facility',
        'Full Content Library Access',
        'Priority Coach Check-ins',
        '3 Months Extra FREE',
      ],
    },
  ];

  const transformationPlans = [
    {
      name: '1 MONTH TRANSFORMATION',
      tag: 'Kickstarter',
      duration: '1 Month',
      price: '₹3,500',
      originalPrice: '₹4,000',
      monthlyBreakdown: '₹3,500/month',
      badge: null,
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
      tag: '50% OFF — Most Results',
      duration: '90 Days',
      price: '₹6,000',
      originalPrice: '₹12,000',
      monthlyBreakdown: 'Only ₹2,000/month',
      badge: '50% OFF',
      highlight: true,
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
      tag: 'Comprehensive',
      duration: '3 Months',
      price: '₹4,999',
      originalPrice: '₹6,499',
      monthlyBreakdown: 'Only ₹1,667/month',
      badge: 'Popular Diet Pack',
      features: [
        'Unlimited Live Classes',
        'Monthly Diet Consultation',
        '10 Days Pause Facility',
        'Content Library Included',
        'Full Habit Tracking',
      ],
    },
  ];

  const familyPlan = {
    name: 'FAMILY FITNESS PLAN',
    tag: 'Train Together',
    duration: '3 Months Membership',
    price: '₹5,000',
    originalPrice: '₹6,000',
    monthlyBreakdown: 'Only ₹1,667/month (For Entire Family)',
    features: [
      'Valid for up to 3 Family Members',
      'Unlimited Live Classes for all 3 profiles',
      'Complete Content Library Access',
      'Buy Now, Start Later Guarantee',
      'All batches: Yoga, HIIT, Zumba & Strength',
    ],
  };

  const getWhatsAppEnrollUrl = (planName, price) => {
    const msg = `Hi Fitness Mukkiyam! I want to enroll in the ${planName} plan (${price}). Please guide me with payment and batch onboarding.`;
    return `https://wa.me/918637488702?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-[#000000] text-white min-h-screen">
      {/* Festive Banner with Gradient */}
      <section className="bg-gradient-to-r from-[#ff6600] via-[#ff3b00] to-amber-500 text-black py-10 px-4 text-center">
        <div className="max-w-5xl mx-auto space-y-3">
          <span className="bg-black text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block shadow-sm">
            ✦ GREAT FESTIVE FIT SALE • VALID TILL 9TH NOVEMBER
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">
            BUY NOW, START LATER!
          </h1>
          <p className="text-white text-sm sm:text-base font-bold">
            Book Now &amp; Start When You&apos;re Ready • Exclusive Festive Renewal Offers
          </p>
          <div className="inline-block bg-white text-black font-extrabold px-5 py-2 rounded-xl text-xs sm:text-sm shadow-md">
            🎁 BONUS: Renew by 31st Oct &amp; Get 21-Day FAT TO FIT CHALLENGE FREE!
          </div>
          <div className="pt-2 text-xs font-black text-black">
            Call: +91 86374 88702 | +91 95975 57006
          </div>
        </div>
      </section>

      {/* Plan Tabs */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('workout')}
            className={`px-6 py-3 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all ${
              activeTab === 'workout'
                ? 'bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white shadow-lg shadow-[#ff6600]/30'
                : 'bg-[#1a1a1a] text-gray-300 hover:bg-[#333333]'
            }`}
          >
            Workout Plans
          </button>
          <button
            onClick={() => setActiveTab('transformation')}
            className={`px-6 py-3 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all ${
              activeTab === 'transformation'
                ? 'bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white shadow-lg shadow-[#ff6600]/30'
                : 'bg-[#1a1a1a] text-gray-300 hover:bg-[#333333]'
            }`}
          >
            Workout + Diet Plans
          </button>
          <button
            onClick={() => setActiveTab('family')}
            className={`px-6 py-3 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all ${
              activeTab === 'family'
                ? 'bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white shadow-lg shadow-[#ff6600]/30'
                : 'bg-[#1a1a1a] text-gray-300 hover:bg-[#333333]'
            }`}
          >
            Family Fitness
          </button>
        </div>

        {/* WORKOUT PLANS */}
        {activeTab === 'workout' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-white">Daily Workout Plans</h2>
              <p className="text-gray-400 text-sm mt-1">
                Live daily workouts with Fitness Mukkiyam — Yoga, HIIT, Zumba &amp; Strength Training.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {workoutPlans.map((plan, i) => (
                <div
                  key={i}
                  className={`bg-[#1a1a1a] rounded-3xl p-6 sm:p-7 border flex flex-col justify-between relative ${
                    plan.highlight
                      ? 'border-[#ff6600] shadow-xl shadow-[#ff6600]/20'
                      : 'border-[#333333]'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white text-[10px] uppercase font-black px-3 py-0.5 rounded-full whitespace-nowrap shadow-sm">
                      {plan.badge}
                    </span>
                  )}

                  <div>
                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest">
                      {plan.name}
                    </span>
                    <h3 className="text-sm font-bold text-gray-200 mt-1">{plan.duration}</h3>

                    <div className="my-5">
                      <span className="text-3xl sm:text-4xl font-black text-white">{plan.price}</span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {plan.originalPrice}
                      </span>
                      <p className="text-xs text-[#ff6600] font-bold mt-1">
                        {plan.monthlyBreakdown}
                      </p>
                      <p className="text-[11px] text-gray-400">5% GST Excluded</p>
                    </div>

                    <ul className="space-y-2.5 text-xs text-gray-300 border-t border-[#333333] pt-5">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <FaCheck className="text-[#ff6600] mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#333333]">
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full text-center text-xs uppercase tracking-wider block transition-colors shadow-md"
                    >
                      Enroll Now
                    </a>
                    <span className="block text-[10px] text-center text-gray-400 mt-2">
                      Secure · UPI · Cards · Wallets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WORKOUT + DIET PLANS */}
        {activeTab === 'transformation' && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-white">Workout + Diet Plans</h2>
              <p className="text-gray-400 text-sm mt-1">
                Complete transformation with personalised diet consultations, weekly monitoring, and
                priority coach support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {transformationPlans.map((plan, i) => (
                <div
                  key={i}
                  className={`bg-[#1a1a1a] rounded-3xl p-8 border flex flex-col justify-between relative ${
                    plan.highlight
                      ? 'border-[#ff6600] shadow-2xl shadow-[#ff6600]/25'
                      : 'border-[#333333]'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white text-[10px] uppercase font-black px-4 py-0.5 rounded-full whitespace-nowrap shadow-sm">
                      {plan.badge}
                    </span>
                  )}

                  <div>
                    <span className="text-xs font-black text-[#ff6600] uppercase tracking-widest">
                      {plan.name}
                    </span>
                    <h3 className="text-base font-bold text-gray-200 mt-1">{plan.duration}</h3>

                    <div className="my-5">
                      <span className="text-4xl font-black text-white">{plan.price}</span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {plan.originalPrice}
                      </span>
                      <p className="text-xs text-[#ff6600] font-bold mt-1">
                        {plan.monthlyBreakdown}
                      </p>
                      <p className="text-[11px] text-gray-400">5% GST Excluded</p>
                    </div>

                    <ul className="space-y-3 text-xs sm:text-sm text-gray-300 border-t border-[#333333] pt-5">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <FaCheck className="text-[#ff6600] mt-1 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#333333]">
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full text-center text-xs sm:text-sm uppercase tracking-wider block transition-colors shadow-lg"
                    >
                      Enroll Now
                    </a>
                    <span className="block text-[10px] text-center text-gray-400 mt-2">
                      Secure · UPI · Cards · Wallets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAMILY FITNESS PLAN */}
        {activeTab === 'family' && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-white">Family Fitness Plan</h2>
              <p className="text-gray-400 text-sm mt-1">
                Train together, grow together. One plan for up to 3 family members — all in one
                subscription.
              </p>
            </div>

            <div className="bg-[#1a1a1a] rounded-3xl p-8 sm:p-10 border border-[#ff6600] shadow-2xl shadow-[#ff6600]/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-black text-[#ff6600] uppercase tracking-widest">
                    {familyPlan.name}
                  </span>
                  <span className="px-3 py-1 bg-[#ff6600]/20 text-[#ff6600] rounded-full text-xs font-bold">
                    Up to 3 Members
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-200">{familyPlan.duration}</h3>
                <p className="text-xs text-gray-400 mt-2">
                  Get fit together with our Family Fitness Plan. Enjoy unlimited live fitness classes
                  and our complete content library. Valid for up to 3 family members.
                </p>

                <div className="my-6 p-4 bg-black rounded-2xl border border-[#333333]">
                  <span className="text-4xl font-black text-white">{familyPlan.price}</span>
                  <span className="text-sm text-gray-500 line-through ml-2">
                    {familyPlan.originalPrice}
                  </span>
                  <p className="text-xs text-[#ff6600] font-bold mt-1">
                    {familyPlan.monthlyBreakdown}
                  </p>
                  <p className="text-[11px] text-gray-400">5% GST Excluded</p>
                </div>

                <div className="space-y-2 border-t border-[#333333] pt-5">
                  <h4 className="text-xs font-extrabold uppercase text-gray-400">What&apos;s Included:</h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                    {familyPlan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <FaCheck className="text-[#ff6600]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#333333]">
                <a
                  href={getWhatsAppEnrollUrl(familyPlan.name, familyPlan.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full text-center text-sm uppercase tracking-wider block transition-colors shadow-lg"
                >
                  Secure Family Spot &amp; Enroll Now
                </a>
                <span className="block text-[10px] text-center text-gray-400 mt-2">
                  Secure · UPI · Cards · Wallets
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="text-center text-xs text-gray-400 mt-8 space-y-1">
          <p>* All plans include access to community support.</p>
          <p>* Terms &amp; Conditions apply.</p>
        </div>
      </section>

      {/* FAQ on pricing page */}
      <FAQSection />
    </div>
  );
}
