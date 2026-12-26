import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSearch, FaCheck } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';
import ImageWithFallback from '../../Components/ImageWithFallback';

const CATEGORY_OPTIONS = [
  { id: 'burn', label: 'Fat Loss & HIIT' },
  { id: 'strength', label: 'Strength & Core' },
  { id: 'yoga', label: 'Yoga & Mobility' },
  { id: 'cardio', label: 'Zumba & Aerobics' },
];

const IMAGE_PRESETS = [
  { label: 'HIIT & Strength', path: '/src/assets/images/program_hiit_strength_1796481094490.jpg' },
  { label: 'Yoga & Calm', path: '/src/assets/images/program_yoga_calm_1796481094565.jpg' },
  { label: 'Zumba Cardio', path: '/src/assets/images/program_zumba_cardio_1796481097347.jpg' },
  { label: 'Transformation', path: '/src/assets/images/transformation_coaching_1796481097682.jpg' },
  { label: 'Hero Live Workout', path: '/src/assets/images/hero_live_workout_1796481094833.jpg' },
];

const EMPTY_FORM = {
  title: '',
  headline: '',
  category: 'burn',
  intensity: 'High',
  duration: '45 Mins',
  image: IMAGE_PRESETS[0].path,
  desc: '',
  featuresText: '',
  isActive: true,
};

export default function ProgramsManager({ onNotify, onDataChanged }) {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadPrograms = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getPrograms({ includeInactive: 'true' });
      setPrograms(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load programs', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getPrograms({ includeInactive: 'true' })
      .then((res) => {
        if (active) setPrograms(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load programs', 'error');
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

  const openEdit = (prog) => {
    setEditingId(prog.id);
    setForm({
      title: prog.title || '',
      headline: prog.headline || '',
      category: prog.category || 'burn',
      intensity: prog.intensity || 'Moderate',
      duration: prog.duration || '45 Mins',
      image: prog.image || IMAGE_PRESETS[0].path,
      desc: prog.desc || '',
      featuresText: (prog.features || []).join('\n'),
      isActive: prog.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title,
      headline: form.headline,
      category: form.category,
      intensity: form.intensity,
      duration: form.duration,
      image: form.image,
      desc: form.desc,
      features: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      isActive: form.isActive,
    };

    try {
      if (editingId) {
        await api.updateProgram(editingId, payload);
        onNotify('Program updated successfully.');
      } else {
        await api.createProgram(payload);
        onNotify('Program created successfully.');
      }
      setModalOpen(false);
      await loadPrograms();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Could not save program', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (prog) => {
    if (!window.confirm(`Delete program "${prog.title}"?`)) return;
    try {
      await api.deleteProgram(prog.id);
      onNotify(`Deleted "${prog.title}".`);
      await loadPrograms();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const visible = programs.filter((p) => {
    if (filter !== 'all' && p.category !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.title?.toLowerCase().includes(q) ||
        p.headline?.toLowerCase().includes(q) ||
        p.desc?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">01 / STUDIO TRACKS</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Programs Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Add, edit, or toggle live workout programs displayed on /programs.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Add Program</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap border border-white/15 bg-[#0E0E0E]">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2.5 text-xs font-semibold transition-colors ${
              filter === 'all' ? 'bg-[#FF5A00] text-white' : 'text-neutral-300 hover:text-white'
            }`}
          >
            All ({programs.length})
          </button>
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2.5 text-xs font-semibold transition-colors ${
                filter === cat.id ? 'bg-[#FF5A00] text-white' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search programs..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#0E0E0E] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FF5A00]"
          />
        </div>
      </div>

      {/* Programs Grid */}
      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading programs...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#0E0E0E]">
          {visible.map((prog) => (
            <article
              key={prog.id}
              className="flex flex-col justify-between border-b border-white/15 bg-[#0E0E0E]"
            >
              <div>
                <div className="aspect-[16/9] bg-[#141414] border-b border-white/15 overflow-hidden relative">
                  <ImageWithFallback
                    src={prog.image}
                    alt={prog.title}
                    fallbackTitle={prog.title}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 font-mono text-[10px] uppercase px-2.5 py-1 font-bold ${
                      prog.isActive === false
                        ? 'bg-neutral-900/90 text-neutral-400 border border-white/20'
                        : 'bg-[#FF5A00] text-white'
                    }`}
                  >
                    {prog.isActive === false ? 'Hidden' : 'Active'}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400">
                    <span className="text-[#FF5A00] font-semibold uppercase">{prog.category}</span>
                    <span>
                      {prog.duration} · {prog.intensity}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-white leading-tight">
                    {prog.title}
                  </h2>
                  <p className="text-xs font-semibold text-neutral-300">{prog.headline}</p>
                  <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                    {prog.desc}
                  </p>
                  <ul className="space-y-1 pt-2 border-t border-white/10 text-xs text-neutral-300">
                    {(prog.features || []).slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <FaCheck className="text-[#FF5A00] text-[10px] shrink-0" />
                        <span className="truncate">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-white/15 bg-[#141414] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(prog)}
                  className="px-3.5 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <FaEdit />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(prog)}
                  className="px-3.5 py-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <FaTrash />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Program' : 'Create New Program'}
        subtitle="Programs CMS"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">
                PROGRAM TITLE *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Weight Loss Program"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">
                CARD HEADLINE *
              </label>
              <input
                type="text"
                required
                value={form.headline}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
                placeholder="e.g. Exercises Focused on Fat Loss"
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
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">DURATION</label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="45 Mins"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1.5">INTENSITY</label>
              <input
                type="text"
                value={form.intensity}
                onChange={(e) => setForm({ ...form, intensity: e.target.value })}
                placeholder="High"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1.5">
              IMAGE URL OR PRESET
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/src/assets/images/..."
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white focus:outline-none focus:border-[#FF5A00]"
              />
              <select
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FF5A00]"
              >
                {IMAGE_PRESETS.map((img) => (
                  <option key={img.path} value={img.path}>
                    Preset: {img.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1.5">
              DESCRIPTION *
            </label>
            <textarea
              rows="3"
              required
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
            />
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1.5">
              KEY FEATURES (ONE PER LINE)
            </label>
            <textarea
              rows="4"
              value={form.featuresText}
              onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
              placeholder={'Tabata & Interval Conditioning\nEPOC Afterburn Metabolism'}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white focus:outline-none focus:border-[#FF5A00]"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs text-neutral-200 cursor-pointer">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="accent-[#FF5A00] w-4 h-4"
            />
            <span>Visible on public Programs page</span>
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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Program'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
