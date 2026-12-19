import { useCallback, useEffect, useState } from 'react';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaUserShield,
  FaToggleOn,
  FaToggleOff,
  FaCheck,
} from 'react-icons/fa';
import { api } from '../../services/api';
import AdminModal from '../components/AdminModal';
import { ADMIN_NAV_ITEMS, STAFF_ROLE_DEFAULTS } from '../adminNav';

const ROLE_OPTIONS = [
  { id: 'manager', label: 'Manager' },
  { id: 'trainer', label: 'Trainer' },
  { id: 'staff', label: 'Staff' },
];

const ROLE_BADGES = {
  manager: 'bg-[#FF5500]/15 text-[#FF5500] border-[#FF5500]/40',
  trainer: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  staff: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
};

const PERMISSION_SECTIONS = ADMIN_NAV_ITEMS.filter((i) => !i.superAdminOnly);

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  role: 'trainer',
  specialty: '',
  password: '',
  isEnabled: true,
  permissions: [...STAFF_ROLE_DEFAULTS.trainer],
};

export default function UsersManager({ onNotify, onDataChanged }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getUsers();
      setUsers(res.data || []);
    } catch (err) {
      onNotify(err.message || 'Failed to load staff users', 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    let active = true;
    api
      .getUsers()
      .then((res) => {
        if (active) setUsers(res.data || []);
      })
      .catch((err) => {
        if (active) onNotify(err.message || 'Failed to load staff users', 'error');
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
    setForm({ ...EMPTY_FORM, permissions: [...STAFF_ROLE_DEFAULTS.trainer] });
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setEditingId(user.id);
    setForm({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      role: user.role || 'trainer',
      specialty: user.specialty || '',
      password: '',
      isEnabled: user.isEnabled !== false,
      permissions:
        Array.isArray(user.permissions) && user.permissions.length > 0
          ? [...user.permissions]
          : [...(STAFF_ROLE_DEFAULTS[user.role] || STAFF_ROLE_DEFAULTS.trainer)],
    });
    setModalOpen(true);
  };

  const handleRoleChange = (nextRole) => {
    setForm((prev) => ({
      ...prev,
      role: nextRole,
      permissions: editingId
        ? prev.permissions
        : [...(STAFF_ROLE_DEFAULTS[nextRole] || STAFF_ROLE_DEFAULTS.trainer)],
    }));
  };

  const applyRolePreset = () => {
    setForm((prev) => ({
      ...prev,
      permissions: [...(STAFF_ROLE_DEFAULTS[prev.role] || STAFF_ROLE_DEFAULTS.trainer)],
    }));
  };

  const togglePermission = (sectionId) => {
    if (sectionId === 'dashboard') return;
    setForm((prev) => {
      const has = prev.permissions.includes(sectionId);
      return {
        ...prev,
        permissions: has
          ? prev.permissions.filter((p) => p !== sectionId)
          : [...prev.permissions, sectionId],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingId && (!form.password || form.password.length < 6)) {
      onNotify('Password must be at least 6 characters.', 'error');
      return;
    }

    setSaving(true);
    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      role: form.role,
      specialty: form.specialty,
      isEnabled: form.isEnabled,
      permissions: form.permissions,
    };
    if (form.password) {
      payload.password = form.password;
    }

    try {
      if (editingId) {
        await api.updateUser(editingId, payload);
        onNotify('Staff user updated.');
      } else {
        await api.createUser(payload);
        onNotify(`${form.role.toUpperCase()} account created.`);
      }
      setModalOpen(false);
      await loadUsers();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Could not save user', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleEnabled = async (user) => {
    const nextEnabled = user.isEnabled === false;
    try {
      await api.toggleUserStatus(user.id, nextEnabled);
      onNotify(
        nextEnabled
          ? `${user.name} (${user.role}) enabled.`
          : `${user.name} (${user.role}) disabled. Login is now blocked.`
      );
      await loadUsers();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Status update failed', 'error');
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete staff user "${user.name}" (${user.email})?`)) return;
    try {
      await api.deleteUser(user.id);
      onNotify(`Deleted "${user.name}".`);
      await loadUsers();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      onNotify(err.message || 'Delete failed', 'error');
    }
  };

  const visible = users.filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (statusFilter === 'enabled' && u.isEnabled === false) return false;
    if (statusFilter === 'disabled' && u.isEnabled !== false) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.specialty?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const enabledCount = users.filter((u) => u.isEnabled !== false).length;
  const disabledCount = users.length - enabledCount;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <p className="font-mono text-xs font-semibold text-[#FF5500]">
            10 / ROLE ACCESS &amp; STAFF ACCOUNTS
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-1 leading-none">
            User Creation &amp; Access Control
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Create Manager, Trainer, and Staff logins, assign permitted sections, and enable or
            disable access instantly.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="px-5 py-3 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors self-start sm:self-auto"
        >
          <FaPlus />
          <span>Create User</span>
        </button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#0E0E0E]">
        <div className="p-5">
          <p className="font-mono text-[11px] text-neutral-400">TOTAL STAFF USERS</p>
          <p className="font-display text-4xl font-extrabold text-white mt-1 tabular-nums">
            {users.length}
          </p>
        </div>
        <div className="p-5">
          <p className="font-mono text-[11px] text-emerald-400">ENABLED ACCOUNTS</p>
          <p className="font-display text-4xl font-extrabold text-white mt-1 tabular-nums">
            {enabledCount}
          </p>
        </div>
        <div className="p-5">
          <p className="font-mono text-[11px] text-red-400">DISABLED ACCOUNTS</p>
          <p className="font-display text-4xl font-extrabold text-white mt-1 tabular-nums">
            {disabledCount}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          <div className="inline-flex border border-white/15 bg-[#0E0E0E]">
            {[{ id: 'all', label: 'All Roles' }, ...ROLE_OPTIONS].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRoleFilter(r.id)}
                className={`px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  roleFilter === r.id
                    ? 'bg-[#FF5500] text-white'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="inline-flex border border-white/15 bg-[#0E0E0E]">
            {[
              { id: 'all', label: 'All Status' },
              { id: 'enabled', label: 'Enabled' },
              { id: 'disabled', label: 'Disabled' },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  statusFilter === st.id
                    ? 'bg-white text-[#070707]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-72">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500 text-xs" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, role..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#0E0E0E] border border-white/15 text-xs text-white focus:outline-none focus:border-[#FF5500]"
          />
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="p-12 text-center font-mono text-xs text-neutral-400 border border-white/15 bg-[#0E0E0E]">
          Loading staff users...
        </div>
      ) : (
        <div className="bg-[#0E0E0E] border border-white/15 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#141414] border-b border-white/15 font-mono text-[11px] text-neutral-400 uppercase">
              <tr>
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-5">Role</th>
                <th className="py-3.5 px-5">Permitted Sections</th>
                <th className="py-3.5 px-5">Admin Access</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {visible.map((u) => {
                const enabled = u.isEnabled !== false;
                return (
                  <tr key={u.id} className="hover:bg-white/[0.02]">
                    <td className="py-4 px-5">
                      <div className="font-bold text-white flex items-center gap-2">
                        <FaUserShield className="text-[#FF5500] text-xs" />
                        <span>{u.name}</span>
                      </div>
                      <div className="font-mono text-[11px] text-neutral-400">{u.email}</div>
                      {u.specialty && (
                        <div className="text-[11px] text-neutral-500 mt-0.5">{u.specialty}</div>
                      )}
                    </td>

                    <td className="py-4 px-5">
                      <span
                        className={`px-2.5 py-1 border font-mono text-[10px] uppercase font-bold ${
                          ROLE_BADGES[u.role] || ROLE_BADGES.staff
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>

                    <td className="py-4 px-5 max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {(u.permissions || []).map((perm) => (
                          <span
                            key={perm}
                            className="px-2 py-0.5 bg-white/5 border border-white/10 font-mono text-[10px] text-neutral-300"
                          >
                            {perm}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-4 px-5">
                      <button
                        type="button"
                        onClick={() => handleToggleEnabled(u)}
                        className={`px-3 py-1.5 border font-mono text-xs font-bold inline-flex items-center gap-2 transition-colors ${
                          enabled
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/25'
                            : 'bg-red-500/15 border-red-500/40 text-red-400 hover:bg-red-500/25'
                        }`}
                      >
                        {enabled ? (
                          <FaToggleOn className="text-base" />
                        ) : (
                          <FaToggleOff className="text-base" />
                        )}
                        <span>{enabled ? 'Enabled' : 'Disabled'}</span>
                      </button>
                    </td>

                    <td className="py-4 px-5 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEdit(u)}
                        className="px-3 py-2 bg-white/10 hover:bg-[#FF5500] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <FaEdit />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(u)}
                        className="p-2 bg-red-500/10 hover:bg-red-600 text-red-400 hover:text-white text-xs transition-colors"
                        title="Delete user"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {visible.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-xs text-neutral-500">
                    No matching staff users found. Click &ldquo;Create User&rdquo; to add a
                    Manager, Trainer, or Staff account.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Modal */}
      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Staff User & Permissions' : 'Create Manager / Trainer Account'}
        subtitle="User Creation CMS"
        maxWidth="max-w-3xl"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">FULL NAME *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Coach Karthik Raja"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">
                LOGIN EMAIL *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="trainer@fitnessmukkiyam.com"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">ROLE *</label>
              <select
                value={form.role}
                onChange={(e) => handleRoleChange(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#FF5500]"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">PHONE</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-neutral-300 mb-1">
                {editingId ? 'NEW PASSWORD (OPTIONAL)' : 'PASSWORD *'}
              </label>
              <input
                type="password"
                required={!editingId}
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder={editingId ? 'Leave blank to keep' : 'Min 6 characters'}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs text-neutral-300 mb-1">
              SPECIALTY / DEPARTMENT
            </label>
            <input
              type="text"
              value={form.specialty}
              onChange={(e) => setForm({ ...form, specialty: e.target.value })}
              placeholder="e.g. Strength & Calisthenics / Studio Operations"
              className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
            />
          </div>

          {/* Permissions Matrix */}
          <div className="border-t border-white/15 pt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#FF5500]">
                ADMIN PANEL ACCESS PERMISSIONS
              </span>
              <button
                type="button"
                onClick={applyRolePreset}
                className="px-3 py-1 bg-white/10 hover:bg-[#FF5500] text-white font-mono text-[11px]"
              >
                Reset to {form.role.toUpperCase()} Default
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {PERMISSION_SECTIONS.map((sec) => {
                const checked = form.permissions.includes(sec.id);
                const locked = sec.id === 'dashboard';
                return (
                  <button
                    key={sec.id}
                    type="button"
                    disabled={locked}
                    onClick={() => togglePermission(sec.id)}
                    className={`p-3 border text-left flex items-center justify-between gap-2 text-xs transition-colors ${
                      checked
                        ? 'border-[#FF5500] bg-[#FF5500]/15 text-white'
                        : 'border-white/15 bg-[#141414] text-neutral-400 hover:text-white'
                    } ${locked ? 'opacity-80 cursor-not-allowed' : ''}`}
                  >
                    <span className="font-semibold">{sec.label}</span>
                    {checked && <FaCheck className="text-[#FF5500] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs text-neutral-200 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={form.isEnabled}
              onChange={(e) => setForm({ ...form, isEnabled: e.target.checked })}
              className="accent-[#FF5500] w-4 h-4"
            />
            <span>Account Enabled (Uncheck to block login immediately)</span>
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
              className="px-6 py-2.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create User Account'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
