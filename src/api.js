const API = '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Erreur serveur');
  }
  return data;
}

export const api = {
  register: (name, email, password) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),

  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  getMe: () => request('/auth/me'),

  getProfiles: () => request('/profiles'),

  getQuestions: (profileId) => request(`/profiles/${profileId}/questions`),

  submitExam: (profileId, answers, timeSpent, durationChosen) =>
    request('/exams/submit', {
      method: 'POST',
      body: JSON.stringify({ profileId, answers, timeSpent, durationChosen })
    }),

  getHistory: () => request('/exams/history'),

  getAttempt: (id) => request(`/exams/attempt/${id}`),

  getStats: () => request('/exams/stats'),
};
