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
  <!-- <Transition
    mode="out-in"
    appear-from-class="opacity-0"
    appear-to-class="opacity-100"
    appear-active-class="transition-opacity duration-300"
    leave-from-class="opacity-100"
    leave-active-class="transition-opacity duration-300"
    leave-to-class="opacity-0"
  > -->
    <Loader
      class="absolute top-1/2 right-1/2 size-10 animate-spin"
      v-if="authStore.isLoading && !authStore.isInitialized"
    />
    <RouterView v-else />
  <!-- </Transition> -->

  <VueQueryDevtools />
</template>
