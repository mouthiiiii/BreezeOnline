import './demo/mockApi.js' // 展示模式才會生效，必須是第一個 import
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import { createI18n } from 'vue-i18n'
import { locale as zh_TW } from './lang/zh-TW.js'
import { locale as en } from './lang/en'

const pinia = createPinia()
const app = createApp(App)
const i18n = createI18n({
  legacy: false,
  locale: sessionStorage.getItem('lang') || 'zh_TW', //設定本地語言種類
  fallbackLocale: 'zh_TW',
  messages: {
    en,
    zh_TW
  }
})

app
  .use(i18n)
  .use(pinia)
  .use(router)
  .mount('#app')
