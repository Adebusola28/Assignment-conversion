<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { AlertTriangle } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-background">
    <div class="text-center space-y-4 p-8">
      <AlertTriangle class="w-12 h-12 mx-auto text-destructive" aria-hidden="true" />
      <h1 class="text-3xl font-bold">404 - Page Not Found</h1>
      <p class="text-muted-foreground">The page you're looking for doesn't exist.</p>
      <Button as-child>
        <RouterLink to="/" aria-label="Go back to home">
          Go Home
        </RouterLink>
      </Button>
    </div>
  </div>
</template>
