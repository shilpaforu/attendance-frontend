<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 via-yellow-200 to-red-100 px-4 relative">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-800 mb-4">
        Attendance Management System
      </h1>
      <p class="text-gray-600 mb-8">
        Track attendance, manage leaves, and view payslips
      </p>
      <router-link
        to="/login"
        class="px-6 py-3 bg-orange-400 text-white rounded-lg hover:bg-orange-600"
      >
        Login
      </router-link>
    </div>
  </div>
</template>