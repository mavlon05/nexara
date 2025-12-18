<template>
  <div class="relative py-24 px-4 sm:py-32 md:py-40 lg:py-48 max-[430px]:py-16">
    <div class="max-w-6xl mx-auto flex flex-col items-center text-center space-y-6 px-4 sm:px-6 lg:px-8">
      <div class="space-y-6 mt-0 xl:mt-0 smm:mt-[60px] ">
        <h1
            class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-[430px]:text-2xl"
        >
          {{ $t("hero.title") }}
          <span
              id="animatedHighlight"
              class="px-1 rounded-lg cursor-pointer bg-transparent text-white"
          >
            {{ $t("hero.title1") }}
          </span>
          {{ $t("hero.title2") }}
        </h1>
        <p
            class="text-sm sm:text-base md:text-lg text-white max-[430px]:text-xs max-[430px]:leading-snug"
        >
          {{ $t("hero.subtitle") }}
          <br class="hidden sm:inline" />
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'


const leftLoco = ref(null)
const rightLoco = ref(null)

onMounted(() => {
  gsap.from(leftLoco.value, {
    duration: 3,
    x: 70,
    y: 20,
    opacity: 1
  })
  gsap.from(rightLoco.value, {
    duration: 3,
    x: -40,
    y: 0,
    ease: 'power3.out',
    opacity: 1
  })
})

onMounted(() => {
  const el = document.getElementById('animatedHighlight')
  const text = el.innerText
  el.innerHTML = ''

  let i = 0
  const interval = setInterval(() => {
    el.innerHTML = `
      <mark style="background-color: #c4b5fd; color: black; padding: 0 2px; border-radius: 5px;">
        ${text.slice(0, i)}
      </mark>${text.slice(i)}
    `
    i++
    if (i > text.length) clearInterval(interval)
  }, 100)
})
</script>

<style scoped>
@keyframes animatedHighlight {
  0% {
    background-color: transparent;
    color: inherit;
  }
  100% {
    background-color: rgba(147, 51, 234, 0.3);
    color: inherit;
  }
}

.animatedHighlight {
  animation: animatedHighlight 1.5s ease-in-out forwards;
  border-radius: 0.375rem;
}
</style>
