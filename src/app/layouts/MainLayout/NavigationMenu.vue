<script setup lang="ts">
import { BaseButton, Freeminder, Settings, Sidebar, SignOut } from '@/shared/ui'
import { ref } from 'vue'
import { useLogout } from './api'
import { PROTECTED_ROUTES } from '@/shared/routing'

const isSideMenuOpen = ref(true)

const { mutate: logout, isPending } = useLogout()

const routes = Object.values(PROTECTED_ROUTES)
</script>

<template>
  <Transition
    appear
    appear-from-class="-translate-x-96"
    appear-active-class="transition-all duration-300"
    appear-to-class="translate-x-0"
  >
    <aside
      :class="`${isSideMenuOpen ? 'w-[12%]' : 'w-[3%]'} flex flex-col justify-between transition-all duration-300`"
    >
      <div class="flex flex-col gap-12">
        <header
          :class="`flex h-7 items-center ${isSideMenuOpen ? 'justify-between' : 'justify-center'} `"
        >
          <h1 v-if="isSideMenuOpen" class="m-0 flex items-center gap-2 text-xl tracking-wide">
            <Freeminder />
            <span class="truncate">FREEMINDER</span>
          </h1>
          <BaseButton
            color="secondary"
            variant="ghost"
            @click="isSideMenuOpen = !isSideMenuOpen"
            class-name="p-0 m-0"
            :aria-label="isSideMenuOpen ? 'Свернуть меню' : 'Развернуть меню'"
          >
            <Sidebar :aria-hidden="true" class="size-5" />
          </BaseButton>
        </header>

        <section class="w-full">
          <ul class="flex w-full flex-col gap-2">
            <li v-for="route in routes" :key="route.name" class="flex h-10">
              <RouterLink
                :to="route.path"
                :class="`flex ${isSideMenuOpen ? 'justify-start' : 'justify-center'} transition-custom w-full items-center gap-2 p-1 text-txt-secondary duration-300 hover:bg-bg-primary/40 focus:bg-bg-primary/45 focus:shadow focus:ring-borders`"
                active-class="text-txt-primary font-semibold bg-bg-primary/50 hover:bg-bg-primary/70 focus:bg-bg-primary/85 shadow focus:ring-txt-secondary/30"
              >
                <component :is="route.meta.icon" class="size-5 min-w-5" />
                <span v-if="isSideMenuOpen" class="truncate">{{ route.meta.nameRus }}</span>
              </RouterLink>
            </li>
          </ul>
        </section>
      </div>

      <section class="base-block flex flex-col items-center gap-2 overflow-hidden rounded-lg p-2">
        <div class="flex w-full flex-col items-center border-b border-txt-secondary pb-2">
          <RouterLink
            :to="{ path: '/settings' }"
            class="flex justify-center gap-2 p-1 text-txt-secondary hover:bg-txt-secondary/15 focus:bg-txt-secondary/20"
          >
            <Settings />
            <span v-if="isSideMenuOpen">Настройки</span>
          </RouterLink>
        </div>
        <BaseButton
          color="secondary"
          variant="ghost"
          @click="() => logout()"
          :loading="isPending"
          class-name="p-1"
          content-class-name="flex gap-2 text-txt-secondary justify-center"
          :aria-label="isSideMenuOpen ? 'Свернуть меню' : 'Развернуть меню'"
        >
          <SignOut />
          <span v-if="isSideMenuOpen">Выйти</span>
        </BaseButton>
      </section>
    </aside>
  </Transition>
</template>

<style scoped>
.transition-custom {
  transition-property:
    color, background-color, border-color, outline-color, text-decoration-color, fill, stroke,
    --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, box-shadow;
  transition-timing-function: var(
    --tw-ease,
    var(--default-transition-timing-function) /* cubic-bezier(0.4, 0, 0.2, 1) */
  );
  transition-duration: 300ms;
}
</style>
