<template>
  <div id="TeamId" class="w-full bg-gray-100 py-12 mt-[100px] px-4 md:px-16 text-center">
    <!-- Title -->
    <h2 class="text-5xl font-bold mb-2">{{ $t("team.title") }}</h2>
    <p class="text-gray-500 mb-10 text-3xl">{{ $t("team.text") }}</p>

    <!-- Swiper -->
    <Swiper
        :modules="[Autoplay]"
        :slides-per-view="1"
        :space-between="20"
        :loop="true"
        :looped-slides="team.length"
        :free-mode="true"
        :speed="4000"
        :autoplay="{ delay: 1, disableOnInteraction: false }"
        :allow-touch-move="false"
        :breakpoints="{
        640: { slidesPerView: 2, spaceBetween: 30 },
        1024: { slidesPerView: 4, spaceBetween: 40 }
      }"
        class="max-w-[1550px] mx-auto"
    >
      <!-- Team member card -->
      <SwiperSlide
          v-for="member in team"
          :key="member.id"
          class="rounded-2xl overflow-hidden shadow-lg bg-white h-[500px]"
      >
        <router-link :to="`/team/${member.id}`" class="block relative w-full h-full">
          <!-- Photo -->
          <img
              :src="member.photo"
              :alt="member.name"
              class="w-full h-[500px] ob object-cover rounded-2xl"
          />

          <!-- Info -->
          <div class="absolute bottom-4 left-4 flex flex-col gap-2">
            <span class="bg-black/40 text-white text-sm px-3 py-1 rounded-full w-max">
              {{ member.name }}
            </span>
            <span class="bg-black/40 text-white text-sm px-3 py-1 rounded-full w-max">
              {{ member.bio }}
            </span>
          </div>
        </router-link>
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup>
import { team } from "@/components/data/teamData.js"
import { Swiper, SwiperSlide } from "swiper/vue"
import { Autoplay } from "swiper/modules"
import "swiper/css"
</script>
