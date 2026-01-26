<script setup lang="ts">
import { useAuthStore } from '@/shared/authentication'
import { Loader } from '@/shared/ui'
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { onMounted } from 'vue'

const authStore = useAuthStore()
onMounted(() => {
  authStore.checkAuth()
})
</script>

<template>
  <Loader
    class="absolute top-1/2 right-1/2 size-10 animate-spin"
    v-if="authStore.isLoading && !authStore.isInitialized"
  />
  <RouterView v-else />

  <VueQueryDevtools />
</template>
