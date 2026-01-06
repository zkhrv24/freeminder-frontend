<script setup lang="ts">
import NavigationMenu from './NavigationMenu.vue'
</script>

<template>
  <div class="flex h-full w-full gap-4 p-4">
    <NavigationMenu />

    <RouterView v-slot="{ Component }">
      <Transition
        appear
        appear-from-class="translate-x-96"
        appear-active-class="transition-all duration-300"
        appear-to-class="translate-x-0"
      >
        <component :is="Component" />
      </Transition>
    </RouterView>
  </div>
</template>
