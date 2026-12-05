import { Link } from 'react-router-dom';
import { FaHeart, FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import DonateWidget from '../../Components/DonateWidget';

const IMPACT_STATS = [
  { value: '100%', label: 'Directly funds member scholarships' },
  { value: '1,240+', label: 'Live classes sponsored so far' },
  { value: '4 Tracks', label: 'Seniors · Students · Postnatal · Rural' },
  { value: '7 Days', label: 'Full morning & evening batch access' },
];

const SCHOLARSHIP_TRACKS = [
  {
    code: '01 / SENIORS 60+',
    title: 'Senior Citizen Spine & Joint Yoga',
    desc: 'Funds safe, low-impact morning chair and mat mobility classes for elderly parents living independently or recovering joint range.',
  },
  {
    code: '02 / STUDENTS',
    title: 'College Student Fitness Scholarships',
    desc: 'Covers live strength, endurance, and stress-relief sessions for students preparing for competitive exams or unable to afford gym fees.',
  },
  {
    code: '03 / MOTHERS',
    title: 'Postnatal Core & Pelvic Rebuild',
    desc: 'Supports new mothers with coach-supervised diastasis-safe Pilates and home-food nutritional guidance without leaving their infant.',
  },
  {
    code: '04 / FAMILIES',
    title: 'Subsidized Household Passes',
    desc: 'Provides multi-member family studio access to low-income households working toward diabetes, hypertension, or obesity reversal.',
  },
];

export default function Donate() {
  return (
    <div className="bg-[#070707] text-white min-h-screen">
      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
                <span className="font-semibold text-[#FF5500]">COMMUNITY ACCESS FUND</span>
                <span aria-hidden="true">/</span>
                <span>FITNESS FOR EVERY HOUSEHOLD</span>
              </div>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] text-balance">
                Donate to <span className="text-[#FF5500]">sponsor live coaching</span> for someone
                in need.
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                Guided preventive fitness should never be a luxury. Your contribution funds verified
                live-class memberships, real-time coach supervision, and home nutrition plans for
                seniors, students, and mothers across India.
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#FF5500] text-[#070707] p-6 space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-black/80">
                <FaHeart />
                <span>TRANSPARENT MATCHING</span>
              </div>
              <p className="font-display text-3xl font-extrabold text-white leading-tight">
                ₹599 funds an entire month of live Senior Yoga.
              </p>
              <p className="text-xs text-white/95 font-medium">
                Every sponsorship receives a direct WhatsApp confirmation and recipient allocation
                summary.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y lg:divide-y-0 divide-x divide-white/15 bg-[#0E0E0E]">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="p-6 space-y-1">
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#FF5500] tabular-nums block">
                  {stat.value}
                </span>
                <p className="text-xs sm:text-sm text-neutral-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Donate Widget */}
      <section className="py-16 lg:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/15">
        <DonateWidget />
      </section>

      {/* Where Contributions Go (Bone White) */}
      <section className="py-16 lg:py-20 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                WHERE YOUR CONTRIBUTION GOES
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707]">
                Four scholarship programs supported every month.
              </h2>
            </div>
            <Link
              to="/training-plans"
              className="text-sm font-bold text-[#070707] hover:text-[#FF5500] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inspect sponsored training plans</span>
              <FaArrowRight className="text-xs text-[#FF5500]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-white">
            {SCHOLARSHIP_TRACKS.map((track) => (
              <div key={track.code} className="p-7 space-y-3">
                <span className="font-mono text-xs font-bold text-[#FF5500] block">
                  {track.code}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#070707]">{track.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{track.desc}</p>
              </div>
            ))}
          </div>

          {/* Need Scholarship CTA */}
          <div className="bg-white border border-black/15 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                APPLY FOR COMMUNITY SUPPORT
              </p>
              <h3 className="font-display text-3xl font-extrabold text-[#070707]">
                Know a senior citizen or student who needs free coaching?
              </h3>
              <p className="text-sm text-neutral-600">
                Message our community desk on WhatsApp to nominate a household for an upcoming
                sponsored batch seat.
              </p>
            </div>
            <a
              href="https://wa.me/918637488702?text=Hi%20Fitness%20Mukkiyam!%20I%20want%20to%20nominate%20someone%20for%20a%20Community%20Fitness%20Scholarship%20seat."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#070707] hover:bg-[#FF5500] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <FaWhatsapp className="text-base" />
              <span>Nominate a Recipient</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
