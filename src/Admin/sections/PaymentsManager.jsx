import { useEffect, useState } from 'react';
import { FaRupeeSign, FaCheckCircle, FaExclamationTriangle, FaUsers } from 'react-icons/fa';
import { api } from '../../services/api';

export default function PaymentsManager({ onNotify }) {
  const [payload, setPayload] = useState({ payments: [], summary: {} });
  const [loading, setLoading] = useState(true);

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

  const { payments = [], summary = {} } = payload;

  return (
    <div className="space-y-6">
      <div className="border-b border-white/15 pb-6">
        <p className="font-mono text-xs font-semibold text-[#FF5500]">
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
          <div className="flex items-center justify-between text-[#FF5500]">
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
          <div className="flex items-center justify-between text-[#FF5500]">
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
                <p className="font-mono text-xs font-bold text-[#FF5500]">{row.packageName}</p>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {payments.map((pay) => (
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
