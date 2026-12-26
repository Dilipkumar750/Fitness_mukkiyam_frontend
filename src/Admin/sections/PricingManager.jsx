import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaCheck } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';

const PRICING_TABS = [
  { id: 'all', label: 'All Plans' },
  { id: 'workout', label: 'Workout Plans' },
  { id: 'transformation', label: 'Workout + Diet Plans' },
  { id: 'personal', label: '1-on-1 Elite' },
  { id: 'family', label: 'Family Fitness' },
];

const EMPTY_FORM = {
  category: 'workout',
  name: '',
  duration: '',
  price: '₹',
  originalPrice: '₹',
  monthlyBreakdown: '',
  note: '',
  inverted: false,
  order: 1,
  featuresText: '',
};

export default function PricingManager({ onNotify, onDataChanged }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadPricing = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getPricing();
      setPlans(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load pricing plans', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getPricing()
      .then((res) => {
        if (active) setPlans(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load pricing plans', 'error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onNotify]);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: tab === 'all' ? 'workout' : tab,
      order: plans.length + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (plan) => {
    setEditingId(plan.id);
    setForm({
      category: plan.category || 'workout',
      name: plan.name || '',
      duration: plan.duration || '',
      price: plan.price || '',
      originalPrice: plan.originalPrice || '',
      monthlyBreakdown: plan.monthlyBreakdown || '',
      note: plan.note || '',
      inverted: Boolean(plan.inverted),
      order: plan.order || 1,
      featuresText: (plan.features || []).join('\n'),
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      category: form.category,
      name: form.name,
      duration: form.duration,
      price: form.price,
      originalPrice: form.originalPrice,
      monthlyBreakdown: form.monthlyBreakdown,
      note: form.note,
      inverted: form.inverted,
      order: Number(form.order) || 1,
      features: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await api.updatePricing(editingId, payload);
        onNotify('Pricing plan updated.');
      } else {
        await api.createPricing(payload);
        onNotify('Pricing plan created.');
      }
      setModalOpen(false);
      await loadPricing();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Failed to save pricing plan', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (plan) => {
    if (!window.confirm(`Delete pricing tier "${plan.name}"?`)) return;
    try {
      await api.deletePricing(plan.id);
      onNotify(`Deleted "${plan.name}".`);
      await loadPricing();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const visible = tab === 'all' ? plans : plans.filter((p) => p.category === tab);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">02 / MEMBERSHIP TIERS</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Pricing Plans Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Control Workout, Transformation (Diet + Workout), and Family pricing cards live on /pricing.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Add Pricing Plan</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="inline-flex flex-wrap border border-white/15 bg-[#0E0E0E]">
        {PRICING_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2.5 text-xs font-semibold transition-colors ${
              tab === t.id ? 'bg-[#FF5A00] text-white' : 'text-neutral-300 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading pricing tiers...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#0E0E0E]">
          {visible.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 flex flex-col justify-between space-y-6 border-b border-white/15 ${
                plan.inverted ? 'bg-white text-[#070707]' : 'bg-[#0E0E0E] text-white'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold text-[#FF5A00]">{plan.name}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] uppercase border ${
                      plan.inverted
                        ? 'border-black/20 text-[#070707] font-bold'
                        : 'border-white/20 text-neutral-300'
                    }`}
                  >
                    {plan.category}
                  </span>
                </div>

                <div>
                  <p className={`text-xs font-semibold ${plan.inverted ? 'text-neutral-600' : 'text-neutral-300'}`}>
                    {plan.duration} {plan.note ? `· ${plan.note}` : ''}
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-display text-4xl font-extrabold tabular-nums">
                      {plan.price}
                    </span>
                    {plan.originalPrice && (
                      <span className="text-xs text-neutral-500 line-through tabular-nums">
                        {plan.originalPrice}
                      </span>
                    )}
                  </div>
                  {plan.monthlyBreakdown && (
                    <p className="font-mono text-xs text-[#FF5A00] font-semibold mt-1">
                      {plan.monthlyBreakdown}
                    </p>
                  )}
                </div>

                <ul
                  className={`space-y-2 text-xs border-t pt-3 ${
                    plan.inverted ? 'border-black/15 text-neutral-800' : 'border-white/15 text-neutral-300'
                  }`}
                >
                  {(plan.features || []).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <FaCheck className="text-[#FF5A00] mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`pt-4 border-t flex items-center justify-end gap-2 ${
                  plan.inverted ? 'border-black/15' : 'border-white/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openEdit(plan)}
                  className={`px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    plan.inverted
                      ? 'bg-[#070707] text-white hover:bg-[#FF5A00]'
                      : 'bg-white/10 text-white hover:bg-[#FF5A00]'
                  }`}
                >
                  <FaEdit />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(plan)}
                  className="px-3.5 py-2 bg-red-500/15 hover:bg-red-600 text-red-500 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <FaTrash />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Pricing Tier' : 'Create Pricing Tier'}
        subtitle="Pricing CMS"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">CATEGORY</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              >
                <option value="workout">Workout Plans</option>
                <option value="transformation">Workout + Diet Plans</option>
                <option value="personal">1-on-1 Elite (Daily Monitoring)</option>
                <option value="family">Family Fitness</option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">PLAN NAME *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. PRO"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">DISPLAY ORDER</label>
              <input
                type="number"
                min="1"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">DURATION *</label>
              <input
                type="text"
                required
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="e.g. 6 Months"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">BADGE NOTE</label>
              <input
                type="text"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="e.g. Most Popular"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">PRICE *</label>
              <input
                type="text"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="₹8,799"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">
                ORIGINAL PRICE
              </label>
              <input
                type="text"
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                placeholder="₹9,999 (optional)"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">
                MONTHLY BREAKDOWN
              </label>
              <input
                type="text"
                value={form.monthlyBreakdown}
                onChange={(e) => setForm({ ...form, monthlyBreakdown: e.target.value })}
                placeholder="Only ₹1,467 / month"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1.5">
              INCLUDED FEATURES (ONE PER LINE)
            </label>
            <textarea
              rows="5"
              value={form.featuresText}
              onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
              placeholder={'Unlimited Live Classes\n20 Days Pause Facility\nComplete Content Library'}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white focus:outline-none focus:border-[#FF5A00]"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs text-neutral-200 cursor-pointer">
            <input
              type="checkbox"
              checked={form.inverted}
              onChange={(e) => setForm({ ...form, inverted: e.target.checked })}
              className="accent-[#FF5A00] w-4 h-4"
            />
            <span>Highlight as Featured / Inverted White Card</span>
          </label>

          <div className="pt-4 border-t border-white/15 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 border border-white/20 text-xs font-bold text-neutral-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Pricing Plan'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
