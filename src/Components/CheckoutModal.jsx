import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaTimes,
  FaLock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCreditCard,
  FaMobileAlt,
  FaUniversity,
  FaWallet,
} from 'react-icons/fa';
import { api, getMemberToken, setMemberToken } from '../services/api';
import BrandLogo from './BrandLogo';

const PAYMENT_METHODS = [
  { id: 'UPI', label: 'UPI (GPay / PhonePe)', icon: FaMobileAlt },
  { id: 'Card', label: 'Credit / Debit Card', icon: FaCreditCard },
  { id: 'Netbanking', label: 'Netbanking', icon: FaUniversity },
  { id: 'Wallet', label: 'Wallets', icon: FaWallet },
];

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const existing = document.querySelector('script[data-razorpay-sdk="true"]');
    if (existing) existing.remove();
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.dataset.razorpaySdk = 'true';
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const RAZORPAY_METHOD_MAP = {
  UPI: 'upi',
  Card: 'card',
  Netbanking: 'netbanking',
  Wallet: 'wallet',
};

export default function CheckoutModal({ pkg, isOpen, onClose, onActivated }) {
  if (!isOpen || !pkg) return null;
  return <CheckoutModalInner key={pkg.id} pkg={pkg} onClose={onClose} onActivated={onActivated} />;
}

function CheckoutModalInner({ pkg, onClose, onActivated }) {
  const [hasMemberAuth, setHasMemberAuth] = useState(() => Boolean(getMemberToken()));
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [method, setMethod] = useState('UPI');
  const [step, setStep] = useState('checkout'); // checkout | verifying | success | failed
  const [resultData, setResultData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const handleQuickAuth = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setBusy(true);
    try {
      const trimmedEmail = authForm.email.trim();
      const res =
        authMode === 'login'
          ? await api.loginMember({ email: trimmedEmail, password: authForm.password })
          : await api.registerMember({ ...authForm, email: trimmedEmail });
      setMemberToken(res.token);
      setHasMemberAuth(true);
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleInitiateOrder = async () => {
    setErrorMsg('');
    setBusy(true);
    try {
      const res = await api.createPaymentOrder({ packageId: pkg.id, method });
      const order = res.data;

      if (order.mode !== 'live' || !order.keyId) {
        setErrorMsg('Online payment gateway is currently unavailable. Please contact support.');
        setStep('failed');
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setErrorMsg('Failed to load Razorpay Checkout SDK.');
        return;
      }
      let paymentHandled = false;
      const cleanContact = String(order.prefill?.contact || '').replace(/[^\d+]/g, '');
      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Fitness Mukkiyam',
        image: '/favicon.png',
        description: `${order.packageName} (${order.duration})`,
        order_id: order.orderId,
        prefill: {
          name: order.prefill?.name || '',
          email: order.prefill?.email || '',
          ...(cleanContact ? { contact: cleanContact } : {}),
          ...(RAZORPAY_METHOD_MAP[method] ? { method: RAZORPAY_METHOD_MAP[method] } : {}),
        },
        notes: {
          packageName: order.packageName,
          selectedMethod: method,
        },
        theme: { color: '#FF5A00' },
        handler: async (response) => {
          paymentHandled = true;
          setBusy(true);
          setStep('verifying');
          try {
            const verifyRes = await api.verifyPayment({
              ...response,
              method,
            });
            setResultData(verifyRes.data);
            setStep('success');
            if (onActivated) onActivated(verifyRes.data);
          } catch (verifyErr) {
            setErrorMsg(verifyErr.message || 'Payment verification failed.');
            setStep('failed');
          } finally {
            setBusy(false);
          }
        },
        modal: {
          ondismiss: async () => {
            if (paymentHandled) return;
            paymentHandled = true;
            await api
              .recordPaymentFailure({
                orderId: order.orderId,
                reason: 'Checkout closed before completing payment.',
                method,
              })
              .catch(() => {});
            setErrorMsg('Payment cancelled before completion.');
            setStep('failed');
          },
        },
      });
      rzp.on('payment.failed', async (resp) => {
        paymentHandled = true;
        await api
          .recordPaymentFailure({
            orderId: order.orderId,
            reason: resp.error?.description || 'Payment declined by bank.',
            method,
          })
          .catch(() => {});
        setErrorMsg(resp.error?.description || 'Payment failed.');
        setStep('failed');
      });
      rzp.open();
    } catch (err) {
      if (err.status === 401) {
        setMemberToken('');
        setHasMemberAuth(false);
      }
      setErrorMsg(err.message || 'Could not initiate payment order.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div
        className="w-full max-w-lg bg-[#0E0E0E] border border-white/20 text-white shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#141414] border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <BrandLogo variant="mark" className="w-10 h-10 shrink-0" />
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#FF5A00]">
                ONE-TIME PACKAGE CHECKOUT
              </p>
              <h2 className="font-display text-2xl font-extrabold text-white">
                {pkg.name} · {pkg.price}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 border border-white/20 hover:border-[#FF5A00] flex items-center justify-center text-neutral-300"
            aria-label="Close checkout"
          >
            <FaTimes />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Package Summary Strip */}
          <div className="p-4 bg-[#141414] border border-white/15 flex items-center justify-between gap-4 text-xs">
            <div>
              <span className="font-mono text-neutral-400 block">FIXED DURATION</span>
              <span className="font-bold text-white">{pkg.duration}</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-neutral-400 block">ONE-TIME TOTAL</span>
              <span className="font-display text-2xl font-extrabold text-[#FF5A00]">
                {pkg.price}
              </span>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
              {errorMsg}
            </div>
          )}

          {!hasMemberAuth ? (
            <div className="space-y-4">
              <div className="flex border border-white/15 bg-[#141414]">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 py-2.5 text-xs font-bold ${
                    authMode === 'login' ? 'bg-[#FF5A00] text-white' : 'text-neutral-300'
                  }`}
                >
                  Member Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`flex-1 py-2.5 text-xs font-bold ${
                    authMode === 'register' ? 'bg-[#FF5A00] text-white' : 'text-neutral-300'
                  }`}
                >
                  New Member Register
                </button>
              </div>

              <form onSubmit={handleQuickAuth} className="space-y-3">
                {authMode === 'register' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={authForm.name}
                      onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                      className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp"
                      value={authForm.phone}
                      onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                      className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                    />
                  </div>
                )}
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Password (min 6 chars)"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors"
                >
                  {busy
                    ? 'Please wait...'
                    : authMode === 'login'
                      ? 'Sign In & Continue to Payment'
                      : 'Create Account & Continue to Payment'}
                </button>
              </form>
            </div>
          ) : step === 'checkout' ? (
            <div className="space-y-4">
              <div>
                <p className="font-mono text-xs font-semibold text-neutral-300 mb-2">
                  SELECT PAYMENT METHOD
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {PAYMENT_METHODS.map((m) => {
                    const Icon = m.icon;
                    const active = method === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMethod(m.id)}
                        className={`p-3 border text-left flex items-center gap-2.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#FF5A00] bg-[#FF5A00]/15 text-white'
                            : 'border-white/15 bg-[#141414] text-neutral-300 hover:border-white/30'
                        }`}
                      >
                        <Icon className="text-[#FF5A00] shrink-0" />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-[11px] text-neutral-400 leading-relaxed">
                One-time fixed-duration payment only (no automatic recurring charges). Membership activates
                immediately upon verified payment. By paying, you agree to our{' '}
                <Link to="/terms-and-conditions" onClick={onClose} className="text-white underline hover:text-[#FF5A00]">
                  Terms &amp; Conditions
                </Link>
                ,{' '}
                <Link to="/privacy-policy" onClick={onClose} className="text-white underline hover:text-[#FF5A00]">
                  Privacy Policy
                </Link>
                , and{' '}
                <Link to="/cancellation-and-refunds" onClick={onClose} className="text-white underline hover:text-[#FF5A00]">
                  Cancellation &amp; Refunds
                </Link>
                .
              </p>

              <button
                type="button"
                onClick={handleInitiateOrder}
                disabled={busy}
                className="w-full py-3.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FaLock className="text-xs" />
                <span>{busy ? 'Creating Secure Order...' : `Pay ${pkg.price} Securely`}</span>
              </button>
            </div>
          ) : step === 'verifying' ? (
            <div className="space-y-3 py-6 text-center">
              <div className="w-8 h-8 border-2 border-[#FF5A00] border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="font-display text-2xl font-bold text-white">
                Verifying Razorpay Payment...
              </h3>
              <p className="text-xs text-neutral-300">
                Confirming cryptographic payment signature and activating your membership. Please do
                not close this window.
              </p>
            </div>
          ) : step === 'success' && resultData ? (
            <div className="space-y-4 py-2">
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-emerald-400 text-2xl shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Payment Verified &amp; Membership Active!
                  </h3>
                  <p className="text-xs text-neutral-300 mt-1">
                    Transaction <span className="font-mono">{resultData.payment?.paymentId}</span> verified.
                    Your <strong className="text-white">{resultData.payment?.packageName}</strong> access is
                    active until{' '}
                    <span className="font-mono text-[#FF5A00]">
                      {resultData.member?.membership?.endDate
                        ? new Date(resultData.member.membership.endDate).toLocaleDateString()
                        : 'Active'}
                    </span>
                    .
                  </p>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Link
                  to="/member"
                  onClick={onClose}
                  className="flex-1 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold text-center transition-colors"
                >
                  Open Member Dashboard
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 border border-white/20 text-xs font-bold text-neutral-300 hover:text-white"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 py-2">
              <div className="flex items-start gap-3">
                <FaExclamationTriangle className="text-red-400 text-2xl shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">Payment Failed</h3>
                  <p className="text-xs text-neutral-300 mt-1">
                    Your membership was not charged or activated. You can retry with another method.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors"
              >
                Retry Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
