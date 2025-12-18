  <template>
    <div class="relative inline-block">
      <button
          @click="toggleDropdown"
          class="flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-gray-200 bg-white cursor-pointer transition-all duration-200 min-w-20 hover:border-gray-300 hover:shadow-sm"
          :class="{ 'border-gray-400': isOpen }"
      >
        <img
            :src="selectedLanguage.flag"
            :alt="selectedLanguage.name + ' flag'"
            class="w-4 h-3 rounded-sm object-cover"
        />
        <span class="text-sm font-medium text-gray-700">{{ selectedLanguage.code }}</span>
        <svg
            class="w-3 h-3 transition-transform duration-200 text-gray-500"
            :class="{ 'rotate-180': isOpen }"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
        >
          <polyline points="6,9 12,15 18,9"></polyline>
        </svg>
      </button>

      <div
          v-if="isOpen"
          class="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden min-w-32 py-1"
      >
        <button
            v-for="language in languages"
            :key="language.code"
            @click="selectLanguage(language)"
            class="flex items-center gap-2 w-full px-3 py-2 border-none bg-transparent cursor-pointer transition-colors duration-200 text-left hover:bg-gray-50"
            :class="{ 'bg-blue-50 text-blue-600': selectedLanguage.code === language.code }"
        >
          <img
              :src="language.flag"
              :alt="language.name + ' flag'"
              class="w-4 h-3 rounded-sm object-cover flex-shrink-0"
          />
          <span
              class="text-sm text-gray-700 whitespace-nowrap"
              :class="{ 'text-blue-600 font-medium': selectedLanguage.code === language.code }"
          >
            {{ language.name }}
          </span>
        </button>
      </div>
    </div>
  </template>

  <script setup>
  import { ref, onMounted, onUnmounted, watch } from 'vue'
  import { useI18n } from 'vue-i18n'

  const isOpen = ref(false)

  // i18n locale
  const { locale } = useI18n()

  const languages = [
    { code: 'uz', name: 'O`zbek', flag: 'https://flagcdn.com/w20/uz.png' },
    { code: 'ru', name: 'Русский', flag: 'https://flagcdn.com/w20/ru.png' },
    { code: 'en', name: 'English', flag: 'https://flagcdn.com/w20/us.png' },
    { code: 'kor', name: 'Korean', flag: 'https://flagcdn.com/w20/kr.png' }
  ]

  // tanlangan tilni doim locale ga qarab olish
  const selectedLanguage = ref(languages[0])

  // locale o'zgarsa selectedLanguage ham yangilansin
  watch(locale, (newLocale) => {
    const found = languages.find(lang => lang.code === newLocale)
    if (found) selectedLanguage.value = found
  })

  // Default tilni o‘rnatish
  selectedLanguage.value = languages.find(lang => lang.code === locale.value) || languages[0]

  const toggleDropdown = () => {
    isOpen.value = !isOpen.value
  }

  const selectLanguage = (language) => {
    selectedLanguage.value = language
    locale.value = language.code.toLowerCase()
    isOpen.value = false
  }

  const closeDropdown = (event) => {
    if (!event.target.closest('.relative')) {
      isOpen.value = false
    }
  }

  onMounted(() => {
    document.addEventListener('click', closeDropdown)
  })

  onUnmounted(() => {
    document.removeEventListener('click', closeDropdown)
  })
  </script>

