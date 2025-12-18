<template>
  <div class="w-full flex justify-center relative">
    <div
        class="flex justify-center gap-20 p-6 rounded-xl max-w-7xl w-full items-center
           max-[430px]:gap-8 max-[430px]:p-4"
    >
      <div
          class="flex flex-col absolute cursor-pointer items-center gap-6 w-full md:w-auto"
      >
        <!-- CTA buttons -->
        <div
            class="flex items-center mt-20 sm:mt-3 md:mt-7 lg:-mt-36
               sm:flex-row gap-4 justify-center max-[430px]:gap-2"
        >
          <button
              @click="scrollToWithOffset('contact', -400)"
              class="bg-purple-500 hover:border-purple-500 border text-white px-5 py-3 rounded-2xl
                 transition duration-300 hover:text-purple-500 hover:bg-white hover:scale-105
                 max-[430px]:px-3 max-[430px]:py-2 max-[430px]:text-sm"
          >
            {{ $t("hero.buttons.consultation") }}
          </button>

          <button
              @click="scrollToWithOffset('portfolio', -80)"
              class="group flex gap-2 items-center justify-center font-medium border border-blue-100
                 px-5 rounded-2xl py-3 text-white hover:text-purple-700 transition duration-300
                 hover:border-purple-600 hover:bg-blue-50 hover:scale-105
                 max-[430px]:px-3 max-[430px]:py-2 max-[430px]:text-sm"
          >
            {{ $t("hero.buttons.viewWork") }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'

const rightCard = ref(null)

onMounted(() => {
  gsap.from(rightCard.value, {
    duration: 3,
    x: -40,
    y: -50,
    ease: 'power3.out',
    opacity: 1
  })
})

const scrollToWithOffset = (id: string, offset: number) => {
  const el = document.getElementById(id)
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}
</script>

<style scoped>
.mySwiper {
  align-items: center;
}
</style>
