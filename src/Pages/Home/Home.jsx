import { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import WorkoutFramework from './WorkoutFramework';
import BMI from './BMI';
import FAQSection from '../../Components/FAQSection';
import ImageWithFallback from '../../Components/ImageWithFallback';
import DonateWidget from '../../Components/DonateWidget';
import {
  TRAINING_PLANS,
  ONLINE_PROGRAMMING_PILLARS,
  WEEKLY_PROGRAMMING_SPLIT,
} from '../../data/programmingData';
import { BLOG_POSTS } from '../../data/blogData';
import {
  FaWhatsapp,
  FaStar,
  FaCheck,
  FaArrowRight,
  FaPhoneAlt,
  FaHeart,
  FaEnvelope,
  FaCheckCircle,
} from 'react-icons/fa';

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
    note: 'Personal training track assigned',
  },
  {
    num: '03',
    title: 'Join Live Batches',
    desc: 'Turn your camera on, join the interactive 2-way video session, get live corrections, and follow your weekly progression.',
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
    category: 'Strength',
    outcome: 'Consistent 6 days/week',
    time: '6 days ago',
    text: 'I truly enjoy doing my sessions with Fitness Mukkiyam. The coaches are well versed with their art.',
  },
  {
    name: 'Shwetha Farsinavis',
    city: 'Bengaluru',
    category: 'Fat Loss',
    outcome: 'Sustainable home-food fat loss',
    time: '1 month ago',
    text: 'Losing weight and staying fit is almost everyone’s dream and mine too. How to lose weight with home made food and daily exercise is what Fitness Mukkiyam teaches us.',
  },
  {
    name: 'Haritha Mandavilli',
    city: 'Hyderabad',
    category: 'Strength',
    outcome: 'Measurable strength gain',
    time: '1 month ago',
    text: 'Fitness Mukkiyam offers a wide range of workout options that cater to different fitness levels and interests. The variety keeps my routine fresh and engaging.',
  },
  {
    name: 'Tanya Maheshwari',
    city: 'Delhi',
    category: 'Fat Loss',
    outcome: 'High-energy morning habit',
    time: '4 days ago',
    text: "Pankaj Sir's classes and Puja Ma'am are very effective and keep every batch energetic.",
  },
  {
    name: 'Harsha Swami',
    city: 'Mumbai',
    category: 'Strength',
    outcome: 'Long-term repeat member',
    time: '1 month ago',
    text: "I'm an old member of the Fitness Mukkiyam team. Loving the energy and vibe, and feeling the burn in a good way every single morning.",
  },
  {
    name: 'Ritika Sharma',
    city: 'Jaipur',
    category: 'Yoga',
    outcome: 'Improved spine flexibility',
    time: '1 month ago',
    text: 'Fitness Mukkiyam offers a wonderful yoga experience. The classes are well-structured, calm, and suitable for all levels.',
  },
];

const REVIEW_FILTERS = ['All', 'Fat Loss', 'Yoga', 'Strength'];

const ABOUT_METRICS = [
  { value: '95%', label: 'Member Attendance Rate' },
  { value: '30,000+', label: 'Active Members Worldwide' },
  { value: '25+', label: 'Certified Live Coaches' },
  { value: '4.9 / 5', label: '500+ Verified Reviews' },
];

export default function Home() {
  const [schedulePeriod, setSchedulePeriod] = useState('morning');
  const [activePlanIndex, setActivePlanIndex] = useState(0);
  const [reviewFilter, setReviewFilter] = useState('All');

  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    goal: 'Weight Loss & HIIT',
    message: '',
  });

  const activeBatches = schedulePeriod === 'morning' ? MORNING_BATCHES : EVENING_BATCHES;
  const activeTrainingPlan = TRAINING_PLANS[activePlanIndex];
  const visibleReviews =
    reviewFilter === 'All' ? REVIEWS : REVIEWS.filter((r) => r.category === reviewFilter);
  const featuredBlogs = BLOG_POSTS.slice(0, 3);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const digits = contactForm.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setContactError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    setContactError('');
    setContactSubmitted(true);
  };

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

      {/* 4. Periodized Online Training Plans Showcase (Chalk White) */}
      <section className="py-20 lg:py-24 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                03 / PERIODIZED TRAINING PLANS
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707] leading-[0.95] text-balance">
                Multi-week training blueprints built for measurable home progress.
              </h2>
            </div>

            <Link
              to="/training-plans"
              className="px-6 py-3.5 bg-[#070707] hover:bg-[#FF5500] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Full Training Plans</span>
              <FaArrowRight className="text-xs" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-black/15 bg-[#F5F4F0]">
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-black/15 divide-y divide-black/15">
              {TRAINING_PLANS.map((plan, idx) => {
                const isSelected = idx === activePlanIndex;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setActivePlanIndex(idx)}
                    className={`w-full p-6 text-left transition-colors flex items-start justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#070707] text-white'
                        : 'bg-[#F5F4F0] text-[#070707] hover:bg-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-xs font-bold text-[#FF5500] block">
                        {plan.code} · {plan.duration} · {plan.frequency}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                        {plan.title}
                      </h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          isSelected ? 'text-neutral-300' : 'text-neutral-600'
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-white p-7 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/10">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#FF5500]">
                      {activeTrainingPlan.goal.toUpperCase()}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#070707]">
                      {activeTrainingPlan.title}
                    </h3>
                  </div>
                  <div className="font-mono text-xs text-neutral-600 tabular-nums text-left sm:text-right">
                    <span className="block font-bold text-[#070707]">
                      {activeTrainingPlan.sessionLength} · {activeTrainingPlan.calories}
                    </span>
                    <span>{activeTrainingPlan.equipment}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border border-black/15 divide-y sm:divide-y-0 divide-x divide-black/15 bg-[#F5F4F0]">
                  {activeTrainingPlan.phases.map((phase) => (
                    <div key={phase.week} className="p-4 space-y-1 border-b border-black/15">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-[#FF5500] tabular-nums">{phase.week}</span>
                        <span className="font-semibold text-[#070707] tabular-nums">
                          {phase.workRest.Intermediate}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-[#070707]">{phase.focus}</h4>
                      <p className="text-xs text-neutral-600 leading-relaxed">{phase.target}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {ONLINE_PROGRAMMING_PILLARS.slice(0, 2).map((item) => (
                    <div key={item.num} className="space-y-1">
                      <p className="font-mono text-xs font-bold text-[#070707]">
                        <span className="text-[#FF5500] mr-1.5">{item.num}</span>
                        {item.title}
                      </p>
                      <p className="text-xs text-neutral-600 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/15 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-neutral-600">
                  Batches: {activeTrainingPlan.recommendedBatches.join(' · ')}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/training-plans"
                    className="px-5 py-3 border border-black/20 hover:border-[#070707] text-[#070707] font-bold text-xs transition-colors whitespace-nowrap"
                  >
                    Inspect Weekly Split
                  </Link>
                  <a
                    href={`https://wa.me/918637488702?text=${encodeURIComponent(
                      `Hi Fitness Mukkiyam! I want to join the ${activeTrainingPlan.title} track and start with a ₹1 trial.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-[#FF5500] hover:bg-[#070707] text-white font-bold text-xs inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <FaWhatsapp />
                    <span>Start This Plan (₹1 Trial)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#070707]">
                Weekly Online Programming Split (Mon–Sun)
              </h3>
              <Link
                to="/training-plans"
                className="font-mono text-xs font-bold text-[#FF5500] hover:text-[#070707] transition-colors"
              >
                VIEW FULL PERIODIZATION TABLE →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border border-black/15 divide-x divide-y lg:divide-y-0 divide-black/15 bg-[#F5F4F0]">
              {WEEKLY_PROGRAMMING_SPLIT.map((day) => (
                <div key={day.day} className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-bold text-[#FF5500]">{day.day.slice(0, 3).toUpperCase()}</span>
                    <span className="text-neutral-500 tabular-nums">{day.rpe}</span>
                  </div>
                  <p className="text-xs font-bold text-[#070707] leading-snug">{day.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. About Fitness Mukkiyam Section */}
      <section id="about" className="py-20 lg:py-24 bg-[#111111] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                04 / ABOUT FITNESS MUKKIYAM
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-[0.95] text-balance">
                A 100% virtual studio built around real human accountability.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Pre-recorded workout playlists fail because nobody checks your knee alignment or
                texts you when you skip Thursday morning. Fitness Mukkiyam brings live, two-way
                studio discipline directly to your living room across India, UAE, UK, and USA.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/about"
                  className="px-6 py-3 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
                >
                  Read Our Full Story
                </Link>
                <Link
                  to="/trainers"
                  className="px-6 py-3 border border-white/25 hover:border-[#FF5500] text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
                >
                  Meet Certified Coaches
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 border border-white/15 divide-x divide-y divide-white/15 bg-[#070707]">
              {ABOUT_METRICS.map((stat) => (
                <div key={stat.label} className="p-6 sm:p-8 space-y-1">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#FF5500] tabular-nums block leading-none">
                    {stat.value}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-300 pt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Step Onboarding */}
          <div>
            <div className="max-w-2xl mb-8 space-y-2">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">SIMPLE ONBOARDING</p>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight text-balance">
                Start right from home in 3 quick steps.
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#070707]">
              {STEPS.map((step) => (
                <div key={step.num} className="p-7 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="font-display text-4xl font-extrabold text-[#FF5500] tabular-nums block">
                      {step.num}
                    </span>
                    <h4 className="font-display text-3xl font-bold text-white">{step.title}</h4>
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

      {/* 6. Precision BMI Prescription Lab */}
      <BMI />

      {/* 7. Inverted Architectural Membership Plans Matrix */}
      <section className="py-20 lg:py-24 bg-[#070707] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-[#FF5500] text-[#070707] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold text-black/80">
                SEASONAL FIT OFFER · BUY NOW, START LATER
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-none">
                Up to 50% OFF Annual Renewal &amp; 21-Day Challenge Bonus
              </h2>
              <p className="text-sm text-white/95 font-medium">
                Lock in your discounted rate today and activate whenever you are ready to begin.
                Includes the 21-Day Fat to Fit Challenge free.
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
                05 / MEMBERSHIP PLANS
              </p>
              <h3 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1">
                Simple plans built for long-term consistency.
              </h3>
            </div>
            <p className="font-mono text-xs text-neutral-400">5% GST excluded · All 7 days</p>
          </div>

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

      {/* 8. Verified Member Proof & Review Filter Broadsheet (Bone White) */}
      <section className="py-20 lg:py-24 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono text-xs text-neutral-600">
                <span className="font-semibold text-[#FF5500]">
                  06 / MEMBER REVIEWS · GOOGLE VERIFIED 4.9 RATING
                </span>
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

            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex border border-black/15 bg-white">
                {REVIEW_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setReviewFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      reviewFilter === cat
                        ? 'bg-[#070707] text-white'
                        : 'text-neutral-600 hover:text-[#070707]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <Link
                to="/reviews"
                className="text-sm font-bold text-[#070707] hover:text-[#FF5500] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>All 500+ reviews</span>
                <FaArrowRight className="text-xs text-[#FF5500]" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-white">
            {visibleReviews.map((rev, idx) => (
              <article
                key={idx}
                className="p-7 flex flex-col justify-between space-y-6 border-b border-black/15"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="inline-flex items-center gap-0.5 text-[#FF5500]">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </span>
                    <span className="font-semibold text-neutral-500">{rev.outcome}</span>
                  </div>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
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
          <div className="pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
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

      {/* 9. Latest Fitness Journal & Blogs Section (Chalk White) */}
      <section className="py-20 lg:py-24 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                07 / FITNESS JOURNAL &amp; PROGRAMMING GUIDES
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707] leading-tight">
                Coach articles on home training &amp; Indian nutrition.
              </h2>
            </div>

            <Link
              to="/blogs"
              className="px-6 py-3.5 bg-[#070707] hover:bg-[#FF5500] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Read All 6 Articles</span>
              <FaArrowRight className="text-xs" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-[#F5F4F0]">
            {featuredBlogs.map((post) => (
              <article key={post.slug} className="flex flex-col justify-between bg-white">
                <div>
                  <div className="aspect-[16/10] bg-[#111111] border-b border-black/15 overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      fallbackTitle={post.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
                      <span className="font-semibold text-[#FF5500]">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#070707] leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-4 border-t border-black/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-neutral-500">{post.author}</span>
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#070707] hover:text-[#FF5500] transition-colors whitespace-nowrap"
                  >
                    <span>Read Guide</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Community Access Fund & Donate Section (Obsidian) */}
      <section id="donate" className="py-20 lg:py-24 bg-[#070707] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                08 / COMMUNITY IMPACT FUND
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-[0.95] text-balance">
                Sponsor a workout for someone who needs it.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Our Community Access Fund provides free daily live Yoga, mobility, and strength
                coaching seats for senior citizens, college students, and postnatal mothers who
                cannot afford studio memberships.
              </p>

              <div className="border border-white/15 divide-y divide-white/15 bg-[#0E0E0E] text-xs">
                <div className="p-4 flex items-center justify-between">
                  <span className="text-neutral-300">Classes Funded to Date</span>
                  <span className="font-mono font-bold text-[#FF5500] tabular-nums">1,240+</span>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="text-neutral-300">Monthly Senior Yoga Grant</span>
                  <span className="font-mono font-bold text-white tabular-nums">₹599</span>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="text-neutral-300">Direct Allocation</span>
                  <span className="font-mono font-bold text-white tabular-nums">100% Tuition</span>
                </div>
              </div>

              <Link
                to="/donate"
                className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-[#FF5500] transition-colors"
              >
                <FaHeart className="text-[#FF5500]" />
                <span>Read full community scholarship details</span>
                <FaArrowRight className="text-[11px]" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <DonateWidget compact />
            </div>
          </div>
        </div>
      </section>

      {/* 11. Direct Contact & Callback Desk Section on Home */}
      <section id="contact" className="py-20 lg:py-24 bg-[#111111] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/15 bg-[#070707]">
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-8 border-b lg:border-b-0 lg:border-r border-white/15">
              <div className="space-y-4">
                <p className="font-mono text-xs font-semibold text-[#FF5500]">
                  09 / DIRECT CONTACT &amp; TRIAL DESK
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-[0.95]">
                  Talk directly with our studio coaches.
                </h2>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Have questions about batch timings, injuries, diet plans, or corporate/family
                  enrollments? Message us or request an instant callback.
                </p>
              </div>

              <div className="space-y-4 text-xs font-mono border-t border-white/15 pt-6">
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-[#FF5500] shrink-0" />
                  <span className="tabular-nums text-neutral-200">
                    +91 86374 88702 · +91 95975 57006
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-[#FF5500] shrink-0" />
                  <a
                    href="mailto:nknandhu.fitness@gmail.com"
                    className="text-neutral-200 hover:text-[#FF5500] transition-colors break-all"
                  >
                    nknandhu.fitness@gmail.com
                  </a>
                </div>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="text-white hover:text-[#FF5500] font-sans font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Open full Contact page</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10">
              {contactSubmitted ? (
                <div className="py-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <FaCheckCircle className="text-[#FF5500] text-2xl shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-3xl font-bold text-white">
                        Callback Scheduled
                      </h3>
                      <p className="text-sm text-neutral-300 mt-1">
                        Thank you, {contactForm.name}. A Fitness Mukkiyam coach will call{' '}
                        <span className="font-mono">{contactForm.phone}</span> shortly.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactForm({
                        name: '',
                        phone: '',
                        email: '',
                        goal: 'Weight Loss & HIIT',
                        message: '',
                      });
                    }}
                    className="px-4 py-2 bg-white/10 hover:bg-[#FF5500] text-white text-xs font-bold transition-colors"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {contactError && (
                    <p className="text-xs font-semibold text-[#FF5500] bg-[#FF5500]/10 border border-[#FF5500]/30 px-3.5 py-2.5">
                      {contactError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-contact-name"
                        className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                      >
                        FULL NAME
                      </label>
                      <input
                        id="home-contact-name"
                        type="text"
                        required
                        placeholder="e.g. Priya Sundar"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-contact-phone"
                        className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                      >
                        PHONE / WHATSAPP
                      </label>
                      <input
                        id="home-contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-contact-email"
                        className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                      >
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-contact-goal"
                        className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                      >
                        PRIMARY GOAL
                      </label>
                      <select
                        id="home-contact-goal"
                        value={contactForm.goal}
                        onChange={(e) => setContactForm({ ...contactForm, goal: e.target.value })}
                        className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                      >
                        <option value="Weight Loss & HIIT">Weight Loss &amp; HIIT</option>
                        <option value="Power Yoga & Mobility">Power Yoga &amp; Mobility</option>
                        <option value="Strength & Calisthenics">Strength &amp; Calisthenics</option>
                        <option value="90-Day Transformation">90-Day Transformation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-msg"
                      className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      PREFERRED BATCH OR QUESTION (OPTIONAL)
                    </label>
                    <input
                      id="home-contact-msg"
                      type="text"
                      placeholder="e.g. Looking for 7:00 AM beginner batch..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors"
                  >
                    Request Coach Callback
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ Studio Handbook */}
      <FAQSection />

      {/* 13. Final Poster Callout */}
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
            <Link
              to="/donate"
              className="px-7 py-4 bg-white text-[#070707] hover:bg-[#FF5500] hover:text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaHeart className="text-xs text-[#FF5500]" />
              <span>Donate a Class</span>
            </Link>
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
