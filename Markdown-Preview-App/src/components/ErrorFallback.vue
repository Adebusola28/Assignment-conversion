<script setup lang="ts">
import { AlertCircle } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'

interface Props {
  error: Error | null
}

defineProps<Props>()
const emit = defineEmits<{
  reset: []
}>()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-background">
    <div class="text-center space-y-4 p-8 border rounded-lg max-w-md w-full">
      <AlertCircle class="w-12 h-12 mx-auto text-destructive" aria-hidden="true" />
      <h2 class="text-2xl font-bold">Something went wrong!</h2>
      <p class="text-muted-foreground">
        {{ error?.message || 'An unexpected error occurred.' }}
      </p>
      <Button @click="emit('reset')" aria-label="Try again">
        Try Again
      </Button>
    </div>
  </div>
</template>
