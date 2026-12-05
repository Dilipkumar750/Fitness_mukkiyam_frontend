import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLock, FaArrowLeft, FaBolt } from 'react-icons/fa';
import { api } from '../services/api';

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('admin@fitnessmukkiyam.com');
  const [password, setPassword] = useState('');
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
          ? 'Cannot connect to Backend API (port 5000). Make sure the backend server is running.'
          : err.message || 'Sign in failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail('admin@fitnessmukkiyam.com');
    setPassword('Admin@123');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white flex flex-col justify-center px-4 py-12">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-400 hover:text-[#FF5500] transition-colors"
          >
            <FaArrowLeft />
            <span>BACK TO STUDIO</span>
          </Link>
          <span className="font-mono text-xs font-semibold text-[#FF5500]">ADMIN PORTAL</span>
        </div>

        <div className="bg-[#0E0E0E] border border-white/15 p-7 sm:p-9 space-y-6">
          <div className="space-y-2">
            <div className="w-11 h-11 bg-[#FF5500]/15 border border-[#FF5500]/40 text-[#FF5500] flex items-center justify-center">
              <FaLock />
            </div>
            <h1 className="font-display text-4xl font-extrabold text-white uppercase tracking-tight">
              Fitness <span className="text-[#FF5500]">Mukkiyam</span> Admin
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400">
              Sign in to manage Programs, Pricing, Training Plans, Member Reviews, and Blogs.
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
                ADMIN EMAIL
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fitnessmukkiyam.com"
                className="w-full px-4 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
              >
                PASSWORD
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] disabled:opacity-60 text-white font-bold text-sm transition-colors"
            >
              {loading ? 'Signing In...' : 'Sign In to /admin'}
            </button>
          </form>

          <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-3 text-xs">
            <div className="font-mono text-neutral-400 space-y-0.5">
              <p className="text-[11px] text-neutral-500">DEFAULT CREDENTIALS</p>
              <p>admin@fitnessmukkiyam.com / Admin@123</p>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="px-3 py-2 bg-white/10 hover:bg-[#FF5500] text-white font-mono text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0"
            >
              <FaBolt className="text-[10px]" />
              <span>Auto Fill</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
