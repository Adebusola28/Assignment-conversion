<script setup lang="ts">
import { onErrorCaptured, ref } from 'vue'
import ErrorFallback from '@/components/ErrorFallback.vue'

const hasError = ref(false)
const error = ref<Error | null>(null)

onErrorCaptured((err) => {
  hasError.value = true
  error.value = err instanceof Error ? err : new Error(String(err))
  console.error('Error caught:', err)
  return false
})

const handleReset = () => {
  hasError.value = false
  error.value = null
}
</script>

<template>
  <ErrorFallback
    v-if="hasError"
    :error="error"
    @reset="handleReset"
  />
  <div v-else class="min-h-screen bg-background">
    <RouterView />
  </div>
</template>
