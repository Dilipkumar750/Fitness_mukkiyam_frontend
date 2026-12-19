import {
  FaTachometerAlt,
  FaUsers,
  FaUserShield,
  FaDumbbell,
  FaTags,
  FaClipboardList,
  FaRunning,
  FaAppleAlt,
  FaCreditCard,
  FaStar,
  FaNewspaper,
  FaVideo,
} from 'react-icons/fa';

export const ADMIN_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: FaTachometerAlt },
  { id: 'users', label: 'User Creation', icon: FaUserShield, superAdminOnly: true },
  { id: 'members', label: 'Members', icon: FaUsers },
  { id: 'batches', label: 'Live Batches', icon: FaVideo },
  { id: 'workout-plans', label: 'Workout Plans', icon: FaRunning },
  { id: 'diet-plans', label: 'Diet Plans', icon: FaAppleAlt },
  { id: 'payments', label: 'Payments & Reports', icon: FaCreditCard },
  { id: 'programs', label: 'Programs', icon: FaDumbbell },
  { id: 'pricing', label: 'Pricing', icon: FaTags },
  { id: 'training-plans', label: 'Training Plans', icon: FaClipboardList },
  { id: 'reviews', label: 'Reviews', icon: FaStar },
  { id: 'blogs', label: 'Blogs', icon: FaNewspaper },
];

export const STAFF_ROLE_DEFAULTS = {
  manager: [
    'dashboard',
    'members',
    'batches',
    'workout-plans',
    'diet-plans',
    'payments',
    'programs',
    'pricing',
    'training-plans',
    'reviews',
    'blogs',
  ],
  trainer: ['dashboard', 'members', 'batches', 'workout-plans', 'diet-plans', 'training-plans'],
  staff: ['dashboard', 'members', 'batches', 'reviews', 'blogs'],
};
