<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'button',
  variant: 'primary',
  disabled: false,
  loading: false,
  block: false
})

const variantClasses = {
  primary: 'bg-orange-400 text-white hover:bg-orange-600',
  secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
  danger: 'bg-red-500 text-white hover:bg-red-600',
  ghost: 'bg-transparent text-orange-500 hover:bg-orange-50',
  outline: 'bg-transparent text-orange-500 border border-orange-400 hover:bg-orange-50'
}

const buttonClasses = computed(() => [
  // Base
  'inline-flex items-center justify-center gap-2 px-5 py-2.5 font-semibold rounded-lg cursor-pointer transition-colors duration-200',
  // Focus
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2',
  // Variant
  variantClasses[props.variant],
  // Block
  props.block && 'w-full',
  // Disabled
  (props.disabled || props.loading) && 'bg-gray-300 text-gray-500 cursor-not-allowed hover:bg-gray-300'
])
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="buttonClasses"
  >
    <!-- Loading Spinner -->
    <svg
      v-if="loading"
      class="w-5 h-5 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" class="opacity-30" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    
    <!-- Left Icon Slot -->
    <span v-if="$slots.leftIcon && !loading">
      <slot name="leftIcon" />
    </span>
    
    <!-- Content -->
    <span>
      <slot />
    </span>
    
    <!-- Right Icon Slot -->
    <span v-if="$slots.rightIcon">
      <slot name="rightIcon" />
    </span>
  </button>
</template>