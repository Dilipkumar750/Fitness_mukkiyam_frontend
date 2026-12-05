import { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import WorkoutFramework from './WorkoutFramework';
import BMI from './BMI';
import FAQSection from '../../Components/FAQSection';
import ImageWithFallback from '../../Components/ImageWithFallback';
import { FaWhatsapp, FaStar, FaCheck, FaArrowRight, FaPhoneAlt } from 'react-icons/fa';

const MORNING_BATCHES = ['5:00 AM', '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:30 AM'];
const EVENING_BATCHES = ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];

const STEPS = [
  {
    num: '01',
    title: 'Book ₹1 Trial',
    desc: 'Reserve your trial pass directly via WhatsApp. Select your preferred morning or evening batch in 30 seconds.',
    note: 'Zero card details required',
  },
  {
    num: '02',
    title: 'Goal Assessment',
    desc: 'Our certified fitness coach connects with you to understand your routine, prior injuries, and exact weight goals.',
    note: 'Personal batch recommendation',
  },
  {
    num: '03',
    title: 'Join Live Batches',
    desc: 'Turn your camera on, join the interactive 2-way video session, get live corrections, and feel the progress.',
    note: 'Live 2-way coach interaction',
  },
];

const PLANS = [
  {
    name: 'STARTER',
    duration: '1 Month',
    price: '₹1,699',
    original: '₹1,999',
    breakdown: '₹1,699 / month',
    features: ['30 Live Classes', 'Form Correction', 'No Pause Option'],
    featured: false,
  },
  {
    name: 'STANDARD',
    duration: '3+1 Months (+1 Month Free)',
    price: '₹2,900',
    original: '₹3,999',
    breakdown: 'Only ₹725 / month',
    features: ['120 Sessions + 1 Month Free', '10 Days Pause', 'Content Library Access'],
    featured: false,
  },
  {
    name: 'PRO',
    duration: '6+2 Months (+2 Months Free)',
    price: '₹4,600',
    original: '₹5,999',
    breakdown: 'Only ₹575 / month',
    features: ['Unlimited Live Classes', '20 Days Pause', 'Content Library + Recovery'],
    featured: true,
    note: 'Most Popular',
  },
  {
    name: 'ELITE',
    duration: '1 Year + 3 Months Free',
    price: '₹5,900',
    original: '₹8,999',
    breakdown: 'Only ₹394 / month',
    features: ['15 Months Unlimited Classes', '30 Days Pause', 'Priority Workout Guidance'],
    featured: false,
  },
];

const REVIEWS = [
  {
    name: 'Mandeep Kaur',
    city: 'Chandigarh',
    time: '6 days ago',
    text: 'I truly enjoy doing my sessions with Fitness Mukkiyam. The coaches are well versed with their art.',
  },
  {
    name: 'Shwetha Farsinavis',
    city: 'Bengaluru',
    time: '1 month ago',
    text: 'Losing weight and staying fit is almost everyone’s dream and mine too. How to lose weight with home made food and daily exercise is what Fitness Mukkiyam teaches us.',
  },
  {
    name: 'Haritha Mandavilli',
    city: 'Hyderabad',
    time: '1 month ago',
    text: 'Fitness Mukkiyam offers a wide range of workout options that cater to different fitness levels and interests. The variety keeps my routine fresh and engaging.',
  },
  {
    name: 'Tanya Maheshwari',
    city: 'Delhi',
    time: '4 days ago',
    text: "Pankaj Sir's classes and Puja Ma'am are very effective and keep every batch energetic.",
  },
  {
    name: 'Harsha Swami',
    city: 'Mumbai',
    time: '1 month ago',
    text: "I'm an old member of the Fitness Mukkiyam team. Loving the energy and vibe, and feeling the burn in a good way every single morning.",
  },
  {
    name: 'Ritika Sharma',
    city: 'Jaipur',
    time: '1 month ago',
    text: 'Fitness Mukkiyam offers a wonderful yoga experience. The classes are well-structured, calm, and suitable for all levels.',
  },
];

export default function Home() {
  const [schedulePeriod, setSchedulePeriod] = useState('morning');
  const activeBatches = schedulePeriod === 'morning' ? MORNING_BATCHES : EVENING_BATCHES;

  return (
    <div className="bg-[#070707] text-white">
      {/* 1. Poster Hero + 4-Cell Rule Bar */}
      <Hero />

      {/* 2. Chalk White Workout Framework Broadsheet */}
      <WorkoutFramework />

      {/* 3. Full-Bleed Alternating Program Showcase */}
      <section className="bg-[#070707] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold text-[#FF5500]">
              02 / Tailored Training Streams
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white leading-[0.95] text-balance">
              Personalized workouts across Yoga, HIIT, Strength &amp; Zumba.
            </h2>
          </div>
          <Link
            to="/programs"
            className="text-sm font-semibold text-white hover:text-[#FF5500] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore all 6 programs</span>
            <FaArrowRight className="text-xs text-[#FF5500]" />
          </Link>
        </div>

        {/* Split Panel 1: Weight Loss & HIIT (Obsidian) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/15 bg-[#111111]">
            <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px]">
              <ImageWithFallback
                src="/src/assets/images/program_hiit_strength_1796481094490.jpg"
                alt="Weight loss HIIT and bodyweight strength session"
                fallbackTitle="Weight Loss & HIIT"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs text-[#FF5500] font-semibold">
                  WEIGHT LOSS · BURN 500+ KCAL · 45 MINS
                </p>
                <h3 className="font-display text-4xl font-extrabold text-white leading-tight">
                  Exercises Focused on Fat Loss
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  High-energy metabolic circuits and real home-food dietary guidance to burn
                  stubborn fat and boost stamina without any equipment.
                </p>
              </div>
              <Link
                to="/programs"
                className="inline-flex items-center justify-between py-3 px-5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <span>View Weight Loss &amp; Strength</span>
                <FaArrowRight />
              </Link>
            </div>
          </div>

          {/* Split Panel 2 + 3: Yoga (Inverted Bone White) & Zumba (Signal Orange Accent) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-[#F5F4F0] text-[#070707] border border-white/15 grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-6 p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold text-[#FF5500]">
                    YOGA &amp; CALM · 60 MINS
                  </p>
                  <h3 className="font-display text-3xl font-extrabold text-[#070707] leading-tight">
                    Deep Flexibility &amp; Spine Relief
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Hatha &amp; Vinyasa flows designed to relieve desk stiffness, lower stress, and
                    support deep sleep.
                  </p>
                </div>
                <Link
                  to="/programs"
                  className="text-xs font-bold text-[#070707] hover:text-[#FF5500] inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore Yoga</span>
                  <FaArrowRight />
                </Link>
              </div>
              <div className="sm:col-span-6 min-h-[220px]">
                <ImageWithFallback
                  src="/src/assets/images/program_yoga_calm_1796481094565.jpg"
                  alt="Morning power yoga and spine mobility session"
                  fallbackTitle="Yoga & Calm"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#111111] text-white border border-white/15 grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-6 min-h-[220px]">
                <ImageWithFallback
                  src="/src/assets/images/program_zumba_cardio_1796481097347.jpg"
                  alt="High energy Zumba and dance cardio fitness class"
                  fallbackTitle="Zumba & Strength"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-6 p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold text-[#FF5500]">
                    ZUMBA &amp; STRENGTH · 50 MINS
                  </p>
                  <h3 className="font-display text-3xl font-extrabold text-white leading-tight">
                    Sculpt Muscle &amp; Dance Cardio
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    Alternate bodyweight toning drills with Bolly-Bhangra Zumba cardio to keep
                    every week engaging.
                  </p>
                </div>
                <Link
                  to="/programs"
                  className="text-xs font-bold text-white hover:text-[#FF5500] inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore Strength &amp; Zumba</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-Step Onboarding & Daily Batch Matrix */}
      <section className="py-20 bg-[#111111] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-2xl mb-10 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                SIMPLE ONBOARDING
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight text-balance">
                Start right from your living room in 3 quick steps.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#070707]">
              {STEPS.map((step) => (
                <div key={step.num} className="p-7 sm:p-8 flex flex-col justify-between space-y-8">
                  <div className="space-y-3">
                    <span className="font-display text-4xl font-extrabold text-[#FF5500] tabular-nums block">
                      {step.num}
                    </span>
                    <h3 className="font-display text-3xl font-bold text-white">{step.title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{step.desc}</p>
                  </div>
                  <p className="pt-4 border-t border-white/15 font-mono text-xs text-neutral-300">
                    {step.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Flexible Daily Batches */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                FLEXIBLE DAILY SCHEDULE
              </p>
              <h3 className="font-display text-4xl font-extrabold text-white leading-tight">
                11 live batches every day across morning &amp; evening.
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Pick any morning or evening slot without disrupting work or family commitments.
              </p>
              <div className="pt-1">
                <Link
                  to="/schedule"
                  className="inline-block px-6 py-3 bg-white text-[#070707] hover:bg-[#FF5500] hover:text-white font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
                >
                  View Full Live Schedule
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#070707] border border-white/15 p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-white">
                  DAILY BATCH TIMINGS (IST)
                </span>
                <div className="inline-flex border border-white/20 bg-[#111111]">
                  <button
                    type="button"
                    onClick={() => setSchedulePeriod('morning')}
                    className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      schedulePeriod === 'morning'
                        ? 'bg-[#FF5500] text-white'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Morning (6 Slots)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSchedulePeriod('evening')}
                    className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      schedulePeriod === 'evening'
                        ? 'bg-[#FF5500] text-white'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Evening (5 Slots)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 border border-white/15 divide-x divide-y divide-white/15">
                {activeBatches.map((time) => (
                  <a
                    key={time}
                    href={`https://wa.me/918637488702?text=${encodeURIComponent(
                      `Hi Fitness Mukkiyam! I want to book a ₹1 trial for the ${time} batch.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-4 bg-[#111111] hover:bg-[#FF5500] text-center font-mono text-sm font-semibold text-white tabular-nums transition-colors"
                  >
                    {time}
                  </a>
                ))}
              </div>

              <p className="text-xs text-neutral-400">
                {schedulePeriod === 'morning'
                  ? 'Morning sessions cover Power Yoga, HIIT Fat Blast, Functional Strength, and Bolly-Bhangra Zumba.'
                  : 'Evening sessions cover Core Pilates, Step Aerobics, Calisthenics, High-Intensity Shred, and Yin Yoga.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Precision BMI Prescription Lab */}
      <BMI />

      {/* 6. Inverted Architectural Membership Plans Matrix */}
      <section className="py-20 lg:py-24 bg-[#070707] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Festive Offer Strip */}
          <div className="bg-[#FF5500] text-[#070707] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold text-black/80">
                GREAT FESTIVE FIT SALE · VALID TILL 9TH NOV · BUY NOW, START LATER
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-none">
                Up to 50% OFF Festive Renewal &amp; 21-Day Challenge Bonus
              </h2>
              <p className="text-sm text-white/95 font-medium">
                Book now and start when ready. Renew by 31st Oct to get the 21-Day Fat to Fit
                Challenge free.
              </p>
            </div>
            <div className="shrink-0 space-y-2 text-left lg:text-right">
              <Link
                to="/pricing"
                className="px-6 py-3.5 bg-[#070707] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-block transition-colors whitespace-nowrap"
              >
                Compare All Plans
              </Link>
              <p className="font-mono text-xs text-black font-semibold tabular-nums">
                +91 86374 88702 · +91 95975 57006
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                04 / MEMBERSHIP PLANS
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">
                Simple plans built for long-term consistency.
              </h3>
            </div>
            <p className="font-mono text-xs text-neutral-400">5% GST excluded · All 7 days</p>
          </div>

          {/* Sharp 4-Column Matrix with Pure-White Inverted Featured Tier */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`p-7 flex flex-col justify-between space-y-8 ${
                  plan.featured ? 'bg-white text-[#070707]' : 'bg-[#0E0E0E] text-white'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-[#FF5500]">{plan.name}</span>
                    {plan.note && (
                      <span className={plan.featured ? 'text-[#070707] font-bold' : 'text-neutral-300'}>
                        {plan.note}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm font-semibold ${plan.featured ? 'text-neutral-700' : 'text-neutral-300'}`}>
                    {plan.duration}
                  </p>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-5xl font-extrabold tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-xs text-neutral-500 line-through tabular-nums">
                        {plan.original}
                      </span>
                    </div>
                    <p
                      className={`font-mono text-xs mt-1 tabular-nums ${
                        plan.featured ? 'text-[#FF5500] font-semibold' : 'text-neutral-400'
                      }`}
                    >
                      {plan.breakdown}
                    </p>
                  </div>

                  <ul
                    className={`space-y-2.5 pt-4 border-t text-xs ${
                      plan.featured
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

                <Link
                  to="/pricing"
                  className={`w-full py-3 px-4 text-center text-xs font-bold transition-colors whitespace-nowrap ${
                    plan.featured
                      ? 'bg-[#FF5500] hover:bg-[#070707] text-white'
                      : 'bg-white/10 hover:bg-[#FF5500] text-white'
                  }`}
                >
                  Enroll Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Verified Member Proof Broadsheet (Bone White) */}
      <section className="py-20 lg:py-24 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-neutral-600">
                <span className="font-semibold text-[#FF5500]">GOOGLE VERIFIED · 4.9 RATING</span>
                <span aria-hidden="true">/</span>
                <span className="inline-flex items-center gap-0.5 text-[#FF5500]">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-[11px]" />
                  ))}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707] leading-tight">
                Real stories from members across India.
              </h2>
            </div>

            <Link
              to="/reviews"
              className="text-sm font-bold text-[#070707] hover:text-[#FF5500] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read 500+ verified stories</span>
              <FaArrowRight className="text-xs text-[#FF5500]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-white">
            {REVIEWS.map((rev, idx) => (
              <article
                key={idx}
                className="p-7 flex flex-col justify-between space-y-6 border-b border-black/15"
              >
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#070707]">{rev.name}</span>
                  <span className="font-mono text-neutral-500">
                    {rev.city} · {rev.time}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Who Can Join Strip */}
          <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">WHO CAN JOIN?</p>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#070707]">
                &ldquo;No age limit. No judgement. Just progress.&rdquo;
              </h3>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-neutral-800">
              <span>Beginners</span>
              <span aria-hidden="true" className="text-[#FF5500]">/</span>
              <span>Working Professionals</span>
              <span aria-hidden="true" className="text-[#FF5500]">/</span>
              <span>College Students</span>
              <span aria-hidden="true" className="text-[#FF5500]">/</span>
              <span>Homemakers</span>
              <span aria-hidden="true" className="text-[#FF5500]">/</span>
              <span>Seniors</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Studio Handbook */}
      <FAQSection />

      {/* 9. Final Poster Callout */}
      <section className="py-20 bg-[#070707] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] text-balance">
            Your strongest routine is <span className="text-[#FF5500]">90 days away.</span>
          </h2>
          <p className="text-base text-neutral-300 max-w-xl mx-auto leading-relaxed">
            Stop waiting for Monday. Start with a 60-minute live interactive trial class from home
            with Fitness Mukkiyam.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book ₹1 Trial on WhatsApp</span>
            </a>
            <a
              href="tel:+918637488702"
              className="px-7 py-4 bg-transparent hover:bg-white/5 text-white border border-white/25 font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap tabular-nums"
            >
              <FaPhoneAlt className="text-[#FF5500] text-xs" />
              <span>Call +91 86374 88702</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
