import {
  FaTachometerAlt,
  FaUsers,
  FaDumbbell,
  FaTags,
  FaClipboardList,
  FaRunning,
  FaAppleAlt,
  FaCreditCard,
  FaStar,
  FaNewspaper,
} from 'react-icons/fa';

export const ADMIN_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: FaTachometerAlt },
  { id: 'members', label: 'Members', icon: FaUsers },
  { id: 'workout-plans', label: 'Workout Plans', icon: FaRunning },
  { id: 'diet-plans', label: 'Diet Plans', icon: FaAppleAlt },
  { id: 'payments', label: 'Payments & Reports', icon: FaCreditCard },
  { id: 'programs', label: 'Programs', icon: FaDumbbell },
  { id: 'pricing', label: 'Pricing', icon: FaTags },
  { id: 'training-plans', label: 'Training Plans', icon: FaClipboardList },
  { id: 'reviews', label: 'Reviews', icon: FaStar },
  { id: 'blogs', label: 'Blogs', icon: FaNewspaper },
];
