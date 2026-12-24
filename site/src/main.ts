import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import { messages } from './content'
import './style.css'
import './print.css'

createApp(App).use(createI18n({
  legacy:false, locale:'zh', fallbackLocale:'en', messages
})).mount('#app')
