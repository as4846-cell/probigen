// API Service for frontend to communicate with backend
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Get token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Set token in localStorage
const setToken = (token) => {
  localStorage.setItem('token', token);
};

// Remove token from localStorage
const removeToken = () => {
  localStorage.removeItem('token');
};

// Set user in localStorage
const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

// Get user from localStorage
const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Remove user from localStorage
const removeUser = () => {
  localStorage.removeItem('user');
};

// API request helper
const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers
    }
  };

  try {
    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// Authentication API
export const authAPI = {
  // Register new user
  register: async (userData) => {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
    
    if (data.token) {
      setToken(data.token);
      setUser(data.user);
    }
    
    return data;
  },

  // Login user
  login: async (credentials) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    
    if (data.token) {
      setToken(data.token);
      setUser(data.user);
    }
    
    return data;
  },

  // Logout user
  logout: async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } finally {
      removeToken();
      removeUser();
    }
  },

  // Get current user
  getCurrentUser: async () => {
    return await apiRequest('/auth/me');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!getToken();
  },

  // Get stored user data
  getStoredUser: getUser
};

// Case Files API
export const casesAPI = {
  // Create new case file
  create: async (caseData) => {
    return await apiRequest('/cases', {
      method: 'POST',
      body: JSON.stringify(caseData)
    });
  },

  // Get all educational cases
  getAll: async () => {
    return await apiRequest('/cases');
  },

  // Get single case by ID
  getById: async (id) => {
    return await apiRequest(`/cases/${id}`);
  },

  // Get current user's cases
  getMyCases: async () => {
    return await apiRequest('/cases/user/me');
  },

  // Delete case file
  delete: async (id) => {
    return await apiRequest(`/cases/${id}`, {
      method: 'DELETE'
    });
  }
};

// Quiz API
export const quizAPI = {
  // Submit quiz results
  submit: async (quizData) => {
    return await apiRequest('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify(quizData)
    });
  },

  // Get all quiz results
  getResults: async () => {
    return await apiRequest('/quiz/results');
  },

  // Get quiz results for specific case
  getResultsByCase: async (caseId) => {
    return await apiRequest(`/quiz/results/${caseId}`);
  },

  // Get quiz statistics
  getStats: async () => {
    return await apiRequest('/quiz/stats');
  }
};

// Health check
export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_URL.replace('/api', '')}/api/health`);
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    return { status: 'ERROR', message: 'Backend not reachable' };
  }
};

export default {
  authAPI,
  casesAPI,
  quizAPI,
  healthCheck
};
