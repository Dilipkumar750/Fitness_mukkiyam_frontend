import { FaExternalLinkAlt, FaSignOutAlt, FaTimes } from 'react-icons/fa';
import { ADMIN_NAV_ITEMS } from './adminNav';

export default function Sidebar({
  activeTab,
  onSelectTab,
  adminUser,
  onLogout,
  counts = {},
  mobileOpen = false,
  onCloseMobile,
}) {
  const isSuperAdmin = Boolean(adminUser?.isSuperAdmin || adminUser?.role === 'admin');
  const allowedPermissions = Array.isArray(adminUser?.permissions) ? adminUser.permissions : [];

  const visibleNavItems = ADMIN_NAV_ITEMS.filter((item) => {
    if (item.superAdminOnly) return isSuperAdmin;
    if (isSuperAdmin) return true;
    return allowedPermissions.includes(item.id);
  });

  const countMap = {
    users: counts.users,
    members: counts.members,
    batches: counts.batches,
    'workout-plans': counts.workoutPlans,
    'diet-plans': counts.dietPlans,
    payments: counts.payments,
    programs: counts.programs,
    pricing: counts.pricing,
    'training-plans': counts.trainingPlans,
    reviews: counts.reviews,
    blogs: counts.blogs,
  };

  const handleNavClick = (id) => {
    onSelectTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  const sidebarBody = (
    <div className="flex flex-col h-full bg-[#0B0B0B] border-r border-white/15 text-white">
      {/* Brand Header */}
      <div className="h-16 px-5 border-b border-white/15 flex items-center justify-between shrink-0">
        <div>
          <span className="font-display text-2xl font-extrabold tracking-tight uppercase block leading-none">
            Fitness <span className="text-[#FF5500]">Mukkiyam</span>
          </span>
          <span className="font-mono text-[10px] tracking-widest text-neutral-400 uppercase">
            {adminUser?.role ? `${adminUser.role} Portal` : 'Studio Admin CMS'}
          </span>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 text-neutral-400 hover:text-white border border-white/15"
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="p-4 flex-1 overflow-y-auto space-y-1.5">
        <p className="px-3 pb-2 font-mono text-[10px] font-semibold tracking-wider text-neutral-500 uppercase">
          Management
        </p>
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badge = countMap[item.id];

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 text-sm font-semibold transition-colors border ${
                isActive
                  ? 'bg-[#FF5500] text-white border-[#FF5500]'
                  : 'bg-transparent text-neutral-300 border-transparent hover:bg-white/5 hover:text-white hover:border-white/10'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className={`text-sm ${isActive ? 'text-white' : 'text-[#FF5500]'}`} />
                <span>{item.label}</span>
              </span>
              {typeof badge === 'number' && (
                <span
                  className={`font-mono text-[11px] px-2 py-0.5 tabular-nums ${
                    isActive ? 'bg-black/25 text-white' : 'bg-white/10 text-neutral-300'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-white/15 space-y-3 bg-[#070707]">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#141414] hover:bg-white hover:text-[#070707] border border-white/15 text-xs font-semibold transition-colors"
        >
          <span>View Live Website</span>
          <FaExternalLinkAlt className="text-[11px]" />
        </a>

        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="min-w-0">
            <p className="font-mono text-[10px] text-[#FF5500] uppercase">
              {adminUser?.role || 'admin'}
            </p>
            <p className="text-xs text-neutral-200 truncate font-medium">
              {adminUser?.email || 'admin@fitnessmukkiyam.com'}
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Sign Out"
            className="p-2.5 bg-[#141414] hover:bg-red-600/20 hover:text-red-400 border border-white/15 text-neutral-300 transition-colors shrink-0"
          >
            <FaSignOutAlt className="text-xs" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 min-h-screen sticky top-0 h-screen">
        {sidebarBody}
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">{sidebarBody}</div>
        </div>
      )}
    </>
  );
}
