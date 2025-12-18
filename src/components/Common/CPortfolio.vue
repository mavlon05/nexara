<template>
  <div id="portfolio" class="w-full mt-10 flex justify-center py-16">
    <div class="w-full max-w-6xl mx-auto px-4 relative">
      <!-- Title -->
      <div class="text-center mb-12" data-aos="fade-down">
        <h2 class="text-5xl font-bold mb-2">{{ $t("portfolio.title") }}</h2>
        <p class="text-gray-600 text-2xl">
          {{ $t("portfolio.text") }}
        </p>
      </div>
      <!-- Portfolio grid -->
      <div
          class="portfolio-grid grid mt-20 gap-6 justify-center"
          :style="{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gridTemplateRows: 'repeat(4, 200px)',
        }"
      >
        <div
            v-for="(item, i) in portfolio"
            :key="i"
            @click="goToDetailPage(i)"
            class="relative rounded-xl overflow-hidden group hover:scale-[1.02] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.4)] cursor-pointer"
            :style="isMobile ? {} : { gridArea: item.area }"
            data-aos="fade-down"
            :data-aos-delay="i * 100"
            data-aos-duration="800"
        >
          <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div class="absolute inset-0">
            <div
                class="w-full h-full bg-black/40 group-hover:bg-black/60 transition duration-300 absolute inset-0 z-0"
            ></div>
            <div
                class="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-black/80 to-transparent z-10"
            ></div>
          </div>
          <div class="absolute bottom-6 left-6 text-white z-20">
            <div
                class="text-sm uppercase bg-white/25 px-3 py-1.5 rounded-md mb-2 w-fit backdrop-blur-sm font-medium"
            >
              {{ item.category }}
            </div>
            <div class="text-xl font-bold leading-tight">
              {{ item.title }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { ref, onMounted, onBeforeUnmount } from "vue";

import Sonic from "../../assets/image/sonic.png";
import darkfashion from "../../assets/image/darkfashion.png";
import retype from "@/assets/image/retype.png";
import kelecek from "@/assets/image/kelecek.png";
import suudland from "@/assets/image/suudland.png";
import avatran from "@/assets/image/avatran.png";
import invisio from "@/assets/image/invisio.webp";
import ihoreca from "@/assets/image/ihoreca.webp";
import kff from "@/assets/image/kff.webp";
import jobs from "@/assets/image/jobs.webp";
import photography from "@/assets/image/photography.png";
import keyart from "@/assets/image/keyart.png";


import AOS from "aos";
import "aos/dist/aos.css";
import ContactForm from "@/components/Common/ContactForm.vue";
import Map from "@/components/Common/Map.vue";

const router = useRouter();
const isMobile = ref(false);

function checkMobile() {
  isMobile.value = window.innerWidth <= 768;
}

onMounted(() => {
  window.scrollTo(0, 0);
  checkMobile();
  window.addEventListener("resize", checkMobile);
  AOS.init({ once: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", checkMobile);
});

function goToDetailPage(index) {
  router.push(`/portfoliosingle/${index}`);
}

const portfolio = [
  { image: Sonic, title: "Sonic", category: "Website", area: "1 / 1 / 3 / 4" },
  { image: darkfashion, title: "Dark Fashion", category: "Web App", area: "1 / 4 / 2 / 6" },
  { image: photography, title: "TURAKHMAT", category: "Web App", area: "1 / 6 / 2 / 8" },
  { image: keyart, title: "KeYart", category: "Web App", area: "2 / 4 / 3 / 6" },
  { image: avatran, title: "Customer Support", category: "Website", area: "2 / 6 / 3 / 8" },
  { image: invisio, title: "Invisio", category: "Mobile App", area: "3 / 1 / 4 / 3" },
  { image: ihoreca, title: "Mobile App", category: "Website", area: "4 / 1 / 5 / 3" },
  { image: retype, title: "reType", category: "Website", area: "3 / 3 / 5 / 6" },
  { image: kff, title: "KOREAN FENCING FEDERATION", category: "Mobile App", area: "3 / 6 / 4 / 8" },
  { image: jobs, title: "JOBS Clinic", category: "Mobile App", area: "4 / 6 / 5 / 8" },
  { image: kelecek, title: "Kelechek", category: "Mobile App", area: "5 / 1 / 5 / 3" },
  { image: suudland, title: "Suudland Travel", category: "Mobile App", area: "5 / 5 / 5 / 3" },






];
</script>

<style scoped>
@media (max-width: 1200px) {
  .portfolio-grid {
    grid-template-columns: repeat(4, 1fr) !important;
    grid-template-rows: repeat(6, 180px) !important;
  }
}

/* Planshet: 769px - 1200px oralig‘i */
@media (max-width: 1200px) and (min-width: 769px) {
  .portfolio-grid {
    grid-template-columns: repeat(2, 1fr) !important;
    grid-template-rows: auto !important;
    gap: 1.5rem !important;
  }
  .portfolio-grid > div {
    grid-area: auto !important;
    height: 250px;
  }
}

/* Mobil: <768px */
@media (max-width: 768px) {
  .portfolio-grid {
    grid-template-columns: 1fr !important;
    grid-template-rows: repeat(10, 200px) !important;
    gap: 1rem !important;
  }
  .portfolio-grid > div {
    grid-area: auto !important;
  }
}

/* Kichik mobil: <480px */
@media (max-width: 480px) {
  .portfolio-grid {
    grid-template-columns: 1fr !important;
    grid-template-rows: repeat(10, 200px) !important;
  }
}

</style>