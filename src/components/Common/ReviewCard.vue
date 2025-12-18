<template>
  <div
      class="bg-gradient-to-l from-[#f9f3ff] to-white p-6 rounded-2xl shadow-md w-[400px] shrink-0"
      data-aos="fade-down"
      data-aos-delay="100"
      data-aos-duration="800"
      data-aos-easing="ease-out-cubic"
  >
    <div class="flex items-center gap-4 mb-4">
      <img
          :src="client.image"
          alt="Client"
          class="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <h3 class="font-semibold text-lg">{{ client.name }}</h3>
        <div class="flex mt-1">
          <!-- To‘liq yulduzlar -->
          <img
              v-for="n in client.rating"
              :key="'full-' + n"
              :src="client.icon"
              alt="star"
              class="w-4 h-4"
          />
          <!-- Bo‘sh yulduzlar -->
          <img
              v-for="n in 5 - client.rating"
              :key="'empty-' + n"
              :src="StarEmptyIcon"
              alt="star"
              class="w-4 h-4 opacity-40"
          />
        </div>
      </div>
    </div>
    <p class="text-base leading-relaxed line-clamp-4">
      {{ client.description }}
    </p>
  </div>
</template>

<script setup>
  import StarEmptyIcon from "@/components/icons/star.svg";
  import { onMounted } from 'vue'
  import AOS from 'aos'
  import 'aos/dist/aos.css'
  defineProps(["client"]);


  onMounted(() => {
    AOS.init({
      duration: 800,  // animatsiya davomiyligi (ms)
      once: true,     // faqat   bir marta ishlasin
    })
  })
  </script>
  