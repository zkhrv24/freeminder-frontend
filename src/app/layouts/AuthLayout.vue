<script setup lang="ts">
import { Freeminder } from '@/shared/ui'
</script>

<template>
  <main class="relative flex h-full w-full items-center justify-center">
    <h1
      class="absolute top-0 right-1/2 flex translate-x-1/2 items-center gap-2 text-2xl tracking-wide"
    >
      <Freeminder />
      <span>FREEMINDER</span>
    </h1>
    <RouterView v-slot="{ Component }">
      <Transition
        appear
        appear-from-class="translate-y-96"
        appear-active-class="transition-all duration-300"
        appear-to-class="translate-y-0"
      >
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
</template>
