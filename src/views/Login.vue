<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');

const handleLogin = async () => {
  loading.value = true;
  error.value = '';

  const success = await authStore.login({
    email: email.value,
    password: password.value,
  });

  loading.value = false;

  if (success) {
    router.push('/dashboard');
  } else {
    error.value = 'Invalid email or password';
  }
};

const goBack = () => {
  router.push('/');
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-yellow-200 to-red-100 px-4 relative">
        <router-link to="/" class="absolute top-4 right-4 text-blue-600 hover:underline">
          ← Back to Home
        </router-link>
    <div id="login-card" class="bg-white/95 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-md border-2 border-white/30">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-100 to-yellow-200 rounded-2xl mb-4 shadow-md">
          <svg class="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h1 class="text-3xl font-bold bg-gradient-to-r from-orange-600 via-yellow-500 to-red-500 bg-clip-text text-transparent mb-2 shoadow-xl">Welcome Back</h1>
        <p class="text-orange-600/70 text-sm font-medium">Sign in to your account</p>
      </div>
      
      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-sm font-semibold text-orange-700 mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-400 transition-all duration-200 bg-gradient-to-r from-orange-50 to-red-50 placeholder:text-brown-200/60 text-orange-900 font-medium"
            placeholder="admin@test.com"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-orange-700 mb-2">Password</label>
          <input
            v-model="password"
            type="password"
            required
            class="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-400 transition-all duration-200 bg-gradient-to-r from-orange-50 to-red-50 placeholder:text-brown-200/60 text-orange-900 font-medium"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-gradient-to-r from-orange-200 via-yellow-200 to-red-200 text-yellow-800 py-3.5 rounded-xl font-bold shadow-lg shadow-orange-500/50 hover:shadow-xl hover:shadow-orange-500/60 hover:from-orange-300 hover:via-yellow-300 hover:to-red-400 disabled:from-gray-400 disabled:via-gray-400 disabled:to-gray-400 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span v-if="!loading">Sign In</span>
          <span v-else class="flex items-center justify-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Signing in...
          </span>
        </button>

        <div v-if="error" class="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center space-x-2 shadow-md">
          <svg class="w-5 h-5 flex-shrink-0 text-red-600" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
          <span class="font-medium">{{ error }}</span>

        </div>
      </form>
    </div>
  </div>
</template>