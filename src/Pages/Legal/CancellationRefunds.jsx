import { Link } from 'react-router-dom';

const REFUND_SECTIONS = [
  {
    num: '01',
    title: 'One-Time Payments & No Auto-Renewal',
    body: 'All memberships, training packages, transformation packs, and ₹1 trial passes on Fitness Mukkiyam are billed strictly as one-time fixed-duration payments via Razorpay (UPI, Cards, Netbanking, or Wallets). There are no automatic recurring charges or auto-debits, so you never have to worry about unexpected renewal billing.',
  },
  {
    num: '02',
    title: '₹1 Trial & Pre-Activation Cancellation',
    body: 'The ₹1 live trial pass is non-refundable once your batch slot is scheduled. If you purchase a multi-month "Buy Now, Start Later" membership and have not activated it yet, you may request a cancellation within 48 hours of purchase by emailing nknandhu.fitness@gmail.com (applicable payment gateway charges, if any, may be deducted).',
  },
  {
    num: '03',
    title: '7-Day Membership Refund Eligibility',
    body: 'Paid memberships are eligible for a refund only if requested within 7 calendar days of package activation AND provided you have attended no more than 3 live studio sessions and have not availed a personalized 1-on-1 diet or posture onboarding consultation. Requests received after 7 days of activation or after completing 3 live classes are non-refundable.',
  },
  {
    num: '04',
    title: 'Pause Days & Family Transfer Alternative',
    body: 'Before cancelling an active multi-month plan due to travel or schedule changes, you can utilize included pause days (10 days on Standard, 15 days on 90-Day Transformation, 20 days on Pro, and 30 days on Elite) with 24 hours advance notice on WhatsApp (+91 86374 88702). Unused validity on Pro, Elite, or Transformation packages may also be transferred once to an immediate family member upon written approval.',
  },
  {
    num: '05',
    title: 'Failed Transactions & Duplicate Charges',
    body: 'If funds are debited from your bank account, UPI app, or card during a failed payment attempt or accidental duplicate checkout without membership activation, please share your Razorpay Payment ID or bank UTR reference with nknandhu.fitness@gmail.com. After verification with the gateway settlement report, the duplicate or unallocated amount is refunded in full.',
  },
  {
    num: '06',
    title: 'Refund Processing Timeline & Mode',
    body: 'Once a cancellation or refund request is verified and approved, Fitness Mukkiyam initiates the refund within 2 business days. Refunds are credited strictly back to the original payment method (UPI, Debit/Credit Card, Netbanking, or Wallet) and typically reflect in your account within 5 to 7 business days depending on your bank or payment issuer.',
  },
  {
    num: '07',
    title: 'Community Access Fund Contributions',
    body: 'Voluntary donations made via the Community Access Fund (/donate) are immediately allocated toward subsidizing live coaching slots for senior citizens, students, and postnatal mothers and are non-refundable once processed.',
  },
  {
    num: '08',
    title: 'How to Request a Cancellation or Refund',
    body: 'Send your registered full name, email address, phone number, Razorpay Payment/Order ID, and reason for request to nknandhu.fitness@gmail.com or WhatsApp +91 86374 88702 / +91 95975 57006 (Support hours: Mon–Sun, 6:00 AM – 8:00 PM IST).',
  },
];

export default function CancellationRefunds() {
  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="font-semibold text-[#FF5500]">BILLING &amp; REFUND POLICY</span>
            <span aria-hidden="true">/</span>
            <span>LAST UPDATED: DECEMBER 23, 2026</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9]">
            Cancellation &amp; Refunds
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl leading-relaxed">
            Transparent rules for one-time membership purchases, pre-activation cancellations,
            pause days, duplicate payment reversals, and 5–7 business day refund timelines at
            Fitness Mukkiyam.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="border border-black/15 divide-y divide-black/15 bg-white">
            {REFUND_SECTIONS.map((sec) => (
              <div key={sec.num} className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-4 space-y-1">
                  <span className="font-mono text-xs font-bold text-[#FF5500] tabular-nums block">
                    POLICY {sec.num}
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
              <p className="font-mono text-xs text-[#FF5500] font-semibold">BILLING &amp; SUPPORT DESK</p>
              <p className="text-sm text-neutral-300 mt-1">
                Need help with a payment, pause request, or refund? Email{' '}
                <a
                  href="mailto:nknandhu.fitness@gmail.com"
                  className="text-white underline hover:text-[#FF5500]"
                >
                  nknandhu.fitness@gmail.com
                </a>{' '}
                or call +91 86374 88702.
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
                to="/privacy-policy"
                className="px-5 py-3 bg-white/10 text-white hover:bg-[#FF5500] text-xs font-bold transition-colors whitespace-nowrap"
              >
                Privacy Policy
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
