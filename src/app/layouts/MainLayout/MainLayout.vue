<script setup lang="ts">
import NavigationMenu from './NavigationMenu.vue'
</script>

<template>
  <div class="flex h-full w-full gap-4 p-4">
    <NavigationMenu />

    <RouterView v-slot="{ Component }">
      <Transition
        mode="out-in"
        enter-from-class="translate-x-96 opacity-0"
        enter-active-class="transition-all duration-300"
        enter-to-class="translate-x-0 opacity-100"
        leave-from-class="translate-x-0 opacity-100"
        leave-active-class="transition-all duration-300"
        leave-to-class="translate-x-96 opacity-0"
      >
        <component :is="Component" />
      </Transition>
    </RouterView>
  </div>
</template>
