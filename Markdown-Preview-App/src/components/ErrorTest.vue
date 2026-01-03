<script setup lang="ts">
import { ref, onMounted } from 'vue'

const shouldError = ref(true)

onMounted(() => {
  if (shouldError.value) {
    throw new Error('Test error from /error-test route!')
  }
})
</script>

<template>
  <div>
    <h1>Error Test Page</h1>
    <p>No error here.</p>
  </div>
</template>
