import axios from 'axios';
import type { LoginRequest, LoginResponse, User, Attendance, Leave } from '@/types';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (data: LoginRequest) => {
    const formData = new URLSearchParams();
    formData.append('username', data.email);  // OAuth2 expects 'username'
    formData.append('password', data.password);

    return api.post<LoginResponse>('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
  },
};

// Users API
export const usersAPI = {
  getMe: () => api.get<User>('/users/me'),
  getAll: () => api.get<User[]>('/users'),
  create: (data: Partial<User>) => api.post<User>('/users', data),
};

// Attendance API
export const attendanceAPI = {
  getAll: (userId?: number) =>
    api.get<Attendance[]>('/attendance', { params: { user_id: userId } }),
  create: (data: Partial<Attendance>) =>
    api.post<Attendance>('/attendance', data),
};

// Leaves API
export const leavesAPI = {
  getAll: (userId?: number) =>
    api.get<Leave[]>('/leaves', { params: { user_id: userId } }),
  create: (data: Partial<Leave>) =>
    api.post<Leave>('/leaves', data),
  approve: (id: number) =>
    api.put<Leave>(`/leaves/${id}/approve`),
  reject: (id: number) =>
    api.put<Leave>(`/leaves/${id}/reject`),
};