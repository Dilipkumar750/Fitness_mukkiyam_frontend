import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserShield, FaBolt, FaArrowRight } from 'react-icons/fa';
import { api, getMemberToken, setMemberToken } from '../../services/api';

export default function MemberAuth({ initialMode = 'login' }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    if (getMemberToken()) {
      navigate('/member', { replace: true });
    }
  }, [navigate]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    fitnessGoal: 'Weight Loss & HIIT',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res =
        mode === 'login'
          ? await api.loginMember({ email: form.email, password: form.password })
          : await api.registerMember(form);
      setMemberToken(res.token);
      navigate('/member');
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setMode('login');
    setForm((prev) => ({
      ...prev,
      email: 'member@fitnessmukkiyam.com',
      password: 'Member@123',
    }));
    setError('');
  };

  return (
    <div className="bg-[#070707] text-white min-h-[82vh] py-16 px-4">
      <div className="max-w-lg mx-auto bg-[#0E0E0E] border border-white/15 p-7 sm:p-10 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FF5500] font-semibold">
            <FaUserShield />
            <span>MEMBER TRAINING PORTAL</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-none">
            {mode === 'login' ? 'Sign In to Your Studio' : 'Create Member Account'}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400">
            Access your active membership, workout schedules with video cues, diet plans, and progress logs.
          </p>
        </div>

        <div className="grid grid-cols-2 border border-white/15 bg-[#141414]">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-3 text-xs font-bold transition-colors ${
              mode === 'login' ? 'bg-[#FF5500] text-white' : 'text-neutral-300 hover:text-white'
            }`}
          >
            Member Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-3 text-xs font-bold transition-colors ${
              mode === 'register' ? 'bg-[#FF5500] text-white' : 'text-neutral-300 hover:text-white'
            }`}
          >
            Register New Member
          </button>
        </div>

        {error && (
          <div className="p-3.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">FULL NAME *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Karthik M."
                    className="w-full px-3.5 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">
                    PHONE / WHATSAPP *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">CITY</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="e.g. Chennai"
                    className="w-full px-3.5 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">
                    FITNESS GOAL
                  </label>
                  <select
                    value={form.fitnessGoal}
                    onChange={(e) => setForm({ ...form, fitnessGoal: e.target.value })}
                    className="w-full px-3.5 py-3 bg-[#141414] border border-white/15 text-sm text-white"
                  >
                    <option value="Weight Loss & HIIT">Weight Loss &amp; HIIT</option>
                    <option value="Yoga & Mobility">Yoga &amp; Mobility</option>
                    <option value="Strength & Tone">Strength &amp; Tone</option>
                    <option value="90-Day Transformation">90-Day Transformation</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">EMAIL ADDRESS *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">PASSWORD *</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Minimum 6 characters"
              className="w-full px-3.5 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            <span>
              {loading
                ? 'Please wait...'
                : mode === 'login'
                  ? 'Sign In to Dashboard'
                  : 'Create Member Account'}
            </span>
            <FaArrowRight className="text-xs" />
          </button>
        </form>

        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="font-mono text-neutral-400">
            <span className="text-neutral-500 block text-[10px]">DEMO MEMBER ACCOUNT</span>
            <span>member@fitnessmukkiyam.com / Member@123</span>
          </div>
          <button
            type="button"
            onClick={fillDemo}
            className="px-3 py-2 bg-white/10 hover:bg-[#FF5500] text-white font-mono text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <FaBolt className="text-[10px]" />
            <span>Auto Fill Demo</span>
          </button>
        </div>

        <div className="text-center text-xs text-neutral-500">
          Looking for membership plans?{' '}
          <Link to="/pricing" className="text-[#FF5500] hover:underline font-semibold">
            View Pricing &amp; Enroll Online
          </Link>
        </div>
      </div>
    </div>
  );
}
