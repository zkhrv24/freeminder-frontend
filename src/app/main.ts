import { createApp } from 'vue'
import './styles/style.css'
import App from './App.vue'
import { router } from './routing'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.use(VueQueryPlugin, {
  queryClientConfig: {
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        staleTime: 3600
      },
    },
  },
  enableDevtoolsV6Plugin: true
})

app.mount('#app')
