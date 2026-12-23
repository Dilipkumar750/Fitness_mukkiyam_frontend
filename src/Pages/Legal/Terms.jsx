import { Link } from 'react-router-dom';

const TERMS_SECTIONS = [
  {
    num: '01',
    title: 'Acceptance of Terms & Eligibility',
    body: 'By registering for a ₹1 trial class, monthly membership, 90-day transformation pack, or using the Fitness Mukkiyam website and live interactive Zoom studio, you agree to comply with these Terms and Conditions. Participants must be at least 18 years old or join under active parental or guardian supervision.',
  },
  {
    num: '02',
    title: 'Medical Clearance & Assumption of Risk',
    body: 'Online fitness classes involve physical exertion across Yoga, HIIT, Zumba, Pilates, and Bodyweight Strength. You represent that you are physically fit to participate or have consulted a licensed physician regarding any prior surgery, slip disc, joint pain, hypertension, pregnancy, PCOS, or cardiac condition. Always inform your assigned coach before starting a batch so low-impact modifications can be provided.',
  },
  {
    num: '03',
    title: '₹1 Trial & One-Time Membership Billing',
    body: 'The ₹1 trial entitles new users to one full 60-minute live interactive session. Paid memberships (Starter, Standard, Pro, Elite, Family Fitness, and Transformation Packs) are strictly one-time fixed-duration payments processed via Razorpay (UPI, Cards, Netbanking, or Wallets) with no automatic recurring auto-debit. Upon verified payment, your member dashboard, assigned workout schedules, and diet plans activate automatically. Listed prices exclude applicable 5% GST unless explicitly noted on the invoice.',
  },
  {
    num: '04',
    title: 'Buy Now, Start Later & Pause Facility',
    body: 'Eligible multi-month plans may be activated on your chosen start date within 90 days of purchase. Included pause days (10 days on Standard, 15 days on 90-Day Transformation, 20 days on Pro, and 30 days on Elite) require advance notice of at least 24 hours on our official WhatsApp support desk (+91 86374 88702). Starter (1-month) packs do not include pause days.',
  },
  {
    num: '05',
    title: 'Live 2-Way Studio Conduct & Camera Rules',
    body: 'To receive posture corrections during 2-way interactive sessions, members are encouraged to keep their camera enabled and angled clearly. Sharing private Zoom batch links, recording other members without written consent, or disruptive behavior in class will result in immediate suspension without refund.',
  },
  {
    num: '06',
    title: 'Cancellation, Refund & Transfer Policy',
    body: 'Trial fees (₹1) are non-refundable once the batch slot is scheduled. Full membership fees are non-refundable after 7 days of activation or after completing more than 3 live classes, though unused validity on annual or pro memberships may be paused or transferred once to an immediate family member upon written approval from nknandhu.fitness@gmail.com. Approved refunds are processed within 5–7 business days to the original payment method as detailed in our Cancellation & Refunds Policy.',
  },
  {
    num: '07',
    title: 'Community Access Fund Donations',
    body: 'Contributions made through the Community Access Fund (/donate) are voluntary sponsorships applied toward subsidizing live fitness memberships for eligible senior citizens, students, and postnatal mothers. Sponsorships do not constitute equity or commercial investment.',
  },
  {
    num: '08',
    title: 'Governing Law & Contact',
    body: 'These terms are governed by the laws of India. For billing questions, pause requests, or formal notices, contact Fitness Mukkiyam at nknandhu.fitness@gmail.com or +91 86374 88702.',
  },
];

export default function Terms() {
  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="font-semibold text-[#FF5500]">LEGAL &amp; STUDIO POLICIES</span>
            <span aria-hidden="true">/</span>
            <span>LAST UPDATED: DECEMBER 23, 2026</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9]">
            Terms &amp; Conditions
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl leading-relaxed">
            Clear guidelines governing trial passes, multi-week training memberships, pause days,
            live 2-way video sessions, and community sponsorships at Fitness Mukkiyam.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="border border-black/15 divide-y divide-black/15 bg-[#F5F4F0]">
            {TERMS_SECTIONS.map((sec) => (
              <div
                key={sec.num}
                className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 bg-white"
              >
                <div className="md:col-span-4 space-y-1">
                  <span className="font-mono text-xs font-bold text-[#FF5500] tabular-nums block">
                    CLAUSE {sec.num}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#070707] leading-tight">
                    {sec.title}
                  </h2>
                </div>
                <div className="md:col-span-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {sec.body}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#070707] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-[#FF5500] font-semibold">NEED CLARIFICATION?</p>
              <p className="text-sm text-neutral-300 mt-1">
                Review our Privacy Policy or reach our support desk directly before enrolling.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/privacy-policy"
                className="px-5 py-3 bg-white text-[#070707] hover:bg-[#FF5500] hover:text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                Read Privacy Policy
              </Link>
              <Link
                to="/cancellation-and-refunds"
                className="px-5 py-3 bg-white/10 text-white hover:bg-[#FF5500] text-xs font-bold transition-colors whitespace-nowrap"
              >
                Cancellation &amp; Refunds
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
