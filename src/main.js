import './assets/main.css'
import '@/assets/fonts.css'
import 'intl-tel-input/build/css/intlTelInput.css'
import 'leaflet/dist/leaflet.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'

// faqat 1 marta createApp() chaqiramiz
const app = createApp(App)

app.use(router)
app.use(i18n)

app.mount('#app')




