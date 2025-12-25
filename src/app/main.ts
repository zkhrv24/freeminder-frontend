import { createApp } from 'vue'
import './styles/style.css'
import App from './App.vue'
import { router } from './routing'
import { VueQueryPlugin } from '@tanstack/vue-query'

const app = createApp(App)

app.use(router)

app.use(VueQueryPlugin, {
  queryClientConfig: {
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
      },
    },
  },
})

app.mount('#app')
