import { Link } from 'react-router-dom';
import Hero from './Hero';
import LiveBatchTicker from '../../Components/LiveBatchTicker';
import WorkoutFramework from './WorkoutFramework';
import BMI from './BMI';
import FAQSection from '../../Components/FAQSection';
import {
  FaWhatsapp,
  FaFire,
  FaDumbbell,
  FaPrayingHands,
  FaStar,
  FaQuoteLeft,
  FaCheck,
  FaClock,
  FaUsers,
  FaPhoneAlt,
} from 'react-icons/fa';

export default function Home() {
  const morningBatches = ['5:00 AM', '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:30 AM'];
  const eveningBatches = ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];

  const programs = [
    {
      title: 'WEIGHT LOSS',
      sub: 'Burn 500+ Calories',
      headline: 'Exercises Focused on Fat Loss',
      desc: 'High-energy metabolic circuits and dietary guidance to burn stubborn fat and accelerate metabolism.',
      link: '/programs',
      icon: <FaFire className="text-red-500 text-3xl" />,
      tag: 'Most Popular',
    },
    {
      title: 'STRENGTH & TONE',
      sub: 'Zero Equipment Needed',
      headline: 'Sculpt Lean Body Muscle',
      desc: 'Functional resistance and core exercises to tone muscles, strengthen joints, and boost posture.',
      link: '/programs',
      icon: <FaDumbbell className="text-[#ff6600] text-3xl" />,
      tag: 'Body Recomp',
    },
    {
      title: 'YOGA & CALM',
      sub: 'Spine & Mobility Focus',
      headline: 'Deep Flexibility & Balance',
      desc: 'Hatha & Vinyasa flows designed to relieve desk stiffness, lower stress, and enhance peaceful sleep.',
      link: '/programs',
      icon: <FaPrayingHands className="text-emerald-500 text-3xl" />,
      tag: 'Stress Relief',
    },
  ];

  const steps = [
    {
      number: 'STEP 01',
      title: 'Book ₹1 Trial',
      desc: 'Reserve your trial pass directly via WhatsApp. Select your preferred morning or evening batch in 30 seconds.',
      badge: 'Zero card details required',
    },
    {
      number: 'STEP 02',
      title: 'Goal Assessment',
      desc: 'Our certified fitness coach connects with you to understand your lifestyle, prior injuries, and exact weight goals.',
      badge: 'Personal batch recommendation',
    },
    {
      number: 'STEP 03',
      title: 'Join Live Batches',
      desc: 'Turn your camera on, join the interactive 2-way video session, get live corrections, and feel the transformation.',
      badge: 'Live 2-way coach interaction',
    },
  ];

  const reviews = [
    {
      initial: 'M',
      name: 'Mandeep Kaur',
      city: 'Chandigarh',
      time: '6 days ago',
      text: 'I truly enjoy doing my sessions with Fitness Mukkiyam. The coaches are well versed with their art.',
    },
    {
      initial: 'S',
      name: 'Shwetha Farsinavis',
      city: 'Bengaluru',
      time: '1 month ago',
      text: 'Losing weight and staying fit is almost everyone\'s dream and mine too. How to lose weight with home made food and daily exercise is what Fitness Mukkiyam teaches us... Thank you Fitness Mukkiyam Team.',
    },
    {
      initial: 'H',
      name: 'Haritha Mandavilli',
      city: 'Hyderabad',
      time: '1 month ago',
      text: 'Fitness Mukkiyam offers a wide range of workout options that cater to different fitness levels and interests. The variety keeps my routine fresh and engaging, and I\'ve noticed significant improvements in my strength.',
    },
    {
      initial: 'T',
      name: 'Tanya Maheshwari',
      city: 'Delhi',
      time: '4 days ago',
      text: 'Pankaj Sir\'s Classes and Puja Ma\'am very effective.',
    },
    {
      initial: 'H',
      name: 'Harsha Swami',
      city: 'Mumbai',
      time: '1 month ago',
      text: 'Dear Sir I m an old member of Fitness Mukkiyam team. Just wanted to say a huge thank you for the amazing fitness class! I\'m loving the energy and vibe, and I\'m really feeling the burn (in a good way!).',
    },
    {
      initial: 'R',
      name: 'Ritika Sharma',
      city: 'Jaipur',
      time: '1 month ago',
      text: 'Fitness Mukkiyam offers a wonderful yoga experience. The classes are well-structured, calm, and suitable for all levels. The instructors are knowledgeable and helpful, making every session enjoyable.',
    },
  ];

  return (
    <div className="bg-[#000000] text-white min-h-screen">
      {/* 1. Hero Section with GSAP Animations */}
      <Hero />

      {/* 2. GSAP Infinite Live Batch Ticker */}
      <LiveBatchTicker />

      {/* 3. Proven Workout Framework (matching user screenshot) */}
      <WorkoutFramework />

      {/* 4. Interactive BMI Calculator */}
      <BMI />

      {/* 5. Tailored Streams / Programs */}
      <section className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-orange-600">
              TAILORED STREAMS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
              Personalized Workouts &amp; Targeted Programs
            </h2>
            <p className="text-gray-600 mt-3 text-base">
              Whether your goal is rapid fat loss, building lean muscle, or fixing stiff posture, our
              coaches at <strong>Fitness Mukkiyam</strong> personalize the intensity to your current stamina.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 hover:shadow-2xl hover:border-orange-200 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center">
                      {p.icon}
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-[#333333] text-xs font-bold rounded-full">
                      {p.tag}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-[#ff6600] uppercase tracking-wider block">
                    {p.title} • {p.sub}
                  </span>
                  <h3 className="text-2xl font-black text-black mt-1 mb-3">{p.headline}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{p.desc}</p>
                </div>

                <Link
                  to={p.link}
                  className="w-full py-3 bg-[#000000] hover:bg-gradient-to-r hover:from-[#ff6600] hover:to-[#ff3b00] text-white font-bold rounded-full text-center transition-all text-sm uppercase tracking-wider shadow-md"
                >
                  View Program Details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Fast & Effortless - Getting Started */}
      <section className="py-20 bg-gradient-to-b from-[#000000] via-[#0d0d0d] to-[#141414] text-white border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
              FAST &amp; EFFORTLESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
              Getting Started is Simple &amp; Fast!
            </h2>
            <p className="text-gray-400 mt-3 text-base">
              No complicated setup or expensive equipment required. Start right from your living room
              in 3 quick steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((st, i) => (
              <div
                key={i}
                className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] p-8 rounded-3xl border border-[#333333] flex flex-col justify-between hover:border-[#ff6600]/60 transition-all duration-300"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center font-black text-sm mb-6 shadow-inner">
                    0{i + 1}
                  </div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {st.number}
                  </span>
                  <h3 className="text-2xl font-black text-white mt-1 mb-3">{st.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{st.desc}</p>
                </div>
                <div className="pt-4 border-t border-[#333333] text-xs font-semibold text-[#ff6600] flex items-center gap-2">
                  <FaCheck className="text-emerald-400" />
                  <span>{st.badge}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff6600] via-[#ff3b00] to-[#e65c00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full shadow-lg shadow-[#ff6600]/30 text-sm sm:text-base uppercase tracking-wider transition-all transform hover:scale-105"
            >
              <FaWhatsapp className="text-xl" />
              <span>Book ₹1 Trial Class Directly</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. Batch Schedule Strip */}
      <section className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
              ANYTIME, ANYWHERE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
              Smarter Training, Flexible Schedule for Everyone
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Choose morning or evening batches. Never compromise work or family time for your health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Morning Batches */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#ff6600] flex items-center justify-center text-lg">
                  <FaClock />
                </div>
                <div>
                  <h3 className="text-xl font-black text-black">Morning Batches</h3>
                  <p className="text-xs text-gray-500">Wake up energized before work</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 my-6">
                {morningBatches.map((time, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white border border-gray-200 rounded-xl text-center font-bold text-sm text-black hover:border-[#ff6600] hover:text-[#ff6600] transition-colors"
                  >
                    {time}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500">
                Live sessions include Power Yoga, HIIT, and Morning Strength.
              </p>
            </div>

            {/* Evening Batches */}
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#ff6600] flex items-center justify-center text-lg">
                  <FaClock />
                </div>
                <div>
                  <h3 className="text-xl font-black text-black">Evening Batches</h3>
                  <p className="text-xs text-gray-500">De-stress and sweat after work</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 my-6">
                {eveningBatches.map((time, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white border border-gray-200 rounded-xl text-center font-bold text-sm text-black hover:border-[#ff6600] hover:text-[#ff6600] transition-colors"
                  >
                    {time}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500">
                Live sessions include Zumba, Fat Burn HIIT, and Evening Mobility.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full shadow-lg text-sm uppercase tracking-wider transition-all"
            >
              Book ₹1 Trial Class Now
            </a>
            <Link
              to="/schedule"
              className="px-8 py-3.5 bg-black hover:bg-[#333333] text-white font-bold rounded-full transition-colors text-sm uppercase tracking-wider"
            >
              View Full Live Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Great Festive Fit Sale Announcement & Top Plans Preview */}
      <section className="py-20 bg-[#000000] text-white border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#ff6600] via-[#ff3b00] to-amber-500 text-black p-6 sm:p-10 rounded-3xl shadow-2xl mb-14 text-center">
            <span className="bg-black text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-3">
              GREAT FESTIVE FIT SALE • VALID TILL 9TH NOV
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white">
              BUY NOW, START LATER!
            </h2>
            <p className="text-white/95 text-sm sm:text-base font-bold max-w-2xl mx-auto mt-2">
              Book now &amp; start when you&apos;re ready • Exclusive Festive renewal offers with up
              to 50% OFF!
            </p>
            <div className="mt-4 inline-block bg-white text-black font-black px-5 py-2 rounded-xl text-xs sm:text-sm shadow-md">
              🎉 BONUS: Renew by 31st Oct &amp; Get 21-Day FAT TO FIT CHALLENGE FREE!
            </div>
            <div className="pt-3 text-xs font-black text-black">
              Call: +91 86374 88702 | +91 95975 57006
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-black text-white">Membership Plans</h3>
            <p className="text-gray-400 text-sm mt-2">
              Your transformation begins with a single step. Choose the right plan for your journey with Fitness Mukkiyam.
            </p>
          </div>

          {/* 4 Core Workout Plans */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* STARTER */}
            <div className="bg-[#1a1a1a] border border-[#333333] rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">
                  STARTER
                </span>
                <p className="text-sm text-gray-300 font-bold mt-1">1 Month</p>
                <div className="my-4">
                  <span className="text-3xl font-black text-white">₹1,699</span>
                  <span className="text-xs text-gray-500 line-through ml-2">₹1,999</span>
                  <p className="text-[11px] text-gray-400 mt-1">5% GST Excluded</p>
                </div>
                <ul className="space-y-2 text-xs text-gray-300 border-t border-[#333333] pt-4">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> 30 Live Classes
                  </li>
                  <li className="flex items-center gap-2 text-gray-500">
                    ✕ No Pause
                  </li>
                  <li className="flex items-center gap-2 text-gray-500">
                    ✕ No Content Library
                  </li>
                </ul>
              </div>
              <Link
                to="/pricing"
                className="w-full mt-6 py-3 bg-[#333333] hover:bg-[#ff6600] text-white font-bold rounded-full text-center text-xs uppercase tracking-wider transition-colors"
              >
                Enroll Now
              </Link>
            </div>

            {/* STANDARD */}
            <div className="bg-[#1a1a1a] border border-[#ff6600]/50 rounded-3xl p-6 flex flex-col justify-between relative shadow-lg shadow-[#ff6600]/10">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white text-[10px] uppercase font-black px-3 py-0.5 rounded-full">
                Festive Offer
              </span>
              <div>
                <span className="text-xs uppercase font-extrabold text-[#ff6600] tracking-wider">
                  STANDARD
                </span>
                <p className="text-sm text-gray-300 font-bold mt-1">3+1 Months (+1 Month FREE)</p>
                <div className="my-4">
                  <span className="text-3xl font-black text-white">₹2,900</span>
                  <span className="text-xs text-gray-500 line-through ml-2">₹3,999</span>
                  <p className="text-[11px] text-[#ff6600] font-bold mt-0.5">Only ₹725/month</p>
                  <p className="text-[11px] text-gray-400">5% GST Excluded</p>
                </div>
                <ul className="space-y-2 text-xs text-gray-300 border-t border-[#333333] pt-4">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> 120 Sessions
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> 10 Days Pause
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Content Library
                  </li>
                  <li className="flex items-center gap-2 text-emerald-400 font-bold">
                    <FaCheck /> 1 Month FREE
                  </li>
                </ul>
              </div>
              <Link
                to="/pricing"
                className="w-full mt-6 py-3 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-bold rounded-full text-center text-xs uppercase tracking-wider transition-all"
              >
                Enroll Now
              </Link>
            </div>

            {/* PRO */}
            <div className="bg-[#1a1a1a] border border-[#ff6600] rounded-3xl p-6 flex flex-col justify-between relative shadow-xl shadow-[#ff6600]/20">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white text-[10px] uppercase font-black px-3 py-0.5 rounded-full">
                Most Popular
              </span>
              <div>
                <span className="text-xs uppercase font-extrabold text-[#ff6600] tracking-wider">
                  PRO
                </span>
                <p className="text-sm text-gray-300 font-bold mt-1">6+2 Months (+2 Months FREE)</p>
                <div className="my-4">
                  <span className="text-3xl font-black text-white">₹4,600</span>
                  <span className="text-xs text-gray-500 line-through ml-2">₹5,999</span>
                  <p className="text-[11px] text-[#ff6600] font-bold mt-0.5">Only ₹575/month</p>
                  <p className="text-[11px] text-gray-400">5% GST Excluded</p>
                </div>
                <ul className="space-y-2 text-xs text-gray-300 border-t border-[#333333] pt-4">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Unlimited Classes
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> 20 Days Pause
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Content Library
                  </li>
                  <li className="flex items-center gap-2 text-emerald-400 font-bold">
                    <FaCheck /> 2 Months FREE
                  </li>
                </ul>
              </div>
              <Link
                to="/pricing"
                className="w-full mt-6 py-3 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-bold rounded-full text-center text-xs uppercase tracking-wider transition-all"
              >
                Enroll Now
              </Link>
            </div>

            {/* ELITE */}
            <div className="bg-[#1a1a1a] border border-[#333333] rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">
                  ELITE
                </span>
                <p className="text-sm text-gray-300 font-bold mt-1">1 Year + 3 Months FREE</p>
                <div className="my-4">
                  <span className="text-3xl font-black text-white">₹5,900</span>
                  <span className="text-xs text-gray-500 line-through ml-2">₹8,999</span>
                  <p className="text-[11px] text-[#ff6600] font-bold mt-0.5">Only ₹394/month</p>
                  <p className="text-[11px] text-gray-400">5% GST Excluded</p>
                </div>
                <ul className="space-y-2 text-xs text-gray-300 border-t border-[#333333] pt-4">
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Unlimited Classes
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> 30 Days Pause
                  </li>
                  <li className="flex items-center gap-2">
                    <FaCheck className="text-[#ff6600]" /> Workout Guidance
                  </li>
                  <li className="flex items-center gap-2 text-emerald-400 font-bold">
                    <FaCheck /> 3 Months FREE
                  </li>
                </ul>
              </div>
              <Link
                to="/pricing"
                className="w-full mt-6 py-3 bg-[#333333] hover:bg-[#ff6600] text-white font-bold rounded-full text-center text-xs uppercase tracking-wider transition-colors"
              >
                Enroll Now
              </Link>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/pricing"
              className="inline-block px-8 py-3.5 bg-white text-black font-extrabold rounded-full hover:bg-gray-200 transition-colors text-sm uppercase tracking-wider shadow-lg"
            >
              Compare All Transformation &amp; Family Plans →
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Google Verified Reviews & Member Transformations */}
      <section className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                EXCELLENT • Google Verified
              </span>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </div>
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
              Real Results • Member Transformations
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
              What Our Clients Say
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Real stories from real people across India and abroad with Fitness Mukkiyam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((rev, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between"
              >
                <div>
                  <FaQuoteLeft className="text-2xl text-[#ff6600]/30 mb-4" />
                  <p className="text-gray-700 text-sm leading-relaxed italic mb-6">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ff6600] to-amber-500 text-white font-black flex items-center justify-center shadow-md">
                    {rev.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-black text-sm">{rev.name}</h4>
                    <p className="text-[11px] text-gray-500">
                      {rev.city} • {rev.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/reviews"
              className="px-8 py-3.5 bg-black hover:bg-[#ff6600] text-white font-bold rounded-full transition-colors text-sm uppercase tracking-wider"
            >
              Read More 500+ Verified Stories →
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Who Can Join Section */}
      <section className="py-20 bg-gradient-to-b from-[#000000] to-[#111111] text-white border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
            Inclusive Fitness
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-2 mb-4">
            Who Can Join?
          </h2>
          <p className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-amber-300 max-w-2xl mx-auto mb-12">
            &ldquo;No age limit. No judgement. Just progress.&rdquo;
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {['Beginners', 'Working Professionals', 'College Students', 'Homemakers', 'Anyone Serious About Fitness'].map(
              (group, idx) => (
                <div
                  key={idx}
                  className="p-6 bg-[#1a1a1a] border border-[#333333] rounded-2xl hover:border-[#ff6600] transition-colors"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center text-xl mb-3">
                    <FaUsers />
                  </div>
                  <h4 className="font-bold text-white text-sm sm:text-base">{group}</h4>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <FAQSection />

      {/* 12. Final CTA Banner */}
      <section className="py-20 bg-gradient-to-b from-[#141414] via-[#000000] to-[#000000] text-white text-center px-4">
        <div className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-black">
            Your best body is{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-amber-300">
              90 days away.
            </span>
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto text-base">
            Stop planning. Start transforming with <strong>Fitness Mukkiyam</strong>. Join 2,000+ members who chose to act.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full shadow-lg shadow-[#ff6600]/30 transition-transform hover:scale-105 uppercase tracking-wider text-sm flex items-center gap-2"
            >
              <FaWhatsapp className="text-xl" />
              <span>Book ₹1 Trial On WhatsApp</span>
            </a>
            <a
              href="tel:+918637488702"
              className="px-8 py-4 bg-[#1a1a1a] hover:bg-[#333333] text-white font-extrabold rounded-full border border-gray-700 transition-colors uppercase tracking-wider text-sm flex items-center gap-2"
            >
              <FaPhoneAlt className="text-[#ff6600]" />
              <span>Call Us: +91 86374 88702</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
