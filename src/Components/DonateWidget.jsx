import { useState } from 'react';
import { FaHeart, FaCheckCircle, FaWhatsapp, FaShieldAlt } from 'react-icons/fa';
import { DONATION_TIERS } from '../data/programmingData';
import { api } from '../services/api';

const BENEFICIARY_GROUPS = [
  'Senior Citizens Mobility & Yoga',
  'College Student Fitness Access',
  'Postnatal Core Recovery Mothers',
  'Where Community Need Is Highest',
];

export default function DonateWidget({ compact = false }) {
  const [frequency, setFrequency] = useState('once');
  const [selectedAmount, setSelectedAmount] = useState(599);
  const [customAmount, setCustomAmount] = useState('');
  const [beneficiary, setBeneficiary] = useState(BENEFICIARY_GROUPS[0]);
  const [donorName, setDonorName] = useState('');
  const [donorContact, setDonorContact] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [pledgeRef, setPledgeRef] = useState('');

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;
  const activeTier = DONATION_TIERS.find((tier) => tier.amount === finalAmount);

  const handleTierClick = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!finalAmount || Number.isNaN(finalAmount) || finalAmount < 100) {
      setErrorMsg('Please select or enter a minimum contribution of ₹100.');
      return;
    }
    if (!donorName.trim()) {
      setErrorMsg('Please enter your full name for the sponsorship acknowledgement.');
      return;
    }
    if (!donorContact.trim()) {
      setErrorMsg('Please enter your WhatsApp number or email address.');
      return;
    }

    setErrorMsg('');
    const code = `FM-FUND-${String(finalAmount).padStart(4, '0')}-${Math.floor(100 + Math.random() * 900)}`;
    try {
      await api.createInquiry({
        name: donorName.trim(),
        phone: donorContact.trim(),
        program: `Community Access Fund (${frequency === 'monthly' ? 'Monthly' : 'One-Time'} ₹${finalAmount})`,
        message: `Ref: ${code} · Beneficiary: ${beneficiary}`,
      });
    } catch {
      // Allow pledge confirmation even if offline
    }
    setPledgeRef(code);
  };

  const handleReset = () => {
    setPledgeRef('');
    setDonorName('');
    setDonorContact('');
    setCustomAmount('');
    setErrorMsg('');
  };

  const whatsAppDonateUrl = `https://wa.me/918637488702?text=${encodeURIComponent(
    `Hi Fitness Mukkiyam! I would like to contribute ₹${finalAmount || 599} (${
      frequency === 'monthly' ? 'Monthly Sponsor' : 'One-Time Donation'
    }) toward "${beneficiary}". Name: ${donorName || 'Supporter'}${
      pledgeRef ? ` (Ref: ${pledgeRef})` : ''
    }. Please share the official UPI QR / link.`
  )}`;

  return (
    <div className="bg-[#111111] border border-white/20 text-white">
      <div className="p-6 sm:p-8 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5500]">
            COMMUNITY ACCESS FUND · SPONSOR A WORKOUT
          </p>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
            {compact ? 'Donate to Sponsor Live Classes' : 'Make Your Contribution'}
          </h3>
        </div>

        {/* One-time vs Monthly Segmented Control */}
        <div className="inline-flex border border-white/20 bg-[#070707] shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setFrequency('once')}
            className={`px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
              frequency === 'once' ? 'bg-[#FF5500] text-white' : 'text-neutral-300 hover:text-white'
            }`}
          >
            One-Time
          </button>
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            className={`px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
              frequency === 'monthly'
                ? 'bg-[#FF5500] text-white'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            Monthly Sponsor
          </button>
        </div>
      </div>

      {pledgeRef ? (
        <div className="p-6 sm:p-8 space-y-6 bg-[#0B0B0B]">
          <div className="flex items-start gap-3">
            <FaCheckCircle className="text-[#FF5500] text-2xl mt-0.5 shrink-0" />
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#FF5500] font-semibold tabular-nums">
                SPONSORSHIP REGISTERED · {pledgeRef}
              </p>
              <h4 className="font-display text-3xl font-extrabold text-white">
                Thank you, {donorName} — ₹{finalAmount.toLocaleString('en-IN')}{' '}
                {frequency === 'monthly' ? '/ month' : ''}
              </h4>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Dedicated to <strong className="text-white">{beneficiary}</strong>. Complete your
                UPI transfer directly with our verification desk on WhatsApp so we can issue your
                sponsorship receipt and assign the funded membership slot.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsAppDonateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaWhatsapp className="text-base" />
              <span>Complete ₹{finalAmount.toLocaleString('en-IN')} Donate via UPI / WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Change Contribution
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {errorMsg && (
            <p className="text-xs font-semibold text-[#FF5500] bg-[#FF5500]/10 border border-[#FF5500]/30 px-4 py-2.5">
              {errorMsg}
            </p>
          )}

          {/* Tier Selection Grid */}
          <div className="space-y-3">
            <label className="block font-mono text-xs font-semibold text-neutral-300">
              SELECT CONTRIBUTION TIER
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/15 divide-y sm:divide-y-0 divide-x divide-white/15 bg-[#070707]">
              {DONATION_TIERS.map((tier) => {
                const isSelected = !customAmount && selectedAmount === tier.amount;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => handleTierClick(tier.amount)}
                    className={`p-4 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#FF5500] text-white'
                        : 'hover:bg-white/5 text-white'
                    }`}
                  >
                    <span className="font-display text-3xl font-extrabold tabular-nums block leading-none">
                      {tier.label}
                    </span>
                    <span
                      className={`text-xs mt-1.5 block leading-snug ${
                        isSelected ? 'text-white/95' : 'text-neutral-400'
                      }`}
                    >
                      {tier.impact}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="donate-custom-amount"
                className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
              >
                OR ENTER CUSTOM AMOUNT (₹)
              </label>
              <input
                id="donate-custom-amount"
                type="number"
                min="100"
                step="50"
                placeholder="e.g. 1000"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full px-4 py-3 bg-[#070707] text-white text-sm font-mono tabular-nums border border-white/15 focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <div>
              <label
                htmlFor="donate-beneficiary"
                className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
              >
                ALLOCATE SPONSORSHIP TO
              </label>
              <select
                id="donate-beneficiary"
                value={beneficiary}
                onChange={(e) => setBeneficiary(e.target.value)}
                className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
              >
                {BENEFICIARY_GROUPS.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="donor-name"
                className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
              >
                YOUR FULL NAME
              </label>
              <input
                id="donor-name"
                type="text"
                required
                placeholder="e.g. Karthik Subramanian"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <div>
              <label
                htmlFor="donor-contact"
                className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
              >
                WHATSAPP NUMBER OR EMAIL
              </label>
              <input
                id="donor-contact"
                type="text"
                required
                placeholder="+91 98XXX XXXXX or email"
                value={donorContact}
                onChange={(e) => setDonorContact(e.target.value)}
                className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
            <div className="text-xs text-neutral-400 space-y-0.5">
              <p className="inline-flex items-center gap-1.5 text-neutral-200 font-semibold">
                <FaShieldAlt className="text-[#FF5500]" />
                <span>100% allocated to live class scholarships</span>
              </p>
              <p className="font-mono text-[11px] tabular-nums">
                {activeTier
                  ? activeTier.impact
                  : finalAmount >= 100
                    ? `Sponsors approx. ${Math.max(1, Math.round(finalAmount / 75))} live coaching sessions`
                    : 'Minimum ₹100 contribution'}
              </p>
            </div>

            <button
              type="submit"
              className="px-7 py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <FaHeart className="text-xs" />
              <span>
                Donate {finalAmount >= 100 ? `₹${finalAmount.toLocaleString('en-IN')}` : 'Now'}
                {frequency === 'monthly' ? ' / mo' : ''}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
