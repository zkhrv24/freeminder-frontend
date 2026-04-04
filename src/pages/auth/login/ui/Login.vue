<script setup lang="ts">
import { ref } from 'vue'
import { useLogin } from '../api/loginQuery'
import { Button, InputText, Message, Password } from 'primevue'

const login = ref('')
const password = ref('')

const { mutate, error, isPending } = useLogin()
</script>

<template>
  <section
    class="flex h-fit w-1/4 flex-col items-center gap-2 rounded-2xl border border-borders bg-bg-primary/35 p-4 px-8 shadow-lg backdrop-blur-xl"
  >
    <h3>Авторизация</h3>
    <form class="flex w-full flex-col gap-2" @submit.prevent="mutate({ login, password })">
      <!-- <BaseInput autofocus v-model:model-value="login" label="Логин" id="login" /> -->
      <div class="flex flex-col gap-1">
        <label for="login">Логин</label>
        <InputText id="login" v-model="login" autofocus :invalid="!!error?.response?.data.error" />
        <Message v-if="error?.response?.data.error" severity="error" size="small" variant="simple">
          {{ error?.response?.data.error }}
        </Message>
      </div>

      <div class="flex flex-col gap-1">
        <label for="password">Пароль</label>
        <Password
          id="password"
          v-model="password"
          autofocus
          :invalid="!!error?.response?.data.error"
          toggle-mask
          :feedback="false"
          fluid
        />
        <Message v-if="error?.response?.data.error" severity="error" size="small" variant="simple">
          {{ error?.response?.data.error }}
        </Message>
      </div>
      <Button type="submit" label="Войти" :loading="isPending" />
    </form>
    <footer class="flex w-full flex-col items-center gap-2">
      <div class="flex w-full items-center gap-2 text-txt-secondary">
        <span class="flex-1 border-t"></span>
        <span class="">или</span>
        <span class="flex-1 border-t"></span>
      </div>
      <Button
        severity="secondary"
        label="Войти с помощью Google"
        icon="pi pi-google"
        class="w-full"
      />
      <div class="flex items-center gap-2">
        <span class="text-txt-secondary">Нет аккаунта?</span>
        <RouterLink to="register" class="">Регистрация</RouterLink>
      </div>
    </footer>
  </section>
</template>
