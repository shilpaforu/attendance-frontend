import { defineStore } from 'pinia';
import { ref } from 'vue';
import { authAPI, usersAPI } from '@/services/api';
import type { User, LoginRequest } from '@/types';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));
  const isAuthenticated = ref<boolean>(!!token.value);

  const login = async (credentials: LoginRequest) => {
    try {
      const response = await authAPI.login(credentials);
      token.value = response.data.access_token;
      localStorage.setItem('token', token.value);
      isAuthenticated.value = true;

      // Fetch user info
      await fetchUser();
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const fetchUser = async () => {
    try {
      const response = await usersAPI.getMe();
      user.value = response.data;
    } catch (error) {
      console.error('Failed to fetch user:', error);
      logout();
    }
  };

  const logout = () => {
    user.value = null;
    token.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem('token');
  };

  return {
    user,
    token,
    isAuthenticated,
    login,
    fetchUser,
    logout,
  };
});