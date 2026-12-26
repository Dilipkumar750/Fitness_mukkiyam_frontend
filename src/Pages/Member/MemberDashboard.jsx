import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaDumbbell,
  FaAppleAlt,
  FaChartLine,
  FaCreditCard,
  FaUserCog,
  FaTachometerAlt,
  FaCheckCircle,
  FaPlayCircle,
  FaSignOutAlt,
  FaSyncAlt,
  FaExclamationCircle,
  FaTrash,
  FaExternalLinkAlt,
  FaVideo,
} from 'react-icons/fa';

function getYoutubeEmbedUrl(url = '') {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace(/^\//, '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}
import { api, getMemberToken, setMemberToken } from '../../services/api';
import { useStudioData } from '../../context/useStudioData';
import ImageWithFallback from '../../Components/ImageWithFallback';
import BrandLogo from '../../Components/BrandLogo';
import CheckoutModal from '../../Components/CheckoutModal';

const TABS = [
  { id: 'overview', label: 'Overview', icon: FaTachometerAlt },
  { id: 'live-batches', label: 'Live Classes', icon: FaVideo },
  { id: 'workouts', label: 'Workouts & Schedule', icon: FaDumbbell },
  { id: 'diet', label: 'Diet Plan', icon: FaAppleAlt },
  { id: 'progress', label: 'Progress Tracker', icon: FaChartLine },
  { id: 'payments', label: 'Payments & Renewal', icon: FaCreditCard },
  { id: 'profile', label: 'Profile', icon: FaUserCog },
];

const STATUS_BADGES = {
  active: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
  pending: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/40',
  expired: 'bg-red-500/15 text-red-400 border-red-500/40',
  paused: 'bg-neutral-500/20 text-neutral-300 border-neutral-500/40',
};

export default function MemberDashboard() {
  const navigate = useNavigate();
  const { pricing } = useStudioData();
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [checkoutPkg, setCheckoutPkg] = useState(null);
  const [renewalCategory, setRenewalCategory] = useState('all');
  const [todayIso] = useState(() => new Date().toISOString().slice(0, 10));
  const [checkedExercises, setCheckedExercises] = useState({});
  const [activeVideoKey, setActiveVideoKey] = useState('');
  const [memberBatches, setMemberBatches] = useState({
    isActiveMember: false,
    preferredBatchId: '',
    batches: [],
  });

  const [progressForm, setProgressForm] = useState(() => ({
    date: new Date().toISOString().slice(0, 10),
    weightKg: '',
    waistCm: '',
    bodyFatPct: '',
    energyLevel: 'High',
    notes: '',
  }));

  const [profileForm, setProfileForm] = useState({
    name: '',
    phone: '',
    city: '',
    age: '',
    gender: '',
    heightCm: '',
    weightKg: '',
    targetWeightKg: '',
    fitnessGoal: '',
    medicalNotes: '',
    newPassword: '',
  });

  const hydrateProfileForm = useCallback((member) => {
    if (!member) return;
    setProfileForm({
      name: member.name || '',
      phone: member.phone || '',
      city: member.city || '',
      age: member.age ?? '',
      gender: member.gender || '',
      heightCm: member.heightCm ?? '',
      weightKg: member.weightKg ?? '',
      targetWeightKg: member.targetWeightKg ?? '',
      fitnessGoal: member.fitnessGoal || '',
      medicalNotes: member.medicalNotes || '',
      newPassword: '',
    });
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [res, batchRes] = await Promise.all([
        api.getMemberDashboard(),
        api.getMemberBatches().catch(() => ({ data: null })),
      ]);
      setData(res.data);
      if (batchRes?.data) setMemberBatches(batchRes.data);
      hydrateProfileForm(res.data?.member);
    } catch (err) {
      if (err.status === 401 || err.status === 404) {
        setMemberToken('');
        navigate('/login', { replace: true });
        return;
      }
      setError(err.message || 'Could not load member dashboard.');
    } finally {
      setLoading(false);
    }
  }, [hydrateProfileForm, navigate]);

  useEffect(() => {
    if (!getMemberToken()) {
      navigate('/login');
      return;
    }
    let active = true;
    Promise.all([
      api.getMemberDashboard(),
      api.getMemberBatches().catch(() => ({ data: null })),
    ])
      .then(([res, batchRes]) => {
        if (!active) return;
        setData(res.data);
        if (batchRes?.data) setMemberBatches(batchRes.data);
        hydrateProfileForm(res.data?.member);
      })
      .catch((err) => {
        if (!active) return;
        if (err.status === 401 || err.status === 404) {
          setMemberToken('');
          navigate('/login', { replace: true });
          return;
        }
        setError(err.message || 'Could not load member dashboard.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [hydrateProfileForm, navigate]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const handleLogout = () => {
    setMemberToken('');
    navigate('/login');
  };

  const handleLogWorkout = async (plan, dayObj) => {
    try {
      await api.addMemberWorkoutLog({
        workoutPlanId: plan.id,
        workoutTitle: plan.title,
        day: dayObj.day,
        sessionTitle: dayObj.title,
        status: 'completed',
        durationMins: parseInt(dayObj.duration, 10) || 45,
        caloriesBurned: 420,
        notes: `Completed ${dayObj.day} (${dayObj.focus})`,
      });
      setToast(`Marked "${dayObj.title}" as completed!`);
      loadDashboard();
    } catch (err) {
      setError(err.message || 'Failed to log workout');
    }
  };

  const handleLogProgress = async (e) => {
    e.preventDefault();
    try {
      await api.addMemberProgress(progressForm);
      setToast('Progress measurement saved!');
      setProgressForm({
        date: new Date().toISOString().slice(0, 10),
        weightKg: '',
        waistCm: '',
        bodyFatPct: '',
        energyLevel: 'High',
        notes: '',
      });
      loadDashboard();
    } catch (err) {
      setError(err.message || 'Failed to log progress');
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await api.updateMemberProfile(profileForm);
      setToast('Profile updated successfully!');
      loadDashboard();
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    }
  };

  const handleDeleteProgress = async (id) => {
    try {
      await api.deleteMemberProgress(id);
      setToast('Progress entry removed.');
      loadDashboard();
    } catch (err) {
      setError(err.message || 'Failed to remove entry');
    }
  };

  const handleDeleteWorkoutLog = async (id) => {
    try {
      await api.deleteMemberWorkoutLog(id);
      setToast('Workout log removed.');
      loadDashboard();
    } catch (err) {
      setError(err.message || 'Failed to remove workout log');
    }
  };

  const toggleExerciseCheck = (key) => {
    setCheckedExercises((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSelectPreferredBatch = async (batchId) => {
    try {
      await api.updateMemberProfile({ preferredBatchId: batchId });
      setMemberBatches((prev) => ({ ...prev, preferredBatchId: batchId }));
      setToast('Preferred daily live batch saved!');
    } catch (err) {
      setError(err.message || 'Could not save preferred batch');
    }
  };

  if (loading && !data) {
    return (
      <div className="min-h-[70vh] bg-[#070707] text-white flex items-center justify-center font-mono text-xs text-neutral-400">
        Loading your Member Portal...
      </div>
    );
  }

  const member = data?.member || {};
  const membership = member.membership || {};
  const workoutPlans = data?.workoutPlans || [];
  const dietPlans = data?.dietPlans || [];
  const payments = data?.payments || [];
  const progressLogs = data?.progressLogs || [];
  const workoutLogs = data?.workoutLogs || [];

  const purchasedPackages = member.purchasedPackages || [];
  const bmiValue =
    member.heightCm && member.weightKg
      ? (member.weightKg / Math.pow(member.heightCm / 100, 2)).toFixed(1)
      : null;
  const startingWeight =
    progressLogs.length > 0 ? progressLogs[progressLogs.length - 1].weightKg : null;
  const weightDelta =
    startingWeight && member.weightKg ? (member.weightKg - startingWeight).toFixed(1) : null;

  const durationPct =
    membership.durationDays > 0
      ? Math.min(100, Math.max(0, Math.round((membership.daysRemaining / membership.durationDays) * 100)))
      : 0;

  const renewalPackage =
    pricing.find((p) => p.id === membership.packageId) || pricing[0] || null;

  const renewalOptions =
    renewalCategory === 'all'
      ? pricing
      : pricing.filter((p) => p.category === renewalCategory);

  return (
    <div className="bg-[#070707] text-white min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Banner */}
        <div className="bg-[#0E0E0E] border border-white/15 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <BrandLogo className="h-14 sm:h-16 w-auto self-start sm:self-center" />
            <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-[#FF5A00] font-semibold">MEMBER DASHBOARD</span>
              <span className="text-neutral-500">/</span>
              <span
                className={`px-2 py-0.5 border uppercase text-[10px] font-bold ${
                  STATUS_BADGES[membership.status] || STATUS_BADGES.pending
                }`}
              >
                {membership.status || 'pending'}
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-none">
              Welcome, {member.name}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400">
              Goal: {member.fitnessGoal || 'General Fitness'} · Coach: {member.assignedTrainer || 'Studio Coach'}
            </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {renewalPackage && (
              <button
                type="button"
                onClick={() => setCheckoutPkg(renewalPackage)}
                className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors"
              >
                {membership.status === 'active' ? 'Extend / Renew Package' : 'Activate Package Now'}
              </button>
            )}
            <button
              type="button"
              onClick={loadDashboard}
              className="px-4 py-3 bg-[#141414] hover:border-[#FF5A00] border border-white/15 text-xs font-mono text-neutral-300 inline-flex items-center gap-1.5"
            >
              <FaSyncAlt className={loading ? 'animate-spin' : ''} />
              <span>Sync</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-3 bg-[#141414] hover:bg-red-600/20 hover:text-red-400 border border-white/15 text-xs font-semibold text-neutral-300 inline-flex items-center gap-1.5"
            >
              <FaSignOutAlt />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
            <FaExclamationCircle />
            <span>{error}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap border border-white/15 bg-[#0E0E0E]">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-5 py-3.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors border-r border-white/10 ${
                  active
                    ? 'bg-[#FF5A00] text-white'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="text-xs" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#0E0E0E]">
              <div className="p-6 space-y-2">
                <p className="font-mono text-xs text-neutral-400">CURRENT PACKAGE</p>
                <p className="font-display text-3xl font-extrabold text-[#FF5A00]">
                  {membership.packageName || 'No Active Package'}
                </p>
                <p className="text-xs text-neutral-300">
                  {membership.endDate
                    ? `Expires ${new Date(membership.endDate).toLocaleDateString()}`
                    : 'Purchase a training package to unlock full access'}
                </p>
                {membership.durationDays > 0 && (
                  <div className="pt-2 space-y-1">
                    <div className="flex justify-between font-mono text-[11px] text-neutral-400">
                      <span>{membership.daysRemaining} days left</span>
                      <span>{durationPct}%</span>
                    </div>
                    <div className="h-2 bg-white/10 overflow-hidden">
                      <div className="h-full bg-[#FF5A00]" style={{ width: `${durationPct}%` }} />
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-2">
                <p className="font-mono text-xs text-neutral-400">ASSIGNED PLANS</p>
                <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                  {workoutPlans.length} Workouts · {dietPlans.length} Diet
                </p>
                <p className="text-xs text-neutral-400">
                  Completed sessions logged: {workoutLogs.filter((w) => w.status === 'completed').length}
                </p>
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('workouts')}
                    className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5A00] text-xs font-bold"
                  >
                    Open Workouts
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('diet')}
                    className="px-3 py-1.5 bg-white/10 hover:bg-[#FF5A00] text-xs font-bold"
                  >
                    Open Diet
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <p className="font-mono text-xs text-neutral-400">BODY WEIGHT PROGRESS</p>
                <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                  {member.weightKg ? `${member.weightKg} kg` : 'Not logged'}
                  {weightDelta !== null && (
                    <span className="text-sm font-mono text-[#FF5A00] ml-2">
                      ({Number(weightDelta) > 0 ? `+${weightDelta}` : weightDelta} kg)
                    </span>
                  )}
                </p>
                <p className="text-xs text-neutral-400">
                  Target: {member.targetWeightKg ? `${member.targetWeightKg} kg` : 'Set in Profile'} ·{' '}
                  {bmiValue ? `BMI ${bmiValue}` : `${progressLogs.length} check-ins`}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('progress')}
                  className="mt-2 px-3 py-1.5 bg-white/10 hover:bg-[#FF5A00] text-xs font-bold"
                >
                  Log Today&apos;s Weight
                </button>
              </div>
            </div>

            {/* Purchased Training Packages */}
            <div className="bg-[#0E0E0E] border border-white/15">
              <div className="px-6 py-4 border-b border-white/15 bg-[#141414] flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-white">
                  Purchased Training Packages
                </h2>
                <span className="font-mono text-xs text-neutral-400">
                  {purchasedPackages.length} PACKAGE(S)
                </span>
              </div>
              {purchasedPackages.length === 0 ? (
                <div className="p-6 text-xs text-neutral-400 flex flex-wrap items-center justify-between gap-4">
                  <span>No training packages purchased yet.</span>
                  <Link
                    to="/pricing"
                    className="px-4 py-2 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold"
                  >
                    Browse Packages
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-white/10">
                  {purchasedPackages.map((pkgItem, idx) => (
                    <div
                      key={`${pkgItem.packageId}-${idx}`}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                    >
                      <div>
                        <p className="font-mono text-[11px] text-[#FF5A00] uppercase">
                          {pkgItem.category || 'workout'} · {pkgItem.durationDays} DAYS
                        </p>
                        <p className="font-display text-2xl font-bold text-white">
                          {pkgItem.packageName}
                        </p>
                        <p className="font-mono text-neutral-400">
                          Purchased: {pkgItem.purchasedAt ? new Date(pkgItem.purchasedAt).toLocaleDateString() : '—'}
                          {pkgItem.expiresAt
                            ? ` · Valid until ${new Date(pkgItem.expiresAt).toLocaleDateString()}`
                            : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-white">₹{pkgItem.amountPaid}</span>
                        <button
                          type="button"
                          onClick={() => setActiveTab('workouts')}
                          className="px-3.5 py-2 bg-white/10 hover:bg-[#FF5A00] text-white font-bold"
                        >
                          Access Plan
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {membership.status !== 'active' && (
              <div className="bg-[#FF5A00] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-bold text-black/80">MEMBERSHIP ACTION REQUIRED</p>
                  <h2 className="font-display text-3xl font-extrabold">
                    Your membership is currently {membership.status || 'pending'}.
                  </h2>
                  <p className="text-xs text-white/95">
                    Complete a one-time package checkout to activate instant access to live coaching.
                  </p>
                </div>
                <Link
                  to="/pricing"
                  className="px-6 py-3 bg-[#070707] hover:bg-white hover:text-[#070707] text-white text-xs font-bold shrink-0"
                >
                  Choose Package &amp; Pay Online
                </Link>
              </div>
            )}
          </div>
        )}

        {/* TAB: LIVE CLASSES & ZOOM BATCHES */}
        {activeTab === 'live-batches' && (
          <div className="space-y-6">
            <div className="bg-[#0E0E0E] border border-white/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-[#FF5A00]">
                  MON–SUN · ALL 7 DAYS LIVE ON ZOOM
                </p>
                <h2 className="font-display text-3xl font-extrabold text-white mt-1">
                  Daily Interactive Live Batches
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  {memberBatches.isActiveMember
                    ? 'Your membership is active. Select your preferred batch and click Join Live Class.'
                    : 'Activate a training package to unlock direct Zoom room links for all 11 daily batches.'}
                </p>
              </div>
              {!memberBatches.isActiveMember && (
                <Link
                  to="/pricing"
                  className="px-5 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold shrink-0"
                >
                  Activate Membership
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#0E0E0E]">
              {(memberBatches.batches || []).map((b) => {
                const isPreferred = memberBatches.preferredBatchId === b.id;
                return (
                  <div
                    key={b.id}
                    className={`p-5 flex flex-col justify-between space-y-4 border-b border-white/15 ${
                      isPreferred ? 'bg-[#16120F]' : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-[#FF5A00]">{b.time}</span>
                        <span className="uppercase text-[10px] text-neutral-400">
                          {b.period} · {b.batch}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">{b.name}</h3>
                      <p className="text-xs text-neutral-400">
                        {b.coach} · {b.level} · {b.intensity}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectPreferredBatch(b.id)}
                        className={`px-3 py-2 text-xs font-bold border transition-colors ${
                          isPreferred
                            ? 'bg-[#FF5A00]/20 border-[#FF5A00] text-[#FF5A00]'
                            : 'border-white/20 text-neutral-300 hover:border-white'
                        }`}
                      >
                        {isPreferred ? '✓ My Batch' : 'Set Preferred'}
                      </button>

                      {b.meetingLink ? (
                        <a
                          href={b.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 px-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold text-center inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <FaVideo className="text-[11px]" />
                          <span>Join Live Class</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveTab('payments')}
                          className="flex-1 py-2 px-3 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-bold text-center transition-colors"
                        >
                          Unlock Link
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: WORKOUTS & WEEKLY SCHEDULE */}
        {activeTab === 'workouts' && (
          <div className="space-y-8">
            {workoutPlans.length === 0 ? (
              <div className="p-10 bg-[#0E0E0E] border border-white/15 text-center space-y-3">
                <p className="font-display text-3xl font-bold text-white">
                  No personalized workout plan assigned yet
                </p>
                <p className="text-xs text-neutral-400">
                  Once your coach assigns a workout plan in the Admin portal, your daily schedule and video
                  cues appear here.
                </p>
              </div>
            ) : (
              workoutPlans.map((plan) => (
                <div key={plan.id} className="bg-[#0E0E0E] border border-white/15 space-y-6 p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/15 pb-4">
                    <div>
                      <p className="font-mono text-xs text-[#FF5A00] font-semibold">
                        {plan.level} · {plan.durationWeeks} WEEKS · {plan.coachName}
                      </p>
                      <h2 className="font-display text-3xl font-extrabold text-white">{plan.title}</h2>
                      <p className="text-xs text-neutral-400 mt-1">{plan.description}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {(plan.schedule || []).map((dayObj, dIdx) => {
                      const isDoneToday = workoutLogs.some(
                        (l) =>
                          l.workoutPlanId === plan.id &&
                          l.day === dayObj.day &&
                          l.completedDate === todayIso &&
                          l.status === 'completed'
                      );
                      return (
                      <div key={`${dayObj.day}-${dIdx}`} className="border border-white/15 bg-[#111111]">
                        <div className="px-5 py-4 border-b border-white/15 flex flex-wrap items-center justify-between gap-3 bg-[#161616]">
                          <div>
                            <span className="font-mono text-xs font-bold text-[#FF5A00]">
                              {dayObj.day.toUpperCase()} · {dayObj.duration}
                            </span>
                            <h3 className="font-display text-2xl font-bold text-white">
                              {dayObj.title} <span className="text-sm font-sans font-normal text-neutral-400">({dayObj.focus})</span>
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleLogWorkout(plan, dayObj)}
                            className={`px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                              isDoneToday
                                ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                                : 'bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white'
                            }`}
                          >
                            <FaCheckCircle />
                            <span>{isDoneToday ? 'Completed Today (Log Again)' : 'Mark Day Completed'}</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
                          {(dayObj.exercises || []).map((ex, eIdx) => {
                            const exKey = `${plan.id}-${dayObj.day}-${eIdx}`;
                            const isChecked = Boolean(checkedExercises[exKey]);
                            const embedUrl = getYoutubeEmbedUrl(ex.videoUrl);
                            const showInlineVideo = activeVideoKey === exKey && embedUrl;

                            return (
                            <div key={exKey} className="p-5 flex flex-col justify-between space-y-4">
                              <div className="space-y-3">
                                <div className="aspect-[16/9] bg-[#070707] border border-white/10 overflow-hidden">
                                  {showInlineVideo ? (
                                    <iframe
                                      src={embedUrl}
                                      title={ex.name}
                                      className="w-full h-full"
                                      allowFullScreen
                                    />
                                  ) : (
                                    <ImageWithFallback
                                      src={ex.image}
                                      alt={ex.name}
                                      fallbackTitle={ex.name}
                                      className="w-full h-full object-cover"
                                    />
                                  )}
                                </div>
                                <div className="flex items-center justify-between font-mono text-[11px] text-[#FF5A00]">
                                  <span>
                                    {ex.sets} SETS × {ex.reps}
                                  </span>
                                  <span className="text-neutral-400">REST {ex.rest}</span>
                                </div>
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="font-display text-2xl font-bold text-white">{ex.name}</h4>
                                  <button
                                    type="button"
                                    onClick={() => toggleExerciseCheck(exKey)}
                                    className={`px-2.5 py-1 text-[10px] font-mono uppercase border shrink-0 ${
                                      isChecked
                                        ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300'
                                        : 'bg-white/5 border-white/15 text-neutral-400 hover:text-white'
                                    }`}
                                  >
                                    {isChecked ? '✓ Done' : 'Mark Done'}
                                  </button>
                                </div>
                                <p className="text-xs text-neutral-300 leading-relaxed">
                                  {ex.instructions}
                                </p>
                              </div>

                              {ex.videoUrl && (
                                <div className="flex gap-2">
                                  {embedUrl && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveVideoKey(showInlineVideo ? '' : exKey)
                                      }
                                      className="flex-1 py-2.5 px-3 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
                                    >
                                      <FaPlayCircle />
                                      <span>{showInlineVideo ? 'Hide Video' : 'Play Video'}</span>
                                    </button>
                                  )}
                                  <a
                                    href={ex.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="py-2.5 px-3 bg-white/5 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                                    title="Open in new tab"
                                  >
                                    <FaExternalLinkAlt className="text-[10px]" />
                                    {!embedUrl && <span>Watch Video</span>}
                                  </a>
                                </div>
                              )}
                            </div>
                            );
                          })}
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}

            {/* Workout History & Completion Status */}
            <div className="bg-[#0E0E0E] border border-white/15">
              <div className="px-6 py-4 border-b border-white/15 bg-[#141414] flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-white">
                  Workout History &amp; Completion Status
                </h2>
                <span className="font-mono text-xs text-neutral-400">{workoutLogs.length} LOGS</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#111111] border-b border-white/15 font-mono text-[11px] text-neutral-400">
                    <tr>
                      <th className="py-3 px-5">DATE</th>
                      <th className="py-3 px-5">WORKOUT</th>
                      <th className="py-3 px-5">DAY / SESSION</th>
                      <th className="py-3 px-5">DURATION</th>
                      <th className="py-3 px-5">STATUS</th>
                      <th className="py-3 px-5 text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {workoutLogs.map((log) => (
                      <tr key={log.id}>
                        <td className="py-3 px-5 font-mono text-xs text-neutral-300">
                          {log.completedDate}
                        </td>
                        <td className="py-3 px-5 font-semibold text-white">{log.workoutTitle}</td>
                        <td className="py-3 px-5 text-neutral-300">
                          {log.day} · {log.sessionTitle}
                        </td>
                        <td className="py-3 px-5 font-mono text-xs text-neutral-400">
                          {log.durationMins} mins · {log.caloriesBurned} kcal
                        </td>
                        <td className="py-3 px-5">
                          <span className="px-2.5 py-0.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-[11px] uppercase">
                            {log.status}
                          </span>
                        </td>
                        <td className="py-3 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteWorkoutLog(log.id)}
                            className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors"
                            title="Delete workout log"
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {workoutLogs.length === 0 && (
                      <tr>
                        <td colSpan="6" className="py-6 text-center text-xs text-neutral-500">
                          No completed workouts logged yet. Click &ldquo;Mark Day Completed&rdquo; above after finishing a session.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DIET PLAN */}
        {activeTab === 'diet' && (
          <div className="space-y-6">
            {dietPlans.length === 0 ? (
              <div className="p-10 bg-[#0E0E0E] border border-white/15 text-center space-y-2">
                <p className="font-display text-3xl font-bold text-white">No diet plan assigned yet</p>
                <p className="text-xs text-neutral-400">
                  Your coach or dietician will assign your personalized meal blueprint here.
                </p>
              </div>
            ) : (
              dietPlans.map((diet) => (
                <div key={diet.id} className="bg-[#0E0E0E] border border-white/15 p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/15 pb-5">
                    <div>
                      <p className="font-mono text-xs text-[#FF5A00] font-semibold">
                        {diet.goal.toUpperCase()} · {diet.coachName}
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                        {diet.title}
                      </h2>
                    </div>

                    <div className="grid grid-cols-4 border border-white/15 divide-x divide-white/15 bg-[#141414] text-center font-mono text-xs">
                      <div className="p-3">
                        <span className="text-[10px] text-neutral-400 block">CALORIES</span>
                        <span className="font-bold text-[#FF5A00]">{diet.dailyCalories}</span>
                      </div>
                      <div className="p-3">
                        <span className="text-[10px] text-neutral-400 block">PROTEIN</span>
                        <span className="font-bold text-white">{diet.macros?.protein}</span>
                      </div>
                      <div className="p-3">
                        <span className="text-[10px] text-neutral-400 block">CARBS</span>
                        <span className="font-bold text-white">{diet.macros?.carbs}</span>
                      </div>
                      <div className="p-3">
                        <span className="text-[10px] text-neutral-400 block">WATER</span>
                        <span className="font-bold text-white">{diet.waterTarget}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#111111]">
                    {(diet.meals || []).map((meal, idx) => (
                      <div key={idx} className="p-5 space-y-2 border-b border-white/15">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="font-bold text-[#FF5A00]">{meal.slot}</span>
                          <span className="text-neutral-400">{meal.time}</span>
                        </div>
                        <p className="text-sm font-semibold text-white">{meal.items}</p>
                        <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
                          <span>{meal.notes}</span>
                          <span className="font-mono text-[#FF5A00] shrink-0">{meal.calories}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {(diet.guidelines || []).length > 0 && (
                    <div className="p-5 bg-[#141414] border border-white/15 space-y-2">
                      <p className="font-mono text-xs font-bold text-[#FF5A00]">COACH GUIDELINES</p>
                      <ul className="space-y-1.5 text-xs text-neutral-300">
                        {diet.guidelines.map((g, i) => (
                          <li key={i}>• {g}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: PROGRESS TRACKING */}
        {activeTab === 'progress' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#0E0E0E] border border-white/15 p-6 space-y-4">
              <h2 className="font-display text-3xl font-bold text-white">Log Measurement</h2>
              <form onSubmit={handleLogProgress} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[11px] text-neutral-400 mb-1">DATE</label>
                    <input
                      type="date"
                      value={progressForm.date}
                      onChange={(e) => setProgressForm({ ...progressForm, date: e.target.value })}
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                      WEIGHT (KG) *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={progressForm.weightKg}
                      onChange={(e) =>
                        setProgressForm({ ...progressForm, weightKg: e.target.value })
                      }
                      placeholder="e.g. 76.5"
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                      WAIST (CM)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={progressForm.waistCm}
                      onChange={(e) =>
                        setProgressForm({ ...progressForm, waistCm: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                      BODY FAT %
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={progressForm.bodyFatPct}
                      onChange={(e) =>
                        setProgressForm({ ...progressForm, bodyFatPct: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-neutral-400 mb-1">ENERGY</label>
                    <select
                      value={progressForm.energyLevel}
                      onChange={(e) =>
                        setProgressForm({ ...progressForm, energyLevel: e.target.value })
                      }
                      className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                    >
                      <option value="High">High</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] text-neutral-400 mb-1">NOTES</label>
                  <textarea
                    rows="2"
                    value={progressForm.notes}
                    onChange={(e) => setProgressForm({ ...progressForm, notes: e.target.value })}
                    placeholder="How did your energy and workouts feel this week?"
                    className="w-full px-3 py-2.5 bg-[#141414] border border-white/15 text-xs text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors"
                >
                  Save Progress Entry
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-[#0E0E0E] border border-white/15 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/15 bg-[#141414]">
                <h2 className="font-display text-2xl font-bold text-white">Progress History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111111] border-b border-white/15 font-mono text-[11px] text-neutral-400">
                    <tr>
                      <th className="py-3 px-4">DATE</th>
                      <th className="py-3 px-4">WEIGHT</th>
                      <th className="py-3 px-4">WAIST</th>
                      <th className="py-3 px-4">BODY FAT</th>
                      <th className="py-3 px-4">ENERGY</th>
                      <th className="py-3 px-4">NOTES</th>
                      <th className="py-3 px-4 text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {progressLogs.map((log) => (
                      <tr key={log.id}>
                        <td className="py-3 px-4 font-mono text-neutral-300">{log.date}</td>
                        <td className="py-3 px-4 font-bold text-[#FF5A00]">{log.weightKg} kg</td>
                        <td className="py-3 px-4 text-neutral-300">
                          {log.waistCm ? `${log.waistCm} cm` : '—'}
                        </td>
                        <td className="py-3 px-4 text-neutral-300">
                          {log.bodyFatPct ? `${log.bodyFatPct}%` : '—'}
                        </td>
                        <td className="py-3 px-4 text-neutral-300">{log.energyLevel}</td>
                        <td className="py-3 px-4 text-neutral-400">{log.notes || '—'}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteProgress(log.id)}
                            className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors"
                            title="Delete progress entry"
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PAYMENTS & RENEWAL */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="bg-[#0E0E0E] border border-white/15 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-bold text-white">
                    Renew or Upgrade Training Package
                  </h2>
                  <p className="text-xs text-neutral-400">
                    One-time fixed-duration checkout via Razorpay (UPI, Cards, Netbanking, Wallets). No recurring auto-debit.
                  </p>
                </div>
                <div className="inline-flex border border-white/15 bg-[#141414]">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'workout', label: 'Workout' },
                    { id: 'transformation', label: 'Workout + Diet' },
                    { id: 'personal', label: '1-on-1 Elite' },
                    { id: 'family', label: 'Family' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setRenewalCategory(cat.id)}
                      className={`px-3 py-2 text-xs font-semibold ${
                        renewalCategory === cat.id ? 'bg-[#FF5A00] text-white' : 'text-neutral-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {renewalOptions.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="p-4 bg-[#141414] border border-white/15 flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-[#FF5A00]">{pkg.name}</p>
                      <p className="font-display text-3xl font-extrabold text-white mt-1">
                        {pkg.price}
                      </p>
                      <p className="text-xs text-neutral-400">{pkg.duration}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCheckoutPkg(pkg)}
                      className="w-full py-2.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors"
                    >
                      Pay &amp; {membership.status === 'active' ? 'Extend / Upgrade' : 'Activate'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0E0E0E] border border-white/15 overflow-hidden">
              <div className="px-6 py-4 border-b border-white/15 bg-[#141414]">
                <h2 className="font-display text-2xl font-bold text-white">Payment History</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111111] border-b border-white/15 font-mono text-[11px] text-neutral-400">
                    <tr>
                      <th className="py-3 px-5">DATE</th>
                      <th className="py-3 px-5">PACKAGE</th>
                      <th className="py-3 px-5">ORDER / PAYMENT ID</th>
                      <th className="py-3 px-5">METHOD</th>
                      <th className="py-3 px-5">AMOUNT</th>
                      <th className="py-3 px-5">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {payments.map((pay) => (
                      <tr key={pay.id}>
                        <td className="py-3.5 px-5 font-mono text-neutral-300">
                          {new Date(pay.paidAt || pay.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-5 font-bold text-white">{pay.packageName}</td>
                        <td className="py-3.5 px-5 font-mono text-neutral-400">
                          <div>{pay.orderId}</div>
                          {pay.paymentId && <div className="text-[11px]">{pay.paymentId}</div>}
                        </td>
                        <td className="py-3.5 px-5 text-neutral-300">{pay.method}</td>
                        <td className="py-3.5 px-5 font-mono font-bold text-white">₹{pay.amount}</td>
                        <td className="py-3.5 px-5">
                          <span
                            className={`px-2 py-0.5 border font-mono text-[10px] uppercase ${
                              pay.status === 'paid'
                                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                : pay.status === 'failed'
                                  ? 'bg-red-500/15 text-red-400 border-red-500/30'
                                  : 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30'
                            }`}
                          >
                            {pay.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PROFILE MANAGEMENT */}
        {activeTab === 'profile' && (
          <div className="bg-[#0E0E0E] border border-white/15 p-6 sm:p-8 max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-white mb-6">Profile Settings</h2>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">FULL NAME</label>
                  <input
                    type="text"
                    required
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">PHONE</label>
                  <input
                    type="tel"
                    required
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-mono text-[11px] text-neutral-400 mb-1">CITY</label>
                  <input
                    type="text"
                    value={profileForm.city}
                    onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                    className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-neutral-400 mb-1">AGE</label>
                  <input
                    type="number"
                    value={profileForm.age}
                    onChange={(e) => setProfileForm({ ...profileForm, age: e.target.value })}
                    className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                    HEIGHT (CM)
                  </label>
                  <input
                    type="number"
                    value={profileForm.heightCm}
                    onChange={(e) => setProfileForm({ ...profileForm, heightCm: e.target.value })}
                    className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-neutral-400 mb-1">
                    TARGET WT (KG)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={profileForm.targetWeightKg}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, targetWeightKg: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#141414] border border-white/15 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">
                    FITNESS GOAL
                  </label>
                  <input
                    type="text"
                    value={profileForm.fitnessGoal}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, fitnessGoal: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-neutral-300 mb-1">
                    NEW PASSWORD (OPTIONAL)
                  </label>
                  <input
                    type="password"
                    minLength={6}
                    value={profileForm.newPassword}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, newPassword: e.target.value })
                    }
                    placeholder="Leave blank to keep current"
                    className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-neutral-300 mb-1">
                  INJURY / MEDICAL NOTES
                </label>
                <textarea
                  rows="2"
                  value={profileForm.medicalNotes}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, medicalNotes: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-sm text-white"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors"
              >
                Save Profile Changes
              </button>
            </form>
          </div>
        )}
      </div>

      <CheckoutModal
        pkg={checkoutPkg}
        isOpen={Boolean(checkoutPkg)}
        onClose={() => setCheckoutPkg(null)}
        onActivated={() => {
          setToast('Package activated successfully!');
          loadDashboard();
        }}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-5 py-3.5 bg-[#111111] border border-[#FF5A00] text-white text-xs font-semibold flex items-center gap-2 shadow-2xl">
          <FaCheckCircle className="text-[#FF5A00]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
