<script setup lang="ts">
import { BaseButton, BaseInput, Google } from '@/shared/ui'
import { ref } from 'vue'
import { useLogin } from '../api/loginQuery'

const login = ref('')
const password = ref('')

const { mutate, error, isPending } = useLogin()
</script>

<template>
  <section
    class="flex h-fit w-1/4 flex-col items-center gap-2 rounded-2xl border border-borders bg-bg-primary/35 p-4 px-8 shadow-lg backdrop-blur-xl"
  >
    <h3>Авторизация</h3>
    <form @submit.prevent="mutate({ login, password })" class="flex w-full flex-col gap-2">
      <BaseInput autofocus v-model:model-value="login" label="Логин" id="login" />
      <BaseInput
        type="password"
        show-password-toggle
        v-model:model-value="password"
        label="Пароль"
        id="password"
        :error="error?.response?.data.error"
      />
      <BaseButton
        type="submit"
        class-name="rounded-lg mt-2"
        aria-label="Sign in"
        :loading="isPending"
      >
        Войти
      </BaseButton>
    </form>
    <footer class="flex w-full flex-col items-center gap-2">
      <div class="flex w-full items-center gap-2 text-txt-secondary">
        <span class="flex-1 border-t"></span>
        <span class="">или</span>
        <span class="flex-1 border-t"></span>
      </div>
      <BaseButton
        aria-label="Sign in with Google"
        type="button"
        color="secondary"
        class-name="rounded-lg mt-2 w-full"
      >
        <div class="flex items-center justify-center gap-2">
          <Google />
          <span> Войти с помощью Google </span>
        </div>
      </BaseButton>
      <div class="flex items-center gap-2">
        <span class="text-txt-secondary">Нет аккаунта?</span>
        <RouterLink to="register" class="">Регистрация</RouterLink>
      </div>
    </footer>
  </section>
</template>
