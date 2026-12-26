import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaStar, FaEye, FaEyeSlash } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';

const CATEGORIES = ['Fat Loss & Nutrition', 'Yoga & Mobility', 'Strength & Stamina'];

const EMPTY_FORM = {
  name: '',
  city: '',
  category: 'Fat Loss & Nutrition',
  outcome: '',
  time: 'Just now',
  rating: 5,
  text: '',
  status: 'published',
  featured: false,
};

export default function ReviewsManager({ onNotify, onDataChanged }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getReviews({ includeHidden: 'true' });
      setReviews(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load reviews', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getReviews({ includeHidden: 'true' })
      .then((res) => {
        if (active) setReviews(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load reviews', 'error');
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
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (rev) => {
    setEditingId(rev.id);
    setForm({
      name: rev.name || '',
      city: rev.city || '',
      category: rev.category || 'Fat Loss & Nutrition',
      outcome: rev.outcome || '',
      time: rev.time || 'Just now',
      rating: rev.rating || 5,
      text: rev.text || '',
      status: rev.status === 'hidden' ? 'hidden' : 'published',
      featured: Boolean(rev.featured),
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await api.updateReview(editingId, form);
        onNotify('Review updated.');
      } else {
        await api.createReview(form);
        onNotify('Review added.');
      }
      setModalOpen(false);
      await loadReviews();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Could not save review', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (rev) => {
    const nextStatus = rev.status === 'hidden' ? 'published' : 'hidden';
    try {
      await api.updateReview(rev.id, { status: nextStatus });
      onNotify(`Review ${nextStatus === 'published' ? 'published' : 'hidden'}.`);
      await loadReviews();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Failed to update status', 'error');
    }
  };

  const handleDelete = async (rev) => {
    if (!window.confirm(`Delete review by "${rev.name}"?`)) return;
    try {
      await api.deleteReview(rev.id);
      onNotify('Review deleted.');
      await loadReviews();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const visible = reviews.filter((r) => {
    if (statusFilter === 'published') return r.status !== 'hidden';
    if (statusFilter === 'hidden') return r.status === 'hidden';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">04 / MEMBER PROOF</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Reviews Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Moderate member reviews submitted on /reviews, feature top stories, or add verified Google reviews.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Add Review</span>
        </button>
      </div>

      <div className="inline-flex border border-white/15 bg-[#0E0E0E]">
        {[
          { id: 'all', label: `All (${reviews.length})` },
          {
            id: 'published',
            label: `Published (${reviews.filter((r) => r.status !== 'hidden').length})`,
          },
          {
            id: 'hidden',
            label: `Hidden (${reviews.filter((r) => r.status === 'hidden').length})`,
          },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setStatusFilter(item.id)}
            className={`px-4 py-2.5 text-xs font-semibold transition-colors ${
              statusFilter === item.id
                ? 'bg-[#FF5A00] text-white'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading reviews...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#0E0E0E]">
          {visible.map((rev) => (
            <article
              key={rev.id}
              className="p-6 flex flex-col justify-between space-y-5 border-b border-white/15"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-[#FF5A00] text-xs gap-0.5">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    {rev.featured && (
                      <span className="px-2 py-0.5 bg-[#FF5A00]/20 text-[#FF5A00] border border-[#FF5A00]/40 uppercase">
                        Featured
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 border uppercase ${
                        rev.status === 'hidden'
                          ? 'border-neutral-600 text-neutral-400'
                          : 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                      }`}
                    >
                      {rev.status === 'hidden' ? 'Hidden' : 'Published'}
                    </span>
                  </div>
                </div>

                <p className="font-mono text-[11px] text-[#FF5A00]">{rev.category}</p>
                <p className="text-sm text-neutral-200 leading-relaxed">&ldquo;{rev.text}&rdquo;</p>
                <p className="font-mono text-xs text-neutral-400">Result: {rev.outcome}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <div className="text-xs">
                  <span className="font-bold text-white block">{rev.name}</span>
                  <span className="font-mono text-[11px] text-neutral-500">
                    {rev.city} · {rev.time}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleStatus(rev)}
                    title={rev.status === 'hidden' ? 'Publish review' : 'Hide review'}
                    className="p-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs transition-colors"
                  >
                    {rev.status === 'hidden' ? <FaEye /> : <FaEyeSlash />}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(rev)}
                    title="Edit review"
                    className="p-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs transition-colors"
                  >
                    <FaEdit />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(rev)}
                    title="Delete review"
                    className="p-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs transition-colors"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Review' : 'Add Member Review'}
        subtitle="Reviews CMS"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">
                MEMBER NAME *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">CITY *</label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">CATEGORY</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">RATING</label>
              <select
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">TIME LABEL</label>
              <input
                type="text"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                placeholder="e.g. 2 weeks ago"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1.5">
              OUTCOME / MILESTONE
            </label>
            <input
              type="text"
              value={form.outcome}
              onChange={(e) => setForm({ ...form, outcome: e.target.value })}
              placeholder="e.g. Lost 6 kg in 60 days"
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1.5">
              REVIEW QUOTE *
            </label>
            <textarea
              rows="4"
              required
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="inline-flex items-center gap-2 text-xs text-neutral-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.status === 'published'}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.checked ? 'published' : 'hidden' })
                }
                className="accent-[#FF5A00] w-4 h-4"
              />
              <span>Published on website</span>
            </label>

            <label className="inline-flex items-center gap-2 text-xs text-neutral-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="accent-[#FF5A00] w-4 h-4"
              />
              <span>Feature on Home Page</span>
            </label>
          </div>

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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Review'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
