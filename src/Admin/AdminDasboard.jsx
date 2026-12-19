import { useCallback, useEffect, useState } from 'react';
import {
  FaDumbbell,
  FaTags,
  FaClipboardList,
  FaStar,
  FaNewspaper,
  FaPhoneAlt,
  FaArrowRight,
  FaSyncAlt,
  FaTrash,
  FaUsers,
  FaUserShield,
  FaRupeeSign,
  FaRunning,
} from 'react-icons/fa';
import { api } from '../services/api';

const INQUIRY_STATUS_STYLES = {
  new: 'bg-[#FF5500]/20 text-[#FF5500] border-[#FF5500]/40',
  contacted: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  enrolled: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
};

export default function AdminDashboard({ adminUser, onNavigate, onNotify, onDashboardData }) {
  const isSuperAdmin = Boolean(adminUser?.isSuperAdmin || adminUser?.role === 'admin');
  const allowedPermissions = Array.isArray(adminUser?.permissions) ? adminUser.permissions : [];
  const hasAccess = (tabId) => {
    if (!tabId) return false;
    if (isSuperAdmin) return true;
    if (tabId === 'users') return false;
    return allowedPermissions.includes(tabId);
  };
  const [stats, setStats] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = useCallback(async () => {
    const [dashRes, inqRes] = await Promise.all([api.getDashboard(), api.getInquiries()]);
    return { dashRes, inqRes };
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { dashRes, inqRes } = await fetchDashboard();
      setStats(dashRes.data);
      setInquiries(inqRes.data || []);
      if (onDashboardData) onDashboardData(dashRes.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard overview.');
    } finally {
      setLoading(false);
    }
  }, [fetchDashboard, onDashboardData]);

  useEffect(() => {
    let active = true;
    fetchDashboard()
      .then(({ dashRes, inqRes }) => {
        if (!active) return;
        setStats(dashRes.data);
        setInquiries(inqRes.data || []);
        if (onDashboardData) onDashboardData(dashRes.data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load dashboard overview.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchDashboard, onDashboardData]);

  const handleInquiryStatus = async (id, nextStatus) => {
    try {
      await api.updateInquiryStatus(id, nextStatus);
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status: nextStatus } : inq)));
      if (onNotify) onNotify(`Inquiry marked as ${nextStatus}.`);
      loadDashboard();
    } catch (err) {
      if (onNotify) onNotify(err.message || 'Failed to update inquiry', 'error');
    }
  };

  const handleDeleteInquiry = async (id) => {
    try {
      await api.deleteInquiry(id);
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      if (onNotify) onNotify('Inquiry removed.');
      loadDashboard();
    } catch (err) {
      if (onNotify) onNotify(err.message || 'Failed to delete inquiry', 'error');
    }
  };

  const counts = stats?.counts || {};
  const kpiCards = [
    ...(isSuperAdmin
      ? [
          {
            label: 'Staff Users',
            value: counts.users ?? '—',
            sub: `${counts.enabledUsers ?? 0} enabled logins`,
            icon: FaUserShield,
            tab: 'users',
          },
        ]
      : []),
    {
      label: 'Members',
      value: counts.members ?? '—',
      sub: `${counts.activeMembers ?? 0} active memberships`,
      icon: FaUsers,
      tab: 'members',
    },
    {
      label: 'Verified Revenue',
      value: counts.totalRevenue !== undefined ? `₹${counts.totalRevenue.toLocaleString('en-IN')}` : '—',
      sub: `${counts.paidPayments ?? 0} paid transactions`,
      icon: FaRupeeSign,
      tab: 'payments',
    },
    {
      label: 'Workout & Diet Plans',
      value:
        counts.workoutPlans !== undefined
          ? `${counts.workoutPlans} / ${counts.dietPlans ?? 0}`
          : '—',
      sub: 'Personalized workout / diet templates',
      icon: FaRunning,
      tab: 'workout-plans',
    },
    {
      label: 'Programs',
      value: counts.programs ?? '—',
      sub: `${counts.activePrograms ?? 0} active tracks`,
      icon: FaDumbbell,
      tab: 'programs',
    },
    {
      label: 'Pricing Plans',
      value: counts.pricing ?? '—',
      sub: 'Workout, Diet & Family',
      icon: FaTags,
      tab: 'pricing',
    },
    {
      label: 'Training Plans',
      value: counts.trainingPlans ?? '—',
      sub: 'Multi-week blueprints',
      icon: FaClipboardList,
      tab: 'training-plans',
    },
    {
      label: 'Member Reviews',
      value: counts.reviews ?? '—',
      sub: `Avg ${counts.averageRating ?? '5.0'} ★ rating`,
      icon: FaStar,
      tab: 'reviews',
    },
    {
      label: 'Blog Articles',
      value: counts.blogs ?? '—',
      sub: `${counts.publishedBlogs ?? 0} published guides`,
      icon: FaNewspaper,
      tab: 'blogs',
    },
    {
      label: 'Callback Inquiries',
      value: counts.inquiries ?? '—',
      sub: `${counts.newInquiries ?? 0} pending callback`,
      icon: FaPhoneAlt,
      tab: null,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5500]">
            00 / STUDIO OVERVIEW
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1.5">
            Real-time control across Programs, Pricing, Training Plans, Reviews, Blogs, and Callback Leads.
          </p>
        </div>

        <button
          type="button"
          onClick={loadDashboard}
          disabled={loading}
          className="px-4 py-2.5 bg-[#141414] hover:bg-[#FF5500] border border-white/15 text-xs font-mono font-semibold text-white inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaSyncAlt className={loading ? 'animate-spin' : ''} />
          <span>{loading ? 'Refreshing...' : 'Refresh Metrics'}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium">
          {error}
        </div>
      )}

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#0E0E0E]">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="p-6 border-b border-white/15 flex items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors"
            >
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] font-semibold text-neutral-400 uppercase">
                  {card.label}
                </p>
                <p className="font-display text-5xl font-extrabold text-white tabular-nums leading-none">
                  {card.value}
                </p>
                <p className="font-mono text-xs text-neutral-400 pt-1">{card.sub}</p>
                {card.tab && hasAccess(card.tab) && (
                  <button
                    type="button"
                    onClick={() => onNavigate(card.tab)}
                    className="pt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5500] hover:text-white transition-colors"
                  >
                    <span>Manage {card.label}</span>
                    <FaArrowRight className="text-[10px]" />
                  </button>
                )}
              </div>

              <div className="w-11 h-11 bg-[#FF5500]/15 border border-[#FF5500]/30 text-[#FF5500] flex items-center justify-center text-lg shrink-0">
                <Icon />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Bar */}
      <div className="bg-[#111111] border border-white/15 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5500]">QUICK STUDIO ACTIONS</p>
          <p className="text-sm text-neutral-300 mt-0.5">
            Jump straight into any CMS section to publish updates to the live website.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {[
            { id: 'users', label: '+ User Creation' },
            { id: 'members', label: '+ Members' },
            { id: 'batches', label: '+ Live Batches' },
            { id: 'workout-plans', label: '+ Workout Plans' },
            { id: 'diet-plans', label: '+ Diet Plans' },
            { id: 'payments', label: 'Payments' },
            { id: 'programs', label: '+ Programs' },
            { id: 'pricing', label: '+ Pricing' },
            { id: 'training-plans', label: '+ Training Plans' },
            { id: 'reviews', label: '+ Reviews' },
            { id: 'blogs', label: '+ Blogs' },
          ]
            .filter((btn) => hasAccess(btn.id))
            .map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => onNavigate(btn.id)}
              className="px-4 py-2.5 bg-[#070707] hover:bg-[#FF5500] border border-white/20 text-xs font-bold text-white transition-colors"
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Reviews & Recent Blogs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Reviews */}
        <div className="lg:col-span-6 bg-[#0E0E0E] border border-white/15 flex flex-col">
          <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between bg-[#141414]">
            <h2 className="font-display text-2xl font-bold text-white">Latest Member Reviews</h2>
            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="font-mono text-xs text-[#FF5500] hover:text-white transition-colors"
            >
              VIEW ALL →
            </button>
          </div>
          <div className="divide-y divide-white/10">
            {(stats?.recentReviews || []).map((rev) => (
              <div key={rev.id} className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-white">
                    {rev.name}{' '}
                    <span className="font-mono font-normal text-neutral-400">· {rev.city}</span>
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 border border-white/15 text-[#FF5500]">
                    {rev.rating} ★ · {rev.status === 'hidden' ? 'Hidden' : 'Published'}
                  </span>
                </div>
                <p className="text-xs text-neutral-300 line-clamp-2">&ldquo;{rev.text}&rdquo;</p>
              </div>
            ))}
            {!loading && (!stats?.recentReviews || stats.recentReviews.length === 0) && (
              <p className="p-6 text-xs text-neutral-500">No reviews recorded yet.</p>
            )}
          </div>
        </div>

        {/* Recent Blogs */}
        <div className="lg:col-span-6 bg-[#0E0E0E] border border-white/15 flex flex-col">
          <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between bg-[#141414]">
            <h2 className="font-display text-2xl font-bold text-white">Latest Journal Articles</h2>
            <button
              type="button"
              onClick={() => onNavigate('blogs')}
              className="font-mono text-xs text-[#FF5500] hover:text-white transition-colors"
            >
              MANAGE BLOGS →
            </button>
          </div>
          <div className="divide-y divide-white/10">
            {(stats?.recentBlogs || []).map((blog) => (
              <div key={blog.id} className="p-5 flex items-start justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="font-mono text-[11px] text-[#FF5500] font-semibold">
                    {blog.category} · {blog.date}
                  </p>
                  <h3 className="text-sm font-bold text-white truncate">{blog.title}</h3>
                  <p className="font-mono text-[11px] text-neutral-400">{blog.author}</p>
                </div>
                <span
                  className={`font-mono text-[10px] uppercase px-2 py-1 border shrink-0 ${
                    blog.status === 'draft'
                      ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/10'
                      : 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                  }`}
                >
                  {blog.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Callback Inquiries Table */}
      <div className="bg-[#0E0E0E] border border-white/15">
        <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between bg-[#141414]">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Callback &amp; Trial Inquiries
            </h2>
            <p className="text-xs text-neutral-400">
              Submitted from the Home callback desk and Contact page.
            </p>
          </div>
          <span className="font-mono text-xs text-neutral-400 tabular-nums">
            {inquiries.length} TOTAL
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#111111] border-b border-white/15 font-mono text-[11px] text-neutral-400 uppercase">
              <tr>
                <th className="py-3.5 px-5">Lead</th>
                <th className="py-3.5 px-5">Phone / Email</th>
                <th className="py-3.5 px-5">Goal / Program</th>
                <th className="py-3.5 px-5">Message</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {inquiries.map((inq) => (
                <tr key={inq.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-5 font-semibold text-white whitespace-nowrap">
                    {inq.name}
                  </td>
                  <td className="py-3.5 px-5 font-mono text-xs text-neutral-300">
                    <div>{inq.phone}</div>
                    {inq.email && <div className="text-neutral-500">{inq.email}</div>}
                  </td>
                  <td className="py-3.5 px-5 text-neutral-300">{inq.program}</td>
                  <td className="py-3.5 px-5 text-neutral-400 max-w-xs truncate">
                    {inq.message || '—'}
                  </td>
                  <td className="py-3.5 px-5">
                    <select
                      value={inq.status || 'new'}
                      onChange={(e) => handleInquiryStatus(inq.id, e.target.value)}
                      className={`px-2.5 py-1 text-xs font-mono font-semibold border bg-[#070707] focus:outline-none ${
                        INQUIRY_STATUS_STYLES[inq.status] || INQUIRY_STATUS_STYLES.new
                      }`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="enrolled">Enrolled</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteInquiry(inq.id)}
                      className="p-2 text-neutral-400 hover:text-red-400 transition-colors"
                      title="Delete inquiry"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
              {inquiries.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-xs text-neutral-500">
                    No inquiries yet. Submissions from Contact or Home callback form appear here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
