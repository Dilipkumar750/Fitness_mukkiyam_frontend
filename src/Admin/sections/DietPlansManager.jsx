import { useCallback, useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';

const EMPTY_MEAL = () => ({
  time: '8:30 AM',
  slot: 'Breakfast',
  items: '',
  calories: '350 kcal',
  notes: '',
});

const EMPTY_FORM = {
  title: '',
  goal: 'Sustainable Fat Loss',
  coachName: 'Coach Ananya Sharma',
  dailyCalories: 1650,
  protein: '95g',
  carbs: '175g',
  fats: '52g',
  waterTarget: '3.0 Liters / day',
  guidelinesText: '',
  meals: [EMPTY_MEAL()],
};

export default function DietPlansManager({ onNotify, onDataChanged }) {
  const [diets, setDiets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadDiets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getDietPlans();
      setDiets(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load diet plans', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getDietPlans()
      .then((res) => {
        if (active) setDiets(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load diet plans', 'error');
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

  const openEdit = (diet) => {
    setEditingId(diet.id);
    setForm({
      title: diet.title || '',
      goal: diet.goal || '',
      coachName: diet.coachName || '',
      dailyCalories: diet.dailyCalories || 1650,
      protein: diet.macros?.protein || '95g',
      carbs: diet.macros?.carbs || '175g',
      fats: diet.macros?.fats || '52g',
      waterTarget: diet.waterTarget || '3.0 Liters / day',
      guidelinesText: (diet.guidelines || []).join('\n'),
      meals: Array.isArray(diet.meals) && diet.meals.length > 0 ? diet.meals : [EMPTY_MEAL()],
    });
    setModalOpen(true);
  };

  const updateMeal = (idx, field, val) => {
    setForm((prev) => {
      const next = [...prev.meals];
      next[idx] = { ...next[idx], [field]: val };
      return { ...prev, meals: next };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title,
      goal: form.goal,
      coachName: form.coachName,
      dailyCalories: Number(form.dailyCalories) || 1650,
      macros: { protein: form.protein, carbs: form.carbs, fats: form.fats },
      waterTarget: form.waterTarget,
      guidelines: form.guidelinesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      meals: form.meals,
    };

    try {
      if (editingId) {
        await api.updateDietPlan(editingId, payload);
        onNotify('Diet plan updated.');
      } else {
        await api.createDietPlan(payload);
        onNotify('Diet plan created.');
      }
      setModalOpen(false);
      await loadDiets();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Could not save diet plan', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (diet) => {
    if (!window.confirm(`Delete diet plan "${diet.title}"?`)) return;
    try {
      await api.deleteDietPlan(diet.id);
      onNotify(`Deleted "${diet.title}".`);
      await loadDiets();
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
            08 / PERSONALIZED NUTRITION
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Diet Plans Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Create Indian home-food diet templates with calorie/macro targets to assign to members.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Create Diet Plan</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading diet plans...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {diets.map((diet) => (
            <article
              key={diet.id}
              className="bg-[#0E0E0E] border border-white/15 flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#FF5500] font-bold">{diet.goal}</span>
                  <span className="text-neutral-300">{diet.dailyCalories} kcal / day</span>
                </div>
                <h2 className="font-display text-3xl font-extrabold text-white">{diet.title}</h2>
                <div className="grid grid-cols-3 gap-2 font-mono text-xs bg-[#141414] border border-white/10 p-3">
                  <div>Protein: {diet.macros?.protein}</div>
                  <div>Carbs: {diet.macros?.carbs}</div>
                  <div>Fats: {diet.macros?.fats}</div>
                </div>
                <p className="font-mono text-xs text-neutral-400">
                  {(diet.meals || []).length} Daily Meals · Water: {diet.waterTarget}
                </p>
              </div>

              <div className="px-6 py-4 border-t border-white/15 bg-[#141414] flex items-center justify-between">
                <span className="font-mono text-xs text-neutral-400">{diet.coachName}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(diet)}
                    className="px-3.5 py-2 bg-white/10 hover:bg-[#FF5500] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <FaEdit />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(diet)}
                    className="px-3.5 py-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs font-semibold inline-flex items-center gap-1.5"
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
        title={editingId ? 'Edit Diet Plan' : 'Create Diet Plan'}
        subtitle="Diet & Nutrition Builder"
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">DIET TITLE *</label>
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

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div>
              <label className="block font-mono text-[10px] text-neutral-400 mb-1">CALORIES</label>
              <input
                type="number"
                value={form.dailyCalories}
                onChange={(e) => setForm({ ...form, dailyCalories: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-neutral-400 mb-1">PROTEIN</label>
              <input
                type="text"
                value={form.protein}
                onChange={(e) => setForm({ ...form, protein: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-neutral-400 mb-1">CARBS</label>
              <input
                type="text"
                value={form.carbs}
                onChange={(e) => setForm({ ...form, carbs: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-neutral-400 mb-1">FATS</label>
              <input
                type="text"
                value={form.fats}
                onChange={(e) => setForm({ ...form, fats: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-[10px] text-neutral-400 mb-1">WATER</label>
              <input
                type="text"
                value={form.waterTarget}
                onChange={(e) => setForm({ ...form, waterTarget: e.target.value })}
                className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">
              GUIDELINES (ONE PER LINE)
            </label>
            <textarea
              rows="2"
              value={form.guidelinesText}
              onChange={(e) => setForm({ ...form, guidelinesText: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#141414] border border-white/15 text-xs font-mono text-white"
            />
          </div>

          <div className="space-y-3 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#FF5500]">DAILY MEAL SLOTS</span>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, meals: [...prev.meals, EMPTY_MEAL()] }))
                }
                className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5500] text-xs font-semibold"
              >
                + Add Meal
              </button>
            </div>

            {form.meals.map((meal, idx) => (
              <div
                key={idx}
                className="p-3 bg-[#141414] border border-white/15 space-y-2"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <input
                    type="text"
                    placeholder="8:30 AM"
                    value={meal.time}
                    onChange={(e) => updateMeal(idx, 'time', e.target.value)}
                    className="sm:col-span-2 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs font-mono text-white"
                  />
                  <input
                    type="text"
                    placeholder="Breakfast"
                    value={meal.slot}
                    onChange={(e) => updateMeal(idx, 'slot', e.target.value)}
                    className="sm:col-span-3 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Meal items..."
                    value={meal.items}
                    onChange={(e) => updateMeal(idx, 'items', e.target.value)}
                    className="sm:col-span-5 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="350 kcal"
                    value={meal.calories}
                    onChange={(e) => updateMeal(idx, 'calories', e.target.value)}
                    className="sm:col-span-2 px-2.5 py-2 bg-[#070707] border border-white/15 text-xs font-mono text-white"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Coach notes (optional)..."
                    value={meal.notes || ''}
                    onChange={(e) => updateMeal(idx, 'notes', e.target.value)}
                    className="flex-1 px-2.5 py-1.5 bg-[#070707] border border-white/15 text-xs text-white"
                  />
                  {form.meals.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          meals: prev.meals.filter((_, i) => i !== idx),
                        }))
                      }
                      className="px-2.5 py-1.5 text-xs text-red-400 hover:text-red-300 border border-red-500/30"
                    >
                      Remove
                    </button>
                  )}
                </div>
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
              {saving ? 'Saving...' : editingId ? 'Save Diet Plan' : 'Create Diet Plan'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
