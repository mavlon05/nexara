// src/i18n.js
import { createI18n } from 'vue-i18n'
import uz from './locales/uz.json'
import ru from './locales/ru.json'
import en from './locales/en.json'
import kor from './locales/kor.json'

const i18n = createI18n({
    legacy: false,        // ❗ Composition API uchun kerak
    locale: 'uz', // default til
    fallbackLocale: 'uz', // fallback til
    messages: {
        uz,
        ru,
        en,
        kor
    }
})

export default i18n
