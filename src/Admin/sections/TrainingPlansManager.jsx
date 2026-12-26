import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaLayerGroup, FaClock } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';
import ImageWithFallback from '../../Components/ImageWithFallback';

const EMPTY_PHASE = () => ({
  week: 'Week 1',
  focus: '',
  target: '',
  workRest: { Beginner: '30s / 30s', Intermediate: '40s / 20s', Advanced: '50s / 10s' },
});

const EMPTY_BLOCK = () => ({
  time: '00–10 min',
  block: '',
  detail: '',
});

const EMPTY_FORM = {
  code: 'PLAN 05',
  title: '',
  subtitle: '',
  goal: '',
  duration: '4 Weeks',
  frequency: '5 Days / Week',
  sessionLength: '45 Mins',
  equipment: 'Exercise Mat Only',
  calories: '350–450 kcal / session',
  coachLead: 'Coach Karthik R.',
  image: '/src/assets/images/program_hiit_strength_1796481094490.jpg',
  recommendedBatchesText: '7:00 AM Power Yoga, 6:00 PM Calisthenics',
  phases: [EMPTY_PHASE()],
  sampleBlocks: [EMPTY_BLOCK()],
};

export default function TrainingPlansManager({ onNotify, onDataChanged }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadPlans = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getTrainingPlans();
      setPlans(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load training plans', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getTrainingPlans()
      .then((res) => {
        if (active) setPlans(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load training plans', 'error');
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
      code: `PLAN ${String(plans.length + 1).padStart(2, '0')}`,
    });
    setModalOpen(true);
  };

  const openEdit = (plan) => {
    setEditingId(plan.id);
    setForm({
      code: plan.code || '',
      title: plan.title || '',
      subtitle: plan.subtitle || '',
      goal: plan.goal || '',
      duration: plan.duration || '',
      frequency: plan.frequency || '',
      sessionLength: plan.sessionLength || '',
      equipment: plan.equipment || '',
      calories: plan.calories || '',
      coachLead: plan.coachLead || '',
      image: plan.image || '/src/assets/images/program_hiit_strength_1796481094490.jpg',
      recommendedBatchesText: (plan.recommendedBatches || []).join(', '),
      phases:
        Array.isArray(plan.phases) && plan.phases.length > 0
          ? plan.phases.map((p) => ({
              ...p,
              workRest: {
                Beginner: p.workRest?.Beginner || '30s / 30s',
                Intermediate: p.workRest?.Intermediate || '40s / 20s',
                Advanced: p.workRest?.Advanced || '50s / 10s',
              },
            }))
          : [EMPTY_PHASE()],
      sampleBlocks:
        Array.isArray(plan.sampleBlocks) && plan.sampleBlocks.length > 0
          ? plan.sampleBlocks
          : [EMPTY_BLOCK()],
    });
    setModalOpen(true);
  };

  const updatePhase = (idx, field, value) => {
    setForm((prev) => {
      const next = [...prev.phases];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, phases: next };
    });
  };

  const updatePhaseWorkRest = (idx, level, value) => {
    setForm((prev) => {
      const next = [...prev.phases];
      next[idx] = {
        ...next[idx],
        workRest: { ...next[idx].workRest, [level]: value },
      };
      return { ...prev, phases: next };
    });
  };

  const updateBlock = (idx, field, value) => {
    setForm((prev) => {
      const next = [...prev.sampleBlocks];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, sampleBlocks: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      code: form.code,
      title: form.title,
      subtitle: form.subtitle,
      goal: form.goal,
      duration: form.duration,
      frequency: form.frequency,
      sessionLength: form.sessionLength,
      equipment: form.equipment,
      calories: form.calories,
      coachLead: form.coachLead,
      image: form.image,
      recommendedBatches: form.recommendedBatchesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      phases: form.phases,
      sampleBlocks: form.sampleBlocks,
    };

    try {
      if (editingId) {
        await api.updateTrainingPlan(editingId, payload);
        onNotify('Training plan updated.');
      } else {
        await api.createTrainingPlan(payload);
        onNotify('Training plan created.');
      }
      setModalOpen(false);
      await loadPlans();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Failed to save training plan', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (plan) => {
    if (!window.confirm(`Delete training plan "${plan.title}"?`)) return;
    try {
      await api.deleteTrainingPlan(plan.id);
      onNotify(`Deleted "${plan.title}".`);
      await loadPlans();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">
            03 / PERIODIZED BLUEPRINTS
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Training Plans Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Edit multi-week progression phases, intensity scaling, and session breakdowns for /training-plans.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Add Training Plan</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading training plans...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className="bg-[#0E0E0E] border border-white/15 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/8] bg-[#141414] border-b border-white/15 overflow-hidden">
                  <ImageWithFallback
                    src={plan.image}
                    alt={plan.title}
                    fallbackTitle={plan.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-[#FF5A00]">{plan.code}</span>
                    <span className="text-neutral-400">
                      {plan.duration} · {plan.frequency}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-3xl font-extrabold text-white leading-tight">
                      {plan.title}
                    </h2>
                    <p className="text-xs text-neutral-400 mt-1">{plan.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs font-mono">
                    <div className="text-neutral-300 flex items-center gap-2">
                      <FaLayerGroup className="text-[#FF5A00]" />
                      <span>{(plan.phases || []).length} Weekly Phases</span>
                    </div>
                    <div className="text-neutral-300 flex items-center gap-2">
                      <FaClock className="text-[#FF5A00]" />
                      <span>
                        {plan.sessionLength} · {plan.calories}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-400">
                    <span className="font-mono text-neutral-500">COACHES:</span> {plan.coachLead}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/15 bg-[#141414] flex items-center justify-between">
                <span className="font-mono text-[11px] text-neutral-400">{plan.goal}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(plan)}
                    className="px-3.5 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <FaEdit />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(plan)}
                    className="px-3.5 py-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <FaTrash />
                    <span>Delete</span>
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
        title={editingId ? 'Edit Training Plan' : 'Create Training Plan'}
        subtitle="Training Plans CMS"
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Core Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">PLAN CODE</label>
              <input
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-mono text-xs text-neutral-300 mb-1">TITLE *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. 8-Week Metabolic Fat Blast"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">GOAL *</label>
              <input
                type="text"
                required
                value={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
                placeholder="e.g. Fat Loss & Conditioning"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">COACH LEAD</label>
              <input
                type="text"
                value={form.coachLead}
                onChange={(e) => setForm({ ...form, coachLead: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">SUBTITLE</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5A00]"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">DURATION</label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">CADENCE</label>
              <input
                type="text"
                value={form.frequency}
                onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">SESSION</label>
              <input
                type="text"
                value={form.sessionLength}
                onChange={(e) => setForm({ ...form, sessionLength: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">CALORIES</label>
              <input
                type="text"
                value={form.calories}
                onChange={(e) => setForm({ ...form, calories: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">EQUIPMENT</label>
              <input
                type="text"
                value={form.equipment}
                onChange={(e) => setForm({ ...form, equipment: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">IMAGE URL</label>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">
              RECOMMENDED BATCHES (COMMA SEPARATED)
            </label>
            <input
              type="text"
              value={form.recommendedBatchesText}
              onChange={(e) => setForm({ ...form, recommendedBatchesText: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
            />
          </div>

          {/* Weekly Phases Builder */}
          <div className="space-y-3 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FF5A00]">
                PROGRESSIVE WEEKLY PHASES
              </span>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, phases: [...prev.phases, EMPTY_PHASE()] }))
                }
                className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5A00] text-xs font-semibold text-white"
              >
                + Add Phase
              </button>
            </div>

            {form.phases.map((phase, idx) => (
              <div key={idx} className="p-4 bg-[#141414] border border-white/15 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-neutral-400">PHASE #{idx + 1}</span>
                  {form.phases.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          phases: prev.phases.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Week 1"
                    value={phase.week}
                    onChange={(e) => updatePhase(idx, 'week', e.target.value)}
                    className="px-3 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Phase Focus"
                    value={phase.focus}
                    onChange={(e) => updatePhase(idx, 'focus', e.target.value)}
                    className="sm:col-span-2 px-3 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Target outcome..."
                  value={phase.target}
                  onChange={(e) => updatePhase(idx, 'target', e.target.value)}
                  className="w-full px-3 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                />
                <div className="grid grid-cols-3 gap-2">
                  {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                    <div key={lvl}>
                      <label className="block font-mono text-[10px] text-neutral-500 mb-1">
                        {lvl.toUpperCase()}
                      </label>
                      <input
                        type="text"
                        value={phase.workRest?.[lvl] || ''}
                        onChange={(e) => updatePhaseWorkRest(idx, lvl, e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-[#070707] border border-white/15 text-xs font-mono text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sample Session Blocks */}
          <div className="space-y-3 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FF5A00]">
                SESSION ARCHITECTURE BLOCKS
              </span>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    sampleBlocks: [...prev.sampleBlocks, EMPTY_BLOCK()],
                  }))
                }
                className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5A00] text-xs font-semibold text-white"
              >
                + Add Block
              </button>
            </div>

            {form.sampleBlocks.map((blk, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-[#141414] border border-white/15 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
              >
                <input
                  type="text"
                  placeholder="00–08 min"
                  value={blk.time}
                  onChange={(e) => updateBlock(idx, 'time', e.target.value)}
                  className="sm:col-span-3 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs font-mono text-white"
                />
                <input
                  type="text"
                  placeholder="Block title"
                  value={blk.block}
                  onChange={(e) => updateBlock(idx, 'block', e.target.value)}
                  className="sm:col-span-4 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                />
                <input
                  type="text"
                  placeholder="Drill details"
                  value={blk.detail}
                  onChange={(e) => updateBlock(idx, 'detail', e.target.value)}
                  className="sm:col-span-4 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                />
                {form.sampleBlocks.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        sampleBlocks: prev.sampleBlocks.filter((_, i) => i !== idx),
                      }))
                    }
                    className="sm:col-span-1 text-xs text-red-400 hover:text-red-300 text-right"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Training Plan'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
