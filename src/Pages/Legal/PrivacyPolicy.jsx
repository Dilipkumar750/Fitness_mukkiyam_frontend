import { Link } from 'react-router-dom';

const PRIVACY_SECTIONS = [
  {
    num: '01',
    title: 'Information We Collect',
    body: 'When you register for the Member Portal, book a ₹1 trial, complete a goal assessment, log workout or body-progress entries, submit a contact/callback inquiry, or sponsor a class via our Donate flow, we collect the details you provide: full name, phone/WhatsApp number, email address, fitness goal, workout completion logs, and health or injury preferences shared for safe coaching.',
  },
  {
    num: '02',
    title: 'How We Use Your Information',
    body: 'Your contact details and goal notes are used strictly to send Zoom batch joining links, coordinate personalized diet and training track onboarding, track attendance or pause requests, and issue membership or donation acknowledgements. We never sell, rent, or trade member lists to third-party advertisers.',
  },
  {
    num: '03',
    title: 'Live Video Class & Camera Privacy',
    body: 'During live 2-way interactive batches, coaches view participant video feeds solely to provide real-time form correction and safety cues. Fitness Mukkiyam never records or publishes individual member workout feeds on social media without explicit prior consent.',
  },
  {
    num: '04',
    title: 'WhatsApp & Direct Communication',
    body: 'Because onboarding and daily batch updates operate primarily via WhatsApp (+91 86374 88702 / +91 95975 57006) and email (nknandhu.fitness@gmail.com), submitting a trial request or inquiry grants permission for our team to reply on those channels. You may opt out of promotional messages at any time by replying STOP.',
  },
  {
    num: '05',
    title: 'Payments & Transaction Security',
    body: 'Online membership payments are processed securely through Razorpay using verified signature checks (HMAC-SHA256). We store only transaction reference IDs, package details, payment method category, and payment status for invoicing, membership activation, and refund verification. Fitness Mukkiyam never stores raw debit/credit card numbers, CVV codes, UPI PINs, or net-banking credentials.',
  },
  {
    num: '06',
    title: 'Browser Storage & Essential Sessions',
    body: 'Our web application uses essential browser storage strictly for Member and Admin authentication tokens, active dashboard navigation, interactive BMI calculations, and training plan selection. We do not deploy invasive cross-site behavioral tracking or sell browsing profiles.',
  },
  {
    num: '07',
    title: 'Data Retention & Deletion Rights',
    body: 'You can request a copy of your coaching records, update your fitness profile, or request full deletion of your contact records at any time by emailing nknandhu.fitness@gmail.com. Requests are processed within 7 business days.',
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="font-semibold text-[#FF5500]">DATA PROTECTION &amp; PRIVACY</span>
            <span aria-hidden="true">/</span>
            <span>EFFECTIVE: DECEMBER 23, 2026</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9]">
            Privacy Policy
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl leading-relaxed">
            How Fitness Mukkiyam collects, safeguards, and limits the use of your contact
            information, health onboarding notes, and live video studio sessions.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="border border-black/15 divide-y divide-black/15 bg-white">
            {PRIVACY_SECTIONS.map((sec) => (
              <div key={sec.num} className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-4 space-y-1">
                  <span className="font-mono text-xs font-bold text-[#FF5500] tabular-nums block">
                    SECTION {sec.num}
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
              <p className="font-mono text-xs text-[#FF5500] font-semibold">PRIVACY DESK</p>
              <p className="text-sm text-neutral-300 mt-1">
                Questions about your data? Email{' '}
                <a
                  href="mailto:nknandhu.fitness@gmail.com"
                  className="text-white underline hover:text-[#FF5500]"
                >
                  nknandhu.fitness@gmail.com
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/terms-and-conditions"
                className="px-5 py-3 bg-white text-[#070707] hover:bg-[#FF5500] hover:text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                Terms &amp; Conditions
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
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
