import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaVideo } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';

const EMPTY_EXERCISE = () => ({
  name: '',
  sets: '3',
  reps: '12 reps',
  rest: '45s',
  instructions: '',
  image: '/src/assets/images/program_hiit_strength_1796481094490.jpg',
  videoUrl: '',
});

const EMPTY_DAY = () => ({
  day: 'Monday',
  title: '',
  focus: '',
  duration: '45 Mins',
  exercises: [EMPTY_EXERCISE()],
});

const EMPTY_FORM = {
  title: '',
  level: 'Beginner–Intermediate',
  goal: '',
  durationWeeks: 8,
  coachName: 'Coach Ananya Sharma',
  description: '',
  schedule: [EMPTY_DAY()],
};

export default function WorkoutPlansManager({ onNotify, onDataChanged }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadPlans = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getWorkoutPlans();
      setPlans(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load workout plans', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getWorkoutPlans()
      .then((res) => {
        if (active) setPlans(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load workout plans', 'error');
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

  const openEdit = (plan) => {
    setEditingId(plan.id);
    setForm({
      title: plan.title || '',
      level: plan.level || 'Beginner–Intermediate',
      goal: plan.goal || '',
      durationWeeks: plan.durationWeeks || 8,
      coachName: plan.coachName || '',
      description: plan.description || '',
      schedule:
        Array.isArray(plan.schedule) && plan.schedule.length > 0
          ? plan.schedule
          : [EMPTY_DAY()],
    });
    setModalOpen(true);
  };

  const updateDay = (dIdx, field, val) => {
    setForm((prev) => {
      const next = [...prev.schedule];
      next[dIdx] = { ...next[dIdx], [field]: val };
      return { ...prev, schedule: next };
    });
  };

  const updateExercise = (dIdx, eIdx, field, val) => {
    setForm((prev) => {
      const next = [...prev.schedule];
      const exercises = [...(next[dIdx].exercises || [])];
      exercises[eIdx] = { ...exercises[eIdx], [field]: val };
      next[dIdx] = { ...next[dIdx], exercises };
      return { ...prev, schedule: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await api.updateWorkoutPlan(editingId, form);
        onNotify('Workout plan updated.');
      } else {
        await api.createWorkoutPlan(form);
        onNotify('Workout plan created.');
      }
      setModalOpen(false);
      await loadPlans();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Could not save workout plan', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (plan) => {
    if (!window.confirm(`Delete workout plan "${plan.title}"?`)) return;
    try {
      await api.deleteWorkoutPlan(plan.id);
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
          <p className="font-mono text-xs font-semibold text-[#FF5500]">
            07 / MEMBER EXERCISE LIBRARIES
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Workout Plans Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Create daily/weekly workout schedules with exercise instructions, images, and video links to assign to members.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Create Workout Plan</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading workout plans...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {plans.map((plan) => {
            const totalExercises = (plan.schedule || []).reduce(
              (sum, d) => sum + (d.exercises?.length || 0),
              0
            );
            return (
              <article
                key={plan.id}
                className="bg-[#0E0E0E] border border-white/15 flex flex-col justify-between"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#FF5500] font-bold">{plan.level}</span>
                    <span className="text-neutral-400">{plan.durationWeeks} Weeks</span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold text-white">{plan.title}</h2>
                  <p className="text-xs text-neutral-400">{plan.description}</p>

                  <div className="pt-2 border-t border-white/10 flex flex-wrap gap-4 font-mono text-xs text-neutral-300">
                    <span>{(plan.schedule || []).length} Scheduled Days</span>
                    <span className="inline-flex items-center gap-1.5 text-[#FF5500]">
                      <FaVideo />
                      <span>{totalExercises} Exercises w/ Video</span>
                    </span>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/15 bg-[#141414] flex items-center justify-between">
                  <span className="font-mono text-xs text-neutral-400">{plan.coachName}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(plan)}
                      className="px-3.5 py-2 bg-white/10 hover:bg-[#FF5500] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <FaEdit />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(plan)}
                      className="px-3.5 py-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Workout Plan' : 'Create Workout Plan'}
        subtitle="Workout & Exercise Builder"
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">PLAN TITLE *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">GOAL *</label>
              <input
                type="text"
                required
                value={form.goal}
                onChange={(e) => setForm({ ...form, goal: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">LEVEL</label>
              <input
                type="text"
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">WEEKS</label>
              <input
                type="number"
                min="1"
                value={form.durationWeeks}
                onChange={(e) => setForm({ ...form, durationWeeks: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] text-neutral-400 mb-1">COACH</label>
              <input
                type="text"
                value={form.coachName}
                onChange={(e) => setForm({ ...form, coachName: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">DESCRIPTION</label>
            <textarea
              rows="2"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#141414] border border-white/15 text-xs text-white"
            />
          </div>

          <div className="space-y-4 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FF5500]">
                DAILY SCHEDULE &amp; EXERCISES
              </span>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, schedule: [...prev.schedule, EMPTY_DAY()] }))
                }
                className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5500] text-xs font-semibold"
              >
                + Add Day
              </button>
            </div>

            {form.schedule.map((dayObj, dIdx) => (
              <div key={dIdx} className="p-4 bg-[#141414] border border-white/15 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-neutral-400">
                    DAY #{dIdx + 1}
                  </span>
                  {form.schedule.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          schedule: prev.schedule.filter((_, i) => i !== dIdx),
                        }))
                      }
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Remove Day
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  <input
                    type="text"
                    placeholder="Monday"
                    value={dayObj.day}
                    onChange={(e) => updateDay(dIdx, 'day', e.target.value)}
                    className="px-2.5 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Session Title"
                    value={dayObj.title}
                    onChange={(e) => updateDay(dIdx, 'title', e.target.value)}
                    className="sm:col-span-2 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="45 Mins"
                    value={dayObj.duration}
                    onChange={(e) => updateDay(dIdx, 'duration', e.target.value)}
                    className="px-2.5 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                </div>

                {(dayObj.exercises || []).map((ex, eIdx) => (
                  <div key={eIdx} className="p-3 bg-[#0B0B0B] border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-neutral-500">
                        EXERCISE #{eIdx + 1}
                      </span>
                      {(dayObj.exercises || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextEx = (dayObj.exercises || []).filter((_, i) => i !== eIdx);
                            updateDay(dIdx, 'exercises', nextEx);
                          }}
                          className="text-[11px] text-red-400 hover:text-red-300"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                      <input
                        type="text"
                        placeholder="Exercise Name"
                        value={ex.name}
                        onChange={(e) => updateExercise(dIdx, eIdx, 'name', e.target.value)}
                        className="sm:col-span-2 px-2.5 py-1.5 bg-[#141414] border border-white/15 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Sets x Reps"
                        value={ex.reps}
                        onChange={(e) => updateExercise(dIdx, eIdx, 'reps', e.target.value)}
                        className="px-2.5 py-1.5 bg-[#141414] border border-white/15 text-xs text-white"
                      />
                      <input
                        type="text"
                        placeholder="Rest (45s)"
                        value={ex.rest}
                        onChange={(e) => updateExercise(dIdx, eIdx, 'rest', e.target.value)}
                        className="px-2.5 py-1.5 bg-[#141414] border border-white/15 text-xs text-white"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Image URL (/src/assets/images/...)"
                        value={ex.image}
                        onChange={(e) => updateExercise(dIdx, eIdx, 'image', e.target.value)}
                        className="px-2.5 py-1.5 bg-[#141414] border border-white/15 text-xs font-mono text-white"
                      />
                      <input
                        type="text"
                        placeholder="Video URL (https://youtube.com/...)"
                        value={ex.videoUrl}
                        onChange={(e) => updateExercise(dIdx, eIdx, 'videoUrl', e.target.value)}
                        className="px-2.5 py-1.5 bg-[#141414] border border-white/15 text-xs font-mono text-white"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Form instructions..."
                      value={ex.instructions}
                      onChange={(e) => updateExercise(dIdx, eIdx, 'instructions', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-[#141414] border border-white/15 text-xs text-white"
                    />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    const nextEx = [...(dayObj.exercises || []), EMPTY_EXERCISE()];
                    updateDay(dIdx, 'exercises', nextEx);
                  }}
                  className="px-3 py-1 bg-white/10 hover:bg-[#FF5500] text-[11px] font-semibold"
                >
                  + Add Exercise to {dayObj.day}
                </button>
              </div>
            ))}
          </div>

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
              className="px-6 py-2.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white text-xs font-bold"
            >
              {saving ? 'Saving...' : editingId ? 'Save Workout Plan' : 'Create Workout Plan'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
