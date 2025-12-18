<template>
  <div data-aos="fade-up" class="max-w-[1400px] rounded-[32px] pt-[42px] mt-20 h-auto m-auto">
    <div class="w-full text-center">
      <p class="text-[43px] font-[700]">{{ $t("aboutUs.title") }}</p>
      <p class="mb-[50px] text-gray-600">
        {{ $t("aboutUs.text") }}
      </p>

      <!-- SWIPER -->
      <Swiper
          :modules="[Autoplay, Pagination, EffectCoverflow]"
          :slides-per-view="1"
          :space-between="0"
          :loop="true"
          :centered-slides="true"
          effect="coverflow"
          :coverflow-effect="{
          rotate: 0,
          stretch: 0,
          depth: 250,
          modifier: 1.5,
          slideShadows: false
        }"
          :autoplay="{ delay: 2500, disableOnInteraction: false }"
          :breakpoints="{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }"
          pagination
          class="max-w-[1500px] sm:max-w-full rounded-[24px] mx-auto mb-[70px]"
      >
        <SwiperSlide
            v-for="(item, index) in swiperImages"
            :key="index"
            class="rounded-[24px] overflow-hidden"
        >
          <img
              class="w-full h-[500px]  xl:pl-[0px] pl-0 smm:pl-[10px] xl:pr-[0px] smm:pr-[10px] sm:h-[350px] rounded-[24px] md:h-[420px] lg:h-[500px] object-cover"
              :src="item.img"
              alt="About Us Image"
          />
        </SwiperSlide>
      </Swiper>




      <div class="rounded-[24px] max-w-[1100px] m-auto text-center">
        <img
            class="w-[140px] h-[35px] mb-[25px] mx-auto"
            :src="logoImg"
            alt="Nexara Logo"
        />

        <p
            class="text-[22px] mb-[35px] max-w-[1100px] mx-auto leading-[1.8] text-gray-700"
        >
          {{ $t("aboutUs.desc") }}
        </p>

        <button
            class="text-white mb-[70px] hover:text-purple-600 hover:bg-white duration-300 transition-all border border-purple-600 w-[200px] rounded-[14px] h-[55px] bg-purple-600 mx-auto block font-medium"
        >
          {{ $t("aboutUs.button") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import frame from "@/assets/image/aboutIMAGES.jpg";
import frame1 from "@/assets/image/aboutIMAGES2.jpg";
import frame2 from "@/assets/image/aboutIMAGES3.jpg";
import AboutImg from "@/assets/image/AboutUsImg2.jpg";
import AboutImg2 from "@/assets/image/AboutUsImage.jpg";
import AboutImg3 from "@/assets/image/photo_1_2025-08-24_15-07-53.jpg";
import AboutImg4 from "@/assets/image/photo_2_2025-08-24_15-07-53.jpg";
import AboutImg5 from "@/assets/image/photo_3_2025-08-24_15-07-53.jpg";


import logoImg from '@/assets/image/LogoNexara.png';
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Pagination, EffectCoverflow } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow"; // 3D uchun MUHIM!

const swiperImages = [
  { img: AboutImg },
  { img: AboutImg2 },
  { img: frame },
  { img: AboutImg3 },
  { img: AboutImg4 },
  { img: AboutImg5 },
  { img: frame1 },
  { img: frame2 },
];
</script>

<style scoped>
.swiper-slide img {
  transition: transform 0.5s ease;
}
</style>
