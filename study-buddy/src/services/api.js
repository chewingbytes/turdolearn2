const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth token
const getToken = () => localStorage.getItem('token');

// Helper function to make authenticated requests
const authRequest = async (url, options = {}) => {
  const token = getToken();
  console.log("TOKEN:", token); // Debugging line to check the token value
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['x-auth-token'] = token;
  }

  return fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
    credentials: 'include',
  });
};

// Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return response.json();
  },

  getUser: async () => {
    const response = await authRequest('/auth/user');
    return response.json();
  },
};

// Profiles API
export const profilesAPI = {
  getAll: async () => {
    const response = await authRequest('/profiles');
    return response.json();
  },

  getById: async (id) => {
    const response = await authRequest(`/profiles/${id}`);
    return response.json();
  },

  create: async (profileData) => {
    const response = await authRequest('/profiles', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
    return response.json();
  },

  update: async (id, profileData) => {
    const response = await authRequest(`/profiles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await authRequest(`/profiles/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};

// Matches API
export const matchesAPI = {
  getAll: async () => {
    const response = await authRequest('/matches');
    return response.json();
  },

  generate: async () => {
    const response = await authRequest('/matches/generate', {
      method: 'POST',
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await authRequest(`/matches/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};

// Study Groups API
export const studyGroupsAPI = {
  getAll: async () => {
    const response = await authRequest('/study-groups');
    return response.json();
  },

  getById: async (id) => {
    const response = await authRequest(`/study-groups/${id}`);
    return response.json();
  },

  create: async (groupData) => {
    const response = await authRequest('/study-groups', {
      method: 'POST',
      body: JSON.stringify(groupData),
    });
    return response.json();
  },

  update: async (id, groupData) => {
    const response = await authRequest(`/study-groups/${id}`, {
      method: 'PUT',
      body: JSON.stringify(groupData),
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await authRequest(`/study-groups/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },
};