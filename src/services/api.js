const rawApiUrl = (import.meta.env.VITE_API_URL || '/api').trim().replace(/\/+$/, '');
const API_BASE =
  rawApiUrl.endsWith('/api') || rawApiUrl === '/api' ? rawApiUrl : `${rawApiUrl}/api`;
const ADMIN_TOKEN_KEY = 'fm_admin_token';
const MEMBER_TOKEN_KEY = 'fm_member_token';

export function getAdminToken() {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) {
      localStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getMemberToken() {
  try {
    return localStorage.getItem(MEMBER_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setMemberToken(token) {
  try {
    if (token) {
      localStorage.setItem(MEMBER_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(MEMBER_TOKEN_KEY);
    }
    window.dispatchEvent(new Event('fm-auth-change'));
  } catch {
    // Ignore storage errors
  }
}

async function request(path, options = {}, authType = 'admin') {
  const token = authType === 'member' ? getMemberToken() : getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  health: () => request('/health'),

  // Admin Auth & Dashboard
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  me: () => request('/auth/me'),
  getDashboard: () => request('/dashboard'),

  // Staff / User Creation (Super Admin only)
  getUsers: () => request('/users'),
  createUser: (payload) => request('/users', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (id, payload) =>
    request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  toggleUserStatus: (id, isEnabled) =>
    request(`/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ isEnabled }) }),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),

  // Member Auth & Portal
  registerMember: (payload) =>
    request('/members/register', { method: 'POST', body: JSON.stringify(payload) }, 'member'),
  loginMember: (credentials) =>
    request('/members/login', { method: 'POST', body: JSON.stringify(credentials) }, 'member'),
  getMemberDashboard: () => request('/members/me', {}, 'member'),
  updateMemberProfile: (payload) =>
    request('/members/me', { method: 'PUT', body: JSON.stringify(payload) }, 'member'),
  addMemberProgress: (payload) =>
    request('/members/me/progress', { method: 'POST', body: JSON.stringify(payload) }, 'member'),
  deleteMemberProgress: (id) =>
    request(`/members/me/progress/${id}`, { method: 'DELETE' }, 'member'),
  addMemberWorkoutLog: (payload) =>
    request('/members/me/workouts', { method: 'POST', body: JSON.stringify(payload) }, 'member'),
  deleteMemberWorkoutLog: (id) =>
    request(`/members/me/workouts/${id}`, { method: 'DELETE' }, 'member'),

  // Payments (Member Checkout + Admin Reports)
  createPaymentOrder: (payload) =>
    request('/payments/create-order', { method: 'POST', body: JSON.stringify(payload) }, 'member'),
  verifyPayment: (payload) =>
    request('/payments/verify', { method: 'POST', body: JSON.stringify(payload) }, 'member'),
  recordPaymentFailure: (payload) =>
    request('/payments/fail', { method: 'POST', body: JSON.stringify(payload) }, 'member'),
  getMyPayments: () => request('/payments/my', {}, 'member'),
  getAllPaymentsAdmin: () => request('/payments', {}, 'admin'),
  deletePaymentAdmin: (id) => request(`/payments/${id}`, { method: 'DELETE' }, 'admin'),

  // Admin Members Management
  getAdminMembers: () => request('/admin/members'),
  getAdminMemberDetail: (id) => request(`/admin/members/${id}`),
  createAdminMember: (payload) =>
    request('/admin/members', { method: 'POST', body: JSON.stringify(payload) }),
  updateAdminMember: (id, payload) =>
    request(`/admin/members/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteAdminMember: (id) => request(`/admin/members/${id}`, { method: 'DELETE' }),

  // Personalized Workout Plans
  getWorkoutPlans: () => request('/workout-plans'),
  createWorkoutPlan: (payload) =>
    request('/workout-plans', { method: 'POST', body: JSON.stringify(payload) }),
  updateWorkoutPlan: (id, payload) =>
    request(`/workout-plans/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteWorkoutPlan: (id) => request(`/workout-plans/${id}`, { method: 'DELETE' }),

  // Personalized Diet Plans
  getDietPlans: () => request('/diet-plans'),
  createDietPlan: (payload) =>
    request('/diet-plans', { method: 'POST', body: JSON.stringify(payload) }),
  updateDietPlan: (id, payload) =>
    request(`/diet-plans/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteDietPlan: (id) => request(`/diet-plans/${id}`, { method: 'DELETE' }),

  // Live Class Batches
  getBatches: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/batches${qs ? `?${qs}` : ''}`);
  },
  getMemberBatches: () => request('/batches/member', {}, 'member'),
  createBatch: (payload) =>
    request('/batches', { method: 'POST', body: JSON.stringify(payload) }),
  updateBatch: (id, payload) =>
    request(`/batches/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteBatch: (id) => request(`/batches/${id}`, { method: 'DELETE' }),

  // Programs
  getPrograms: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/programs${qs ? `?${qs}` : ''}`);
  },
  createProgram: (payload) =>
    request('/programs', { method: 'POST', body: JSON.stringify(payload) }),
  updateProgram: (id, payload) =>
    request(`/programs/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProgram: (id) => request(`/programs/${id}`, { method: 'DELETE' }),

  // Pricing
  getPricing: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/pricing${qs ? `?${qs}` : ''}`);
  },
  createPricing: (payload) =>
    request('/pricing', { method: 'POST', body: JSON.stringify(payload) }),
  updatePricing: (id, payload) =>
    request(`/pricing/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deletePricing: (id) => request(`/pricing/${id}`, { method: 'DELETE' }),

  // Training Plans
  getTrainingPlans: () => request('/training-plans'),
  createTrainingPlan: (payload) =>
    request('/training-plans', { method: 'POST', body: JSON.stringify(payload) }),
  updateTrainingPlan: (id, payload) =>
    request(`/training-plans/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteTrainingPlan: (id) => request(`/training-plans/${id}`, { method: 'DELETE' }),

  // Reviews
  getReviews: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/reviews${qs ? `?${qs}` : ''}`);
  },
  createReview: (payload) =>
    request('/reviews', { method: 'POST', body: JSON.stringify(payload) }),
  updateReview: (id, payload) =>
    request(`/reviews/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteReview: (id) => request(`/reviews/${id}`, { method: 'DELETE' }),

  // Blogs
  getBlogs: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/blogs${qs ? `?${qs}` : ''}`);
  },
  createBlog: (payload) =>
    request('/blogs', { method: 'POST', body: JSON.stringify(payload) }),
  updateBlog: (id, payload) =>
    request(`/blogs/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteBlog: (id) => request(`/blogs/${id}`, { method: 'DELETE' }),

  // Inquiries
  getInquiries: () => request('/inquiries'),
  createInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  updateInquiryStatus: (id, status) =>
    request(`/inquiries/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteInquiry: (id) => request(`/inquiries/${id}`, { method: 'DELETE' }),
};
