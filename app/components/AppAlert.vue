<template>
  <div
    v-if="message"
    :class="[
      'flex items-center p-4 mb-4 rounded-lg border-l-4 shadow-md',
      alertClasses[alertType] || alertClasses.info
    ]"
    role="alert"
  >
    <span class="flex-1">{{ message }}</span>
  </div>
</template>

<script setup lang="ts">
type AlertType = 'success' | 'error' | 'warning' | 'info'

const props = defineProps<{
  alertType?: AlertType
  message: FetchError<any> | undefined
}>()

// Default type is "info"
const alertType = props.alertType || 'info'

// Tailwind classes for each type
const alertClasses: Record<AlertType, string> = {
  success: 'bg-green-100 text-green-800 border-green-500',
  error: 'bg-red-100 text-red-800 border-red-500',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-500',
  info: 'bg-blue-100 text-blue-800 border-blue-500'
}
</script>