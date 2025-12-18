<template>
  <nav
      :class="[
      'w-full z-50 transition duration-300 bg-gray-800/80 backdrop-blur-md',
      isScrolled ? 'fixed top-0 left-0' : 'relative'
    ]"
  >
    <div class="mx-auto flex items-center justify-between px-4 py-3 md:py-4">
      <!-- Logo -->
      <router-link to="/" class="flex items-center">
        <img
            class="w-20 h-5 md:w-36 md:h-7"
            src="@/assets/image/Logo.svg"
            alt="Logo"
        />
      </router-link>

      <!-- Desktop Menu -->
      <ul class="hidden md:flex gap-6 text-gray-300 items-center flex-1 justify-center">
        <li v-for="item in menuItems" :key="item.path" class="relative">
          <router-link
              :to="item.path"
              class="text-gray-300 font-medium transition px-2 py-1"
          >
            {{ item.label }}
          </router-link>
        </li>
      </ul>

      <!-- Right side controls -->
      <div class="flex items-center gap-4">
        <LanguageSelect />
        <button
            @click="handleContactClick"
            class="hidden md:block bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
        >
          {{ t("navbar.contact") }}
        </button>

        <!-- Mobile menu button -->
        <button
            @click="toggleMenu"
            class="md:hidden flex items-center focus:outline-none"
            aria-label="Toggle menu"
        >
          <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6 text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
          >
            <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <transition name="fade">
      <div
          v-show="isOpen"
          class="absolute top-full left-0 w-full h-[900px] bg-gray-900/95 backdrop-blur-md z-50 px-6 py-4 md:hidden"
      >
        <ul class="flex flex-col gap-4 text-gray-300">
          <li v-for="item in menuItems" :key="item.path + '-mobile'">
            <router-link
                :to="item.path"
                @click="closeMenu"
                class="block text-gray-300 font-medium transition px-2 py-1"
            >
              {{ item.label }}
            </router-link>
          </li>
          <li class="mt-6">
            <button
                @click="handleContactClick"
                class="bg-purple-600 text-white px-5 py-2 rounded hover:bg-purple-700 transition text-sm w-full"
            >
              {{ t("navbar.contact") }}
            </button>
          </li>
        </ul>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import LanguageSelect from "@/components/Common/LanguageSelect.vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const $route = useRoute();
const router = useRouter();

const isScrolled = ref(false);
const isOpen = ref(false);

// i18n bilan menyu
const menuItems = computed(() => [
  { path: "/", label: t("navbar.home") },
  { path: "/about", label: t("navbar.about") },
  { path: "/services", label: t("navbar.services") },
  { path: "/portfolio", label: t("navbar.portfolio") },
  { path: "/team", label: t("navbar.team") }
]);

// Navbar scroll
const handleScroll = () => {
  isScrolled.value = window.scrollY > 10;
};

// Contact button
const scrollToWithOffset = (id, offset) => {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset + offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
};

const handleContactClick = () => {
  if ($route.path !== "/") {
    router.push("/").then(() => {
      setTimeout(() => {
        scrollToWithOffset("contact", -480);
      }, 300);
    });
  } else {
    scrollToWithOffset("contact", -480);
  }
  closeMenu();
};

// Menu toggle
const toggleMenu = () => {
  isOpen.value = !isOpen.value;
};
const closeMenu = () => {
  isOpen.value = false;
};

// Scroll block when mobile menu open
watch(isOpen, (newVal) => {
  document.body.style.overflow = newVal ? "hidden" : "";
});

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
/* Fade transition for mobile menu */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Style for menu items (desktop) */
nav ul li a {
  position: relative;
  color: #d1d5db; /* Kulrang */
  font-weight: 500;
  transition: all 0.3s ease;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
}

nav ul li a:hover {
  transform: scale(1.05);
}

/* Active menu item styling */
nav ul li a.router-link-active {
  font-weight: 700;
}

nav ul li a.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: #7C3AED;
  border-radius: 2px;
}

/* Mobile menu item styling */
nav .absolute ul li a {
  color: #d1d5db;
  font-weight: 500;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
}

nav .absolute ul li a:hover {
  transform: scale(1.05);
}

/* Mobile active item styling */
nav .absolute ul li a.router-link-active {
  font-weight: 700;
}

nav .absolute ul li a.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: #7C3AED;
  border-radius: 2px;
}
</style>
