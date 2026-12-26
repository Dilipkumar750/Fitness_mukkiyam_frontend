import { useCallback, useEffect, useState } from 'react';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaChartLine,
  FaCheck,
  FaSyncAlt,
} from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';

const STATUS_BADGES = {
  active: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  pending: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  expired: 'bg-red-500/15 text-red-400 border-red-500/30',
  paused: 'bg-neutral-500/20 text-neutral-300 border-neutral-500/40',
};

const EMPTY_CREATE = {
  name: '',
  email: '',
  phone: '',
  city: '',
  fitnessGoal: 'Fat Loss & Conditioning',
  assignedTrainer: 'Coach Ananya Sharma',
  packageId: '',
  membershipStatus: 'active',
  password: '',
};

export default function MembersManager({ onNotify, onDataChanged }) {
  const [members, setMembers] = useState([]);
  const [pricing, setPricing] = useState([]);
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [dietPlans, setDietPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [createOpen, setCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState(EMPTY_CREATE);

  const [editMember, setEditMember] = useState(null);
  const [editForm, setEditForm] = useState(null);

  const [progressDetail, setProgressDetail] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, pRes, wRes, dRes] = await Promise.all([
        api.getAdminMembers(),
        api.getPricing(),
        api.getWorkoutPlans(),
        api.getDietPlans(),
      ]);
      setMembers(mRes.data || []);
      setPricing(pRes.data || []);
      setWorkoutPlans(wRes.data || []);
      setDietPlans(dRes.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load members', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.getAdminMembers(),
      api.getPricing(),
      api.getWorkoutPlans(),
      api.getDietPlans(),
    ])
      .then(([mRes, pRes, wRes, dRes]) => {
        if (!active) return;
        setMembers(mRes.data || []);
        setPricing(pRes.data || []);
        setWorkoutPlans(wRes.data || []);
        setDietPlans(dRes.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load members', 'error');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onNotify]);

  const openManage = (m) => {
    setEditMember(m);
    setEditForm({
      name: m.name || '',
      phone: m.phone || '',
      city: m.city || '',
      fitnessGoal: m.fitnessGoal || '',
      assignedTrainer: m.assignedTrainer || '',
      assignedWorkoutPlanIds: [...(m.assignedWorkoutPlanIds || [])],
      assignedDietPlanIds: [...(m.assignedDietPlanIds || [])],
      packageId: m.membership?.packageId || '',
      membershipStatus: m.membership?.status || 'pending',
      extendDays: 0,
    });
  };

  const openProgress = async (m) => {
    try {
      const res = await api.getAdminMemberDetail(m.id);
      setProgressDetail(res.data);
    } catch (err) {
      onNotify(err.message || 'Failed to load member progress', 'error');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createAdminMember(createForm);
      onNotify('Member account created.');
      setCreateOpen(false);
      setCreateForm(EMPTY_CREATE);
      await loadAll();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Failed to create member', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveManage = async (e) => {
    e.preventDefault();
    if (!editMember || !editForm) return;
    setSaving(true);
    try {
      await api.updateAdminMember(editMember.id, {
        name: editForm.name,
        phone: editForm.phone,
        city: editForm.city,
        fitnessGoal: editForm.fitnessGoal,
        assignedTrainer: editForm.assignedTrainer,
        assignedWorkoutPlanIds: editForm.assignedWorkoutPlanIds,
        assignedDietPlanIds: editForm.assignedDietPlanIds,
        membership: {
          packageId: editForm.packageId || null,
          status: editForm.membershipStatus,
          ...(Number(editForm.extendDays) > 0 ? { extendDays: Number(editForm.extendDays) } : {}),
        },
      });
      onNotify(`Updated ${editForm.name}'s membership & assigned plans.`);
      setEditMember(null);
      await loadAll();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Update failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (m) => {
    if (!window.confirm(`Delete member "${m.name}"?`)) return;
    try {
      await api.deleteAdminMember(m.id);
      onNotify(`Deleted "${m.name}".`);
      await loadAll();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const toggleAssignment = (field, id) => {
    setEditForm((prev) => {
      const list = prev[field] || [];
      return {
        ...prev,
        [field]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
      };
    });
  };

  const visible = members.filter((m) => {
    const status = m.membership?.status || 'pending';
    if (statusFilter !== 'all' && status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        m.name?.toLowerCase().includes(q) ||
        m.email?.toLowerCase().includes(q) ||
        m.phone?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">
            06 / MEMBER DIRECTORY &amp; ASSIGNMENTS
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            Members Manager
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Manage membership status, duration, assign workout &amp; diet plans, and monitor progress.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={loadAll}
            disabled={loading}
            className="px-4 py-3 bg-[#141414] hover:border-[#FF5A00] border border-white/15 text-xs font-mono text-neutral-300 inline-flex items-center gap-1.5 transition-colors"
          >
            <FaSyncAlt className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
          >
            <FaPlus />
            <span>Add Member</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap border border-white/15 bg-[#0E0E0E]">
          {['all', 'active', 'pending', 'expired', 'paused'].map((st) => (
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
            placeholder="Search name, email, phone..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#0E0E0E] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FF5A00]"
          />
        </div>
      </div>

      {/* Members Table */}
      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading members...
        </div>
      ) : (
        <div className="bg-[#0E0E0E] border border-white/15 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#141414] border-b border-white/15 font-mono text-[11px] text-neutral-400 uppercase">
              <tr>
                <th className="py-3.5 px-5">Member</th>
                <th className="py-3.5 px-5">Package &amp; Expiry</th>
                <th className="py-3.5 px-5">Assigned Plans</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {visible.map((m) => {
                const mem = m.membership || {};
                return (
                  <tr key={m.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-5">
                      <div className="font-bold text-white">{m.name}</div>
                      <div className="font-mono text-[11px] text-neutral-400">{m.email}</div>
                      <div className="font-mono text-[11px] text-neutral-500">{m.phone}</div>
                    </td>
                    <td className="py-4 px-5">
                      <div className="font-semibold text-white">
                        {mem.packageName || 'No Package'}
                      </div>
                      <div className="font-mono text-[11px] text-neutral-400">
                        {mem.endDate
                          ? `Exp: ${new Date(mem.endDate).toLocaleDateString()} (${mem.daysRemaining}d left)`
                          : 'Not activated'}
                      </div>
                    </td>
                    <td className="py-4 px-5 font-mono text-xs text-neutral-300">
                      <div>{(m.assignedWorkoutPlanIds || []).length} Workout Plan(s)</div>
                      <div className="text-neutral-500">
                        {(m.assignedDietPlanIds || []).length} Diet Plan(s)
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`px-2.5 py-1 border font-mono text-[10px] uppercase font-bold ${
                          STATUS_BADGES[mem.status] || STATUS_BADGES.pending
                        }`}
                      >
                        {mem.status || 'pending'}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openProgress(m)}
                        title="Monitor Fitness Progress"
                        className="px-3 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <FaChartLine />
                        <span>Progress</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openManage(m)}
                        title="Manage Membership & Assign Plans"
                        className="px-3 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <FaEdit />
                        <span>Manage</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(m)}
                        title="Delete Member"
                        className="p-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Create Member Modal */}
      <AdminModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Add New Member"
        subtitle="Member Onboarding"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={createForm.name}
              onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
              className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
            <input
              type="email"
              required
              placeholder="Email *"
              value={createForm.email}
              onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
              className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="tel"
              required
              placeholder="Phone *"
              value={createForm.phone}
              onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
              className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
            <input
              type="text"
              placeholder="City"
              value={createForm.city}
              onChange={(e) => setCreateForm({ ...createForm, city: e.target.value })}
              className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              value={createForm.packageId}
              onChange={(e) => setCreateForm({ ...createForm, packageId: e.target.value })}
              className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            >
              <option value="">No Package Yet</option>
              {pricing.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.price})
                </option>
              ))}
            </select>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Set Password (min 6 chars) *"
              value={createForm.password}
              onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
              className="px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="px-5 py-2.5 border border-white/20 text-xs font-bold text-neutral-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold"
            >
              {saving ? 'Creating...' : 'Create Member'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Manage Member & Assign Workout/Diet Plans Modal */}
      <AdminModal
        isOpen={Boolean(editMember)}
        onClose={() => setEditMember(null)}
        title={editMember ? `Manage: ${editMember.name}` : 'Manage Member'}
        subtitle="Membership & Plan Assignment"
        maxWidth="max-w-4xl"
      >
        {editForm && (
          <form onSubmit={handleSaveManage} className="space-y-6">
            {editMember && (
              <div className="p-3.5 bg-[#141414] border border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="text-neutral-300">
                  Start:{' '}
                  <strong className="text-white">
                    {editMember.membership?.startDate
                      ? new Date(editMember.membership.startDate).toLocaleDateString()
                      : '—'}
                  </strong>
                </span>
                <span className="text-neutral-300">
                  Expiry:{' '}
                  <strong className="text-[#FF5A00]">
                    {editMember.membership?.endDate
                      ? new Date(editMember.membership.endDate).toLocaleDateString()
                      : 'Not set'}
                  </strong>
                </span>
                <span className="text-neutral-300">
                  Remaining: <strong className="text-white">{editMember.membership?.daysRemaining ?? 0} days</strong>
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-mono text-[11px] text-neutral-400 mb-1">STATUS</label>
                <select
                  value={editForm.membershipStatus}
                  onChange={(e) => setEditForm({ ...editForm, membershipStatus: e.target.value })}
                  className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                >
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="paused">Paused</option>
                  <option value="expired">Expired</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                  TRAINING PACKAGE
                </label>
                <select
                  value={editForm.packageId}
                  onChange={(e) => setEditForm({ ...editForm, packageId: e.target.value })}
                  className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                >
                  <option value="">None</option>
                  {pricing.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.duration})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                  EXTEND DURATION (DAYS)
                </label>
                <input
                  type="number"
                  min="0"
                  value={editForm.extendDays}
                  onChange={(e) => setEditForm({ ...editForm, extendDays: e.target.value })}
                  placeholder="e.g. 30"
                  className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                  ASSIGNED COACH
                </label>
                <input
                  type="text"
                  value={editForm.assignedTrainer}
                  onChange={(e) => setEditForm({ ...editForm, assignedTrainer: e.target.value })}
                  className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                  FITNESS GOAL
                </label>
                <input
                  type="text"
                  value={editForm.fitnessGoal}
                  onChange={(e) => setEditForm({ ...editForm, fitnessGoal: e.target.value })}
                  className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                />
              </div>
            </div>

            {/* Assign Workout Plans */}
            <div className="border-t border-white/15 pt-4 space-y-2.5">
              <p className="font-mono text-xs font-bold text-[#FF5A00]">ASSIGN WORKOUT PLANS</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {workoutPlans.map((wp) => {
                  const checked = editForm.assignedWorkoutPlanIds.includes(wp.id);
                  return (
                    <button
                      key={wp.id}
                      type="button"
                      onClick={() => toggleAssignment('assignedWorkoutPlanIds', wp.id)}
                      className={`p-3 border text-left flex items-center justify-between gap-2 text-xs ${
                        checked
                          ? 'border-[#FF5A00] bg-[#FF5A00]/15 text-white'
                          : 'border-white/15 bg-[#141414] text-neutral-300'
                      }`}
                    >
                      <div>
                        <span className="font-bold block">{wp.title}</span>
                        <span className="font-mono text-[10px] text-neutral-400">
                          {wp.level} · {wp.durationWeeks}w
                        </span>
                      </div>
                      {checked && <FaCheck className="text-[#FF5A00]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Assign Diet Plans */}
            <div className="border-t border-white/15 pt-4 space-y-2.5">
              <p className="font-mono text-xs font-bold text-[#FF5A00]">ASSIGN DIET PLANS</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {dietPlans.map((dp) => {
                  const checked = editForm.assignedDietPlanIds.includes(dp.id);
                  return (
                    <button
                      key={dp.id}
                      type="button"
                      onClick={() => toggleAssignment('assignedDietPlanIds', dp.id)}
                      className={`p-3 border text-left flex items-center justify-between gap-2 text-xs ${
                        checked
                          ? 'border-[#FF5A00] bg-[#FF5A00]/15 text-white'
                          : 'border-white/15 bg-[#141414] text-neutral-300'
                      }`}
                    >
                      <div>
                        <span className="font-bold block">{dp.title}</span>
                        <span className="font-mono text-[10px] text-neutral-400">
                          {dp.dailyCalories} kcal · {dp.goal}
                        </span>
                      </div>
                      {checked && <FaCheck className="text-[#FF5A00]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditMember(null)}
                className="px-5 py-2.5 border border-white/20 text-xs font-bold text-neutral-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold"
              >
                {saving ? 'Saving...' : 'Save Assignments'}
              </button>
            </div>
          </form>
        )}
      </AdminModal>

      {/* Monitor Member Progress Modal */}
      <AdminModal
        isOpen={Boolean(progressDetail)}
        onClose={() => setProgressDetail(null)}
        title={progressDetail ? `${progressDetail.member?.name} — Progress` : 'Member Progress'}
        subtitle="Fitness & Workout Tracking"
        maxWidth="max-w-4xl"
      >
        {progressDetail && (
          <div className="space-y-6 text-xs">
            <div className="grid grid-cols-3 gap-4 bg-[#141414] border border-white/15 p-4 font-mono">
              <div>
                <span className="text-neutral-400 block text-[10px]">CURRENT WEIGHT</span>
                <span className="text-lg font-bold text-[#FF5A00]">
                  {progressDetail.member?.weightKg ? `${progressDetail.member.weightKg} kg` : '—'}
                </span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[10px]">TARGET WEIGHT</span>
                <span className="text-lg font-bold text-white">
                  {progressDetail.member?.targetWeightKg
                    ? `${progressDetail.member.targetWeightKg} kg`
                    : '—'}
                </span>
              </div>
              <div>
                <span className="text-neutral-400 block text-[10px]">COMPLETED WORKOUTS</span>
                <span className="text-lg font-bold text-white">
                  {progressDetail.workoutLogs?.length || 0}
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-mono font-bold text-[#FF5A00] mb-2">BODY MEASUREMENTS LOG</h3>
              <div className="border border-white/15 overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#141414] border-b border-white/15 font-mono text-[10px] text-neutral-400">
                    <tr>
                      <th className="py-2.5 px-4">DATE</th>
                      <th className="py-2.5 px-4">WEIGHT</th>
                      <th className="py-2.5 px-4">WAIST</th>
                      <th className="py-2.5 px-4">BODY FAT</th>
                      <th className="py-2.5 px-4">NOTES</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {(progressDetail.progressLogs || []).map((l) => (
                      <tr key={l.id}>
                        <td className="py-2.5 px-4 font-mono">{l.date}</td>
                        <td className="py-2.5 px-4 font-bold text-[#FF5A00]">{l.weightKg} kg</td>
                        <td className="py-2.5 px-4">{l.waistCm ? `${l.waistCm} cm` : '—'}</td>
                        <td className="py-2.5 px-4">{l.bodyFatPct ? `${l.bodyFatPct}%` : '—'}</td>
                        <td className="py-2.5 px-4 text-neutral-400">{l.notes || '—'}</td>
                      </tr>
                    ))}
                    {(!progressDetail.progressLogs || progressDetail.progressLogs.length === 0) && (
                      <tr>
                        <td colSpan="5" className="py-4 text-center text-neutral-500">
                          No measurements logged yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="font-mono font-bold text-[#FF5A00] mb-2">WORKOUT COMPLETION HISTORY</h3>
              <div className="border border-white/15 overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-[#141414] border-b border-white/15 font-mono text-[10px] text-neutral-400">
                    <tr>
                      <th className="py-2.5 px-4">DATE</th>
                      <th className="py-2.5 px-4">PLAN</th>
                      <th className="py-2.5 px-4">SESSION</th>
                      <th className="py-2.5 px-4">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {(progressDetail.workoutLogs || []).map((w) => (
                      <tr key={w.id}>
                        <td className="py-2.5 px-4 font-mono">{w.completedDate}</td>
                        <td className="py-2.5 px-4">{w.workoutTitle}</td>
                        <td className="py-2.5 px-4">
                          {w.day} · {w.sessionTitle}
                        </td>
                        <td className="py-2.5 px-4 text-emerald-400 uppercase font-mono">
                          {w.status}
                        </td>
                      </tr>
                    ))}
                    {(!progressDetail.workoutLogs || progressDetail.workoutLogs.length === 0) && (
                      <tr>
                        <td colSpan="4" className="py-4 text-center text-neutral-500">
                          No workout completions logged yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
