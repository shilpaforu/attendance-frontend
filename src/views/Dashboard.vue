<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-orange-100 via-yellow-200 to-red-100">
    <header class="bg-white shadow sticky-top">
      <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-xl font-semibold text-gray-800">Dashboard</h1>
        <button 
          @click="logout"
          class="px-4 py-2 text-sm bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
    <main class="max-w-7xl mx-auto px-4 py-6">
      <p class="text-gray-600">Welcome, {{ authStore.user?.email }}</p>
    </main>
  </div>
</template>