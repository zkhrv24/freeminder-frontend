<script setup lang="ts">
import { Freeminder } from '@/shared/ui'
</script>

<template>
  <main
    class="relative flex h-full w-full items-center justify-center bg-linear-to-br from-bg-secondary from-5% to-bg-tertiary"
  >
    <h1 class="absolute top-0 right-1/2 flex items-center gap-2 translate-x-1/2 text-2xl tracking-wide">
      <Freeminder />
      <span>FREEMINDER</span>
    </h1>
    <RouterView/>
  </main>
</template>
