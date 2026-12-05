const API_BASE = import.meta.env.VITE_API_URL || '/api';
const TOKEN_STORAGE_KEY = 'fm_admin_token';

export function getAdminToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota / private mode errors
  }
}

async function request(path, options = {}) {
  const token = getAdminToken();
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

  // Auth
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  me: () => request('/auth/me'),

  // Dashboard
  getDashboard: () => request('/dashboard'),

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
