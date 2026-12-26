import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaVideo } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';

const CATEGORIES = [
  { id: 'hiit', label: 'HIIT & Fat Burn' },
  { id: 'yoga', label: 'Yoga & Mobility' },
  { id: 'strength', label: 'Strength & Pilates' },
  { id: 'zumba', label: 'Zumba & Dance' },
];

const EMPTY_FORM = {
  batch: '',
  period: 'morning',
  time: '7:00 AM – 8:00 AM',
  name: '',
  category: 'hiit',
  coach: 'Coach Mamta B.',
  intensity: 'Moderate',
  level: 'All Levels',
  meetingLink: 'https://zoom.us/j/918637488702',
  isActive: true,
  order: 1,
};

export default function BatchesManager({ onNotify, onDataChanged }) {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [periodFilter, setPeriodFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadBatches = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getBatches({ includeInactive: 'true' });
      setBatches(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load live batches', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getBatches({ includeInactive: 'true' })
      .then((res) => {
        if (active) setBatches(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load live batches', 'error');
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
      batch: `Batch #${batches.length + 1}`,
      order: batches.length + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (b) => {
    setEditingId(b.id);
    setForm({
      batch: b.batch || '',
      period: b.period || 'morning',
      time: b.time || '',
      name: b.name || '',
      category: b.category || 'hiit',
      coach: b.coach || '',
      intensity: b.intensity || '',
      level: b.level || '',
      meetingLink: b.meetingLink || '',
      isActive: b.isActive !== false,
      order: b.order || 1,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await api.updateBatch(editingId, form);
        onNotify('Live batch updated.');
      } else {
        await api.createBatch(form);
        onNotify('Live batch created.');
      }
      setModalOpen(false);
      await loadBatches();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Could not save batch', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (b) => {
    if (!window.confirm(`Delete live batch "${b.name}" (${b.time})?`)) return;
    try {
      await api.deleteBatch(b.id);
      onNotify(`Deleted "${b.name}".`);
      await loadBatches();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const visible =
    periodFilter === 'all' ? batches : batches.filter((b) => b.period === periodFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">
            11 / LIVE STUDIO SCHEDULE &amp; ZOOM ROOMS
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Live Batches Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Manage daily morning &amp; evening live class timings, assigned coaches, and member Zoom
            meeting links.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Add Live Batch</span>
        </button>
      </div>

      <div className="inline-flex border border-white/15 bg-[#0E0E0E]">
        {[
          { id: 'all', label: `All Batches (${batches.length})` },
          { id: 'morning', label: 'Morning Slots' },
          { id: 'evening', label: 'Evening Slots' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setPeriodFilter(t.id)}
            className={`px-4 py-2.5 text-xs font-semibold transition-colors ${
              periodFilter === t.id
                ? 'bg-[#FF5A00] text-white'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading live batches...
        </div>
      ) : (
        <div className="bg-[#0E0E0E] border border-white/15 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#141414] border-b border-white/15 font-mono text-[11px] text-neutral-400 uppercase">
              <tr>
                <th className="py-3.5 px-5">Batch / Time</th>
                <th className="py-3.5 px-5">Session &amp; Coach</th>
                <th className="py-3.5 px-5">Level / Intensity</th>
                <th className="py-3.5 px-5">Zoom Room</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {visible.map((b) => (
                <tr key={b.id} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-5">
                    <span className="font-mono text-xs font-bold text-[#FF5A00] block">
                      {b.time}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-400 uppercase">
                      {b.batch} · {b.period}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-white">{b.name}</div>
                    <div className="text-xs text-neutral-400">{b.coach}</div>
                  </td>
                  <td className="py-3.5 px-5 text-xs text-neutral-300">
                    <div>{b.level}</div>
                    <div className="font-mono text-[11px] text-neutral-500">{b.intensity}</div>
                  </td>
                  <td className="py-3.5 px-5 font-mono text-[11px] text-neutral-400">
                    {b.meetingLink ? (
                      <a
                        href={b.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#FF5A00] hover:underline"
                      >
                        <FaVideo />
                        <span>Room Link</span>
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`px-2 py-0.5 border font-mono text-[10px] uppercase ${
                        b.isActive === false
                          ? 'border-neutral-600 text-neutral-400'
                          : 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
                      }`}
                    >
                      {b.isActive === false ? 'Hidden' : 'Active'}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openEdit(b)}
                      className="px-3 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <FaEdit />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(b)}
                      className="p-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs"
                      title="Delete batch"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Live Batch' : 'Add Live Batch'}
        subtitle="Schedule CMS"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">BATCH LABEL</label>
              <input
                type="text"
                value={form.batch}
                onChange={(e) => setForm({ ...form, batch: e.target.value })}
                placeholder="Batch #12"
                className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">PERIOD</label>
              <select
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              >
                <option value="morning">Morning</option>
                <option value="evening">Evening</option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">TIME SLOT *</label>
              <input
                type="text"
                required
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                placeholder="7:00 AM – 8:00 AM"
                className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">CLASS NAME *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">CATEGORY</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">COACH</label>
              <input
                type="text"
                value={form.coach}
                onChange={(e) => setForm({ ...form, coach: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">INTENSITY</label>
              <input
                type="text"
                value={form.intensity}
                onChange={(e) => setForm({ ...form, intensity: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">LEVEL</label>
              <input
                type="text"
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">
              ZOOM / LIVE MEETING LINK (VISIBLE TO ACTIVE MEMBERS)
            </label>
            <input
              type="url"
              value={form.meetingLink}
              onChange={(e) => setForm({ ...form, meetingLink: e.target.value })}
              placeholder="https://zoom.us/j/..."
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-neutral-200 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="accent-[#FF5A00] w-4 h-4"
            />
            <span>Active on public Schedule and Member Portal</span>
          </label>

          <div className="pt-4 border-t border-white/15 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 border border-white/20 text-xs font-bold text-neutral-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Batch'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
