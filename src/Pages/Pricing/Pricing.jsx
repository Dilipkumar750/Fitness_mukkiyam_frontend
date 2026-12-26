import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaLock } from 'react-icons/fa';
import FAQSection from '../../Components/FAQSection';
import CheckoutModal from '../../Components/CheckoutModal';
import { useStudioData } from '../../context/useStudioData';

export default function Pricing() {
  const { pricing } = useStudioData();
  const [activeTab, setActiveTab] = useState('workout');
  const [checkoutPkg, setCheckoutPkg] = useState(null);

  const WORKOUT_PLANS = pricing.filter((p) => p.category === 'workout');
  const TRANSFORMATION_PLANS = pricing.filter((p) => p.category === 'transformation');
  const PERSONAL_ELITE_PLANS = pricing.filter((p) => p.category === 'personal');
  const FAMILY_PLANS = pricing.filter((p) => p.category === 'family');

  const getWhatsAppEnrollUrl = (planName, price) => {
    const msg = `Hi Fitness Mukkiyam! I want to enroll in the ${planName} plan (${price}). Please guide me with payment and batch onboarding.`;
    return `https://wa.me/918637488702?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      {/* Signal Orange Banner */}
      <section className="bg-[#FF5A00] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold text-black/80">
                BUY NOW, START LATER · ALL 7 DAYS LIVE
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white leading-none">
                Flexible Studio &amp; Transformation Plans
              </h1>
              <p className="text-sm sm:text-base text-white/95 font-medium">
                Lock in your membership today and activate whenever ready. Choose from daily live
                workouts, complete Workout + Diet packs, or 3-person Family Memberships.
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
              { id: 'personal', label: '1-on-1 Elite' },
              { id: 'family', label: 'Family Fitness' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#FF5A00] text-white'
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
                      <span className="font-bold text-[#FF5A00]">{plan.name}</span>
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
                      <p className="font-mono text-xs text-[#FF5A00] font-semibold mt-1 tabular-nums">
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
                          <FaCheck className="text-[#FF5A00] mt-0.5 shrink-0" />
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
                    <button
                      type="button"
                      onClick={() => setCheckoutPkg(plan)}
                      className={`w-full py-3.5 px-4 bg-[#FF5A00] text-white font-bold text-center text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'hover:bg-[#070707] hover:text-white'
                          : 'hover:bg-white hover:text-[#070707]'
                      }`}
                    >
                      <FaLock className="text-[11px]" />
                      <span>Pay Online &amp; Activate</span>
                    </button>
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-2.5 px-4 font-bold text-center text-xs block border transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'border-black/20 text-[#070707] hover:bg-[#070707] hover:text-white'
                          : 'border-white/20 text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      Enroll via WhatsApp
                    </a>
                    <span className="block text-[11px] text-center text-neutral-500 font-mono">
                      UPI · Cards · Netbanking · Wallets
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
                      <span className="font-bold text-[#FF5A00]">{plan.name}</span>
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
                      <p className="font-mono text-xs text-[#FF5A00] font-semibold mt-1 tabular-nums">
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
                          <FaCheck className="text-[#FF5A00] mt-1 shrink-0 text-xs" />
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
                    <button
                      type="button"
                      onClick={() => setCheckoutPkg(plan)}
                      className={`w-full py-3.5 px-4 bg-[#FF5A00] text-white font-bold text-center text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'hover:bg-[#070707] hover:text-white'
                          : 'hover:bg-white hover:text-[#070707]'
                      }`}
                    >
                      <FaLock className="text-[11px]" />
                      <span>Pay Online &amp; Activate</span>
                    </button>
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-2.5 px-4 font-bold text-center text-xs block border transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'border-black/20 text-[#070707] hover:bg-[#070707] hover:text-white'
                          : 'border-white/20 text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      Enroll via WhatsApp
                    </a>
                    <span className="block text-[11px] text-center text-neutral-500 font-mono">
                      UPI · Cards · Netbanking · Wallets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'personal' && (
          <div className="space-y-8">
            <div className="max-w-2xl space-y-1">
              <h2 className="font-display text-4xl font-extrabold text-white">
                1-on-1 Elite Training Plans (Daily Monitoring)
              </h2>
              <p className="text-sm text-neutral-400">
                Dedicated personal coaching with daily weight, meal, and habit monitoring,
                live 1-on-1 posture checks, and daily WhatsApp accountability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20 max-w-4xl">
              {PERSONAL_ELITE_PLANS.map((plan) => (
                <div
                  key={plan.id || plan.name}
                  className={`p-8 flex flex-col justify-between space-y-8 ${
                    plan.inverted ? 'bg-white text-[#070707]' : 'bg-[#0E0E0E] text-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs gap-2">
                      <span className="font-bold text-[#FF5A00]">{plan.name}</span>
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
                        {plan.originalPrice && (
                          <span className="text-xs text-neutral-500 line-through tabular-nums">
                            {plan.originalPrice}
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-xs text-[#FF5A00] font-semibold mt-1 tabular-nums">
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
                      {(plan.features || []).map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <FaCheck className="text-[#FF5A00] mt-1 shrink-0 text-xs" />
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
                    <button
                      type="button"
                      onClick={() => setCheckoutPkg(plan)}
                      className={`w-full py-3.5 px-4 bg-[#FF5A00] text-white font-bold text-center text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'hover:bg-[#070707] hover:text-white'
                          : 'hover:bg-white hover:text-[#070707]'
                      }`}
                    >
                      <FaLock className="text-[11px]" />
                      <span>Pay Online &amp; Activate</span>
                    </button>
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-2.5 px-4 font-bold text-center text-xs block border transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'border-black/20 text-[#070707] hover:bg-[#070707] hover:text-white'
                          : 'border-white/20 text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      Enroll via WhatsApp
                    </a>
                    <span className="block text-[11px] text-center text-neutral-500 font-mono">
                      UPI · Cards · Netbanking · Wallets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'family' && (
          <div className="space-y-8">
            <div className="max-w-2xl space-y-1">
              <h2 className="font-display text-4xl font-extrabold text-white">
                Family Membership (3 Persons)
              </h2>
              <p className="text-sm text-neutral-400">
                Train together from home with unlimited live classes and full content library
                access for up to 3 family profiles under one membership.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border border-white/20 divide-y md:divide-y-0 md:divide-x divide-white/20 max-w-4xl">
              {FAMILY_PLANS.map((plan) => (
                <div
                  key={plan.id || plan.name}
                  className={`p-8 flex flex-col justify-between space-y-8 ${
                    plan.inverted ? 'bg-white text-[#070707]' : 'bg-[#0E0E0E] text-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-xs gap-2">
                      <span className="font-bold text-[#FF5A00]">{plan.name}</span>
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
                        {plan.originalPrice && (
                          <span className="text-xs text-neutral-500 line-through tabular-nums">
                            {plan.originalPrice}
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-xs text-[#FF5A00] font-semibold mt-1 tabular-nums">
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
                      {(plan.features || []).map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <FaCheck className="text-[#FF5A00] mt-1 shrink-0 text-xs" />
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
                    <button
                      type="button"
                      onClick={() => setCheckoutPkg(plan)}
                      className={`w-full py-3.5 px-4 bg-[#FF5A00] text-white font-bold text-center text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'hover:bg-[#070707] hover:text-white'
                          : 'hover:bg-white hover:text-[#070707]'
                      }`}
                    >
                      <FaLock className="text-[11px]" />
                      <span>Pay Online &amp; Activate</span>
                    </button>
                    <a
                      href={getWhatsAppEnrollUrl(plan.name, plan.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-2.5 px-4 font-bold text-center text-xs block border transition-colors whitespace-nowrap ${
                        plan.inverted
                          ? 'border-black/20 text-[#070707] hover:bg-[#070707] hover:text-white'
                          : 'border-white/20 text-neutral-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      Enroll via WhatsApp
                    </a>
                    <span className="block text-[11px] text-center text-neutral-500 font-mono">
                      UPI · Cards · Netbanking · Wallets
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-neutral-500">
          <p>* All plans include community support and structured training tracks. 5% GST excluded.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/cancellation-and-refunds" className="hover:text-white transition-colors">
              Cancellation &amp; Refunds
            </Link>
          </div>
        </div>
      </section>

      <FAQSection />

      <CheckoutModal
        pkg={checkoutPkg}
        isOpen={Boolean(checkoutPkg)}
        onClose={() => setCheckoutPkg(null)}
      />
    </div>
  );
}
