import { useCallback, useEffect, useState } from 'react';
import {
  FaRupeeSign,
  FaCheckCircle,
  FaExclamationTriangle,
  FaUsers,
  FaSearch,
  FaTrash,
} from 'react-icons/fa';
import { api } from '../../services/api';

export default function PaymentsManager({ onNotify }) {
  const [payload, setPayload] = useState({ payments: [], summary: {} });
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const loadPayments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getAllPaymentsAdmin();
      if (res.data) setPayload(res.data);
    } catch (err) {
      onNotify(err.message || 'Failed to load payment records', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getAllPaymentsAdmin()
      .then((res) => {
        if (active && res.data) setPayload(res.data);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load payment records', 'error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onNotify]);

  const handleDeletePayment = async (pay) => {
    if (!window.confirm(`Delete payment record "${pay.orderId}"?`)) return;
    try {
      await api.deletePaymentAdmin(pay.id);
      onNotify('Payment record deleted.');
      loadPayments();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const { payments = [], summary = {} } = payload;

  const visiblePayments = payments.filter((p) => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.memberName?.toLowerCase().includes(q) ||
        p.memberEmail?.toLowerCase().includes(q) ||
        p.orderId?.toLowerCase().includes(q) ||
        p.packageName?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="border-b border-white/15 pb-6">
        <p className="font-mono text-xs font-semibold text-[#FF5A00]">
          09 / GATEWAY TRANSACTIONS &amp; REPORTS
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
          Payments &amp; Revenue Reports
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 mt-1">
          Verified Razorpay one-time package transactions, failed attempts, and membership conversion reports.
        </p>
      </div>

      {/* Report KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#0E0E0E]">
        <div className="p-6 space-y-1">
          <div className="flex items-center justify-between text-[#FF5A00]">
            <span className="font-mono text-xs text-neutral-400">VERIFIED REVENUE</span>
            <FaRupeeSign />
          </div>
          <p className="font-display text-4xl font-extrabold text-white tabular-nums">
            ₹{(summary.totalRevenue || 0).toLocaleString('en-IN')}
          </p>
          <p className="font-mono text-[11px] text-neutral-400">One-time package payments</p>
        </div>

        <div className="p-6 space-y-1">
          <div className="flex items-center justify-between text-emerald-400">
            <span className="font-mono text-xs text-neutral-400">PAID ORDERS</span>
            <FaCheckCircle />
          </div>
          <p className="font-display text-4xl font-extrabold text-white tabular-nums">
            {summary.paidCount ?? 0}
          </p>
          <p className="font-mono text-[11px] text-neutral-400">HMAC signature verified</p>
        </div>

        <div className="p-6 space-y-1">
          <div className="flex items-center justify-between text-red-400">
            <span className="font-mono text-xs text-neutral-400">FAILED / PENDING</span>
            <FaExclamationTriangle />
          </div>
          <p className="font-display text-4xl font-extrabold text-white tabular-nums">
            {summary.failedCount ?? 0} / {summary.pendingCount ?? 0}
          </p>
          <p className="font-mono text-[11px] text-neutral-400">Declined or incomplete</p>
        </div>

        <div className="p-6 space-y-1">
          <div className="flex items-center justify-between text-[#FF5A00]">
            <span className="font-mono text-xs text-neutral-400">ACTIVE MEMBERS</span>
            <FaUsers />
          </div>
          <p className="font-display text-4xl font-extrabold text-white tabular-nums">
            {summary.activeMemberships ?? 0} / {summary.totalMembers ?? 0}
          </p>
          <p className="font-mono text-[11px] text-neutral-400">
            {summary.expiredMemberships ?? 0} expired
          </p>
        </div>
      </div>

      {/* Package Revenue Breakdown */}
      {(summary.revenueByPackage || []).length > 0 && (
        <div className="bg-[#0E0E0E] border border-white/15 p-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">Package Revenue Breakdown</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {summary.revenueByPackage.map((row) => (
              <div key={row.packageName} className="p-4 bg-[#141414] border border-white/15">
                <p className="font-mono text-xs font-bold text-[#FF5A00]">{row.packageName}</p>
                <p className="font-display text-3xl font-extrabold text-white mt-1 tabular-nums">
                  ₹{row.revenue.toLocaleString('en-IN')}
                </p>
                <p className="font-mono text-[11px] text-neutral-400 mt-0.5">
                  {row.count} verified purchase(s)
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex flex-wrap border border-white/15 bg-[#0E0E0E]">
          {['all', 'paid', 'failed', 'pending'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2.5 text-xs font-semibold uppercase transition-colors ${
                statusFilter === st
                  ? 'bg-[#FF5A00] text-white'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search member, order ID..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#0E0E0E] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FF5A00]"
          />
        </div>
      </div>

      {/* Full Transaction Log */}
      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading transactions...
        </div>
      ) : (
        <div className="bg-[#0E0E0E] border border-white/15 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#141414] border-b border-white/15 font-mono text-[11px] text-neutral-400 uppercase">
              <tr>
                <th className="py-3.5 px-5">Date</th>
                <th className="py-3.5 px-5">Member</th>
                <th className="py-3.5 px-5">Package</th>
                <th className="py-3.5 px-5">Order / Payment ID</th>
                <th className="py-3.5 px-5">Method</th>
                <th className="py-3.5 px-5">Amount</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {visiblePayments.map((pay) => (
                <tr key={pay.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-5 font-mono text-xs text-neutral-300 whitespace-nowrap">
                    {new Date(pay.paidAt || pay.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="font-semibold text-white">{pay.memberName}</div>
                    <div className="font-mono text-[11px] text-neutral-400">{pay.memberEmail}</div>
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-white">{pay.packageName}</td>
                  <td className="py-3.5 px-5 font-mono text-[11px] text-neutral-400">
                    <div>{pay.orderId}</div>
                    {pay.paymentId && <div>{pay.paymentId}</div>}
                  </td>
                  <td className="py-3.5 px-5 text-neutral-300">{pay.method}</td>
                  <td className="py-3.5 px-5 font-mono font-bold text-white">₹{pay.amount}</td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`px-2.5 py-0.5 border font-mono text-[10px] uppercase font-bold ${
                        pay.status === 'paid'
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                          : pay.status === 'failed'
                            ? 'bg-red-500/15 text-red-400 border-red-500/30'
                            : 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30'
                      }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeletePayment(pay)}
                      className="p-2 text-neutral-500 hover:text-red-400 transition-colors"
                      title="Delete transaction"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
              {visiblePayments.length === 0 && (
                <tr>
                  <td colSpan="8" className="py-8 text-center text-xs text-neutral-500">
                    No matching payment transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
