import axios, { type AxiosRequestHeaders } from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '';

export const api = axios.create({
  baseURL,
  withCredentials: true,
});

let authToken: string | null = (typeof window !== 'undefined' && localStorage.getItem('playbook-token')) || null;

export const setAuthToken = (token?: string | null) => {
  authToken = token ?? null;
  if (typeof window === 'undefined') {
    return;
  }
  if (authToken) {
    localStorage.setItem('playbook-token', authToken);
  } else {
    localStorage.removeItem('playbook-token');
  }
};

api.interceptors.request.use((config) => {
  if (authToken) {
    const headers = (config.headers || {}) as AxiosRequestHeaders;
    headers.Authorization = `Bearer ${authToken}`;
    config.headers = headers;
  }
  return config;
});


