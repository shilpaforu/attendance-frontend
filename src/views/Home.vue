
<script setup>
import { useRouter } from 'vue-router';
import Button from '@/components/ui/Button.vue';

const router = useRouter();

const goBack = () => {
  router.push('/login');
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-yellow-200 to-red-100 px-4 relative">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-800 mb-4">
        Attendance Management System
      </h1>
      <p class="text-gray-600 mb-8">
        Track attendance, manage leaves, and view payslips
      </p>
      <Button variant="primary" @click="goBack">Login</Button>
    </div>
  </div>
</template>