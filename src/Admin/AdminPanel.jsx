import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaBars, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { api, getAdminToken, setAdminToken } from '../services/api';
import { useStudioData } from '../context/useStudioData';
import Sidebar from './Sidebar';
import { ADMIN_NAV_ITEMS } from './adminNav';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDasboard';
import ProgramsManager from './sections/ProgramsManager';
import PricingManager from './sections/PricingManager';
import TrainingPlansManager from './sections/TrainingPlansManager';
import ReviewsManager from './sections/ReviewsManager';
import BlogsManager from './sections/BlogsManager';
import MembersManager from './sections/MembersManager';
import WorkoutPlansManager from './sections/WorkoutPlansManager';
import DietPlansManager from './sections/DietPlansManager';
import PaymentsManager from './sections/PaymentsManager';
import UsersManager from './sections/UsersManager';
import BatchesManager from './sections/BatchesManager';

const VALID_TABS = new Set(ADMIN_NAV_ITEMS.map((item) => item.id));

export default function AdminPanel() {
  const { section } = useParams();
  const navigate = useNavigate();
  const { refreshStudioData } = useStudioData();

  const activeTab = section && VALID_TABS.has(section) ? section : 'dashboard';

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminUser, setAdminUser] = useState(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [counts, setCounts] = useState({});
  const [apiStatus, setApiStatus] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let active = true;
    const token = getAdminToken();
    if (!token) {
      Promise.resolve().then(() => {
        if (active) {
          setAdminUser(null);
          setCheckingAuth(false);
        }
      });
      return () => {
        active = false;
      };
    }

    api
      .me()
      .then(async (res) => {
        if (!active) return;
        setAdminUser(res.admin);
        try {
          const [dash, health] = await Promise.all([
            api.getDashboard(),
            api.health().catch(() => null),
          ]);
          if (active) {
            setCounts(dash.data?.counts || {});
            if (health) setApiStatus(health);
          }
        } catch {
          // Counts will refresh when dashboard loads
        }
      })
      .catch(() => {
        if (!active) return;
        setAdminToken('');
        setAdminUser(null);
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLoginSuccess = async (token, admin) => {
    setAdminToken(token);
    setAdminUser(admin);
    notify('Signed in to Fitness Mukkiyam Admin.');
    try {
      const [dash, health] = await Promise.all([
        api.getDashboard(),
        api.health().catch(() => null),
      ]);
      setCounts(dash.data?.counts || {});
      if (health) setApiStatus(health);
    } catch {
      // Ignore
    }
  };

  const handleLogout = () => {
    setAdminToken('');
    setAdminUser(null);
    navigate('/admin');
  };

  const handleSelectTab = (tabId) => {
    navigate(tabId === 'dashboard' ? '/admin' : `/admin/${tabId}`);
  };

  const handleDataChanged = useCallback(async () => {
    refreshStudioData();
    try {
      const dash = await api.getDashboard();
      setCounts(dash.data?.counts || {});
    } catch {
      // Ignore
    }
  }, [refreshStudioData]);

  const handleDashboardData = useCallback((dashData) => {
    if (dashData?.counts) setCounts(dashData.counts);
  }, []);

  const canAccessSection = useCallback(
    (tabId) => {
      if (!adminUser) return false;
      if (adminUser.isSuperAdmin || adminUser.role === 'admin') return true;
      if (tabId === 'users') return false;
      const allowed = Array.isArray(adminUser.permissions) ? adminUser.permissions : [];
      return allowed.includes(tabId);
    },
    [adminUser]
  );

  const effectiveTab = canAccessSection(activeTab) ? activeTab : 'dashboard';

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#070707] text-white flex items-center justify-center font-mono text-xs text-neutral-400">
        Verifying admin session...
      </div>
    );
  }

  if (!adminUser) {
    return <AdminLogin onSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#070707] text-white flex">
      <Sidebar
        activeTab={effectiveTab}
        onSelectTab={handleSelectTab}
        adminUser={adminUser}
        onLogout={handleLogout}
        counts={counts}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Mobile / Utility Bar */}
        <header className="h-16 px-4 sm:px-8 border-b border-white/15 bg-[#0B0B0B] flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden w-10 h-10 border border-white/20 hover:border-[#FF5A00] flex items-center justify-center text-white"
              aria-label="Open admin menu"
            >
              <FaBars />
            </button>
            <span className="font-mono text-xs text-neutral-400 uppercase">
              /admin
              {effectiveTab !== 'dashboard' ? ` / ${effectiveTab}` : ' / dashboard'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex px-3 py-1.5 bg-white/5 border border-white/15 font-mono text-[11px] text-neutral-200 uppercase">
              {adminUser.name} ({adminUser.role})
            </span>
            {apiStatus?.database === 'json' ? (
              <span
                title="Add MONGODB_URI in backend environment variables (and 0.0.0.0/0 in Atlas Network Access) so member signups persist across deployments."
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/15 border border-amber-500/40 font-mono text-[11px] text-amber-300"
              >
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                TEMP JSON MODE (SET MONGODB_URI)
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 font-mono text-[11px] text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                {apiStatus?.database === 'mongodb' ? 'MONGODB CONNECTED' : 'API CONNECTED'}
              </span>
            )}
          </div>
        </header>

        {apiStatus?.database === 'json' && (
          <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 sm:px-8 py-2.5 text-xs text-amber-200 font-mono">
            Warning: Backend is running on temporary JSON storage (not MongoDB). Set{' '}
            <strong>MONGODB_URI</strong> and <strong>RAZORPAY_KEY_ID</strong> /{' '}
            <strong>RAZORPAY_KEY_SECRET</strong> in your Vercel Backend Environment Variables and
            redeploy so member accounts persist across requests.
          </div>
        )}

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          {effectiveTab === 'dashboard' && (
            <AdminDashboard
              adminUser={adminUser}
              onNavigate={handleSelectTab}
              onNotify={notify}
              onDashboardData={handleDashboardData}
            />
          )}
          {effectiveTab === 'users' && (
            <UsersManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'members' && (
            <MembersManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'batches' && (
            <BatchesManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'workout-plans' && (
            <WorkoutPlansManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'diet-plans' && (
            <DietPlansManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'payments' && <PaymentsManager onNotify={notify} />}
          {effectiveTab === 'programs' && (
            <ProgramsManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'pricing' && (
            <PricingManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'training-plans' && (
            <TrainingPlansManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'reviews' && (
            <ReviewsManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
          {effectiveTab === 'blogs' && (
            <BlogsManager onNotify={notify} onDataChanged={handleDataChanged} />
          )}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3.5 border shadow-2xl flex items-center gap-3 text-xs font-semibold ${
            toast.type === 'error'
              ? 'bg-red-950 border-red-500 text-red-200'
              : 'bg-[#111111] border-[#FF5A00] text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <FaExclamationCircle className="text-red-400 text-sm shrink-0" />
          ) : (
            <FaCheckCircle className="text-[#FF5A00] text-sm shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
