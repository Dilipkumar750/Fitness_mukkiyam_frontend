import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaEye, FaEyeSlash } from 'react-icons/fa';
import { api } from '../services/api';
import BrandLogo from '../Components/BrandLogo';

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login({ email, password });
      onSuccess(res.token, res.admin);
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Unable to connect to the studio API server. Please try again.'
          : err.message || 'Sign in failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-400 hover:text-[#FF5A00] transition-colors"
          >
            <FaArrowLeft />
            <span>BACK TO STUDIO</span>
          </Link>
          <span className="font-mono text-xs font-semibold text-[#FF5A00]">
            STAFF &amp; ADMIN PORTAL
          </span>
        </div>

        <div className="bg-[#0E0E0E] border border-white/15 p-7 sm:p-9 space-y-6">
          <div className="space-y-3">
            <BrandLogo className="h-16 w-auto" />
            <h1 className="font-display text-4xl font-extrabold text-white uppercase tracking-tight">
              Studio <span className="text-[#FF5A00]">Admin</span> Portal
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400">
              Sign in as Admin, Manager, or Trainer to manage studio operations.
            </p>
          </div>

          {error && (
            <div className="p-3.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
              >
                EMAIL ADDRESS
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fitnessmukkiyam.com"
                className="w-full px-4 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
              >
                PASSWORD
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-4 pr-11 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white p-1"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] disabled:opacity-60 text-white font-bold text-sm transition-colors"
            >
              {loading ? 'Signing In...' : 'Sign In to /admin'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
