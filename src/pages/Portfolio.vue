<template>
  <div id="portfolio" class="w-full mt-10 flex justify-center py-16">
    <div class="w-full max-w-6xl mx-auto px-4 relative">

      <!-- Title -->
      <div class="text-center mb-12" data-aos="fade-down">
        <h2 class="text-5xl font-bold mb-2">{{ $t("portfolio.title") }}</h2>
        <p class="text-gray-600 text-2xl">{{ $t("portfolio.text") }}</p>
      </div>

      <!-- Video section -->
      <div
          class="relative w-full max-w-[1100px] mx-auto mt-10 rounded-xl shadow-lg overflow-hidden aspect-video sm:h-[400px] md:h-[500px] lg:h-[600px] p-4 sm:p-8"
          data-aos="fade-down"
      >
        <video
            class="absolute top-0 left-0 w-full h-full object-cover"
            autoplay
            muted
            loop
            playsinline
        >
          <source
              src="https://sgjksnpjllcugasriejo.supabase.co/storage/v1/object/sign/videos/portfolio.mp4"
              type="video/mp4"
          />
        </video>
        <div class="absolute top-0 left-0 w-full h-full bg-black/30 z-[1]"></div>
        <div
            class="relative z-[2] flex items-center justify-center h-full w-full text-white text-lg sm:text-xl md:text-2xl font-medium text-center p-4"
        >
          <slot />
        </div>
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
            :key="item.id"
            @click="goToDetailPage(item.id)"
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
            <div class="w-full h-full bg-black/40 group-hover:bg-black/60 transition duration-300 absolute inset-0 z-0"></div>
            <div class="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
          </div>
          <div class="absolute bottom-6 left-6 text-white z-20">
            <div class="text-sm uppercase bg-white/25 px-3 py-1.5 rounded-md mb-2 w-fit backdrop-blur-sm font-medium">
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

  <Map />
  <ContactForm class="mt-[500px]" />
</template>

<script setup>
import { useRouter } from "vue-router";
import { ref, onMounted, onBeforeUnmount } from "vue";
import AOS from "aos";
import "aos/dist/aos.css";

import Sonic from "@/assets/image/sonic.png";
import darkfashion from "@/assets/image/darkfashion.png";
import retype from "@/assets/image/retype.png";
import suudland from "@/assets/image/suudland.png";
import kelecek from "@/assets/image/kelecek.png";
import avatran from "@/assets/image/avatran.png";
import invisio from "@/assets/image/invisio.webp";
import ihoreca from "@/assets/image/ihoreca.webp";
import kff from "@/assets/image/kff.webp";
import jobs from "@/assets/image/jobs.webp";
import photography from "@/assets/image/photography.png";
import keyart from "@/assets/image/keyart.png";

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

function goToDetailPage(id) {
  router.push(`/portfoliosingle/${id}`);
}

const portfolio = [
  { id: 0, image: Sonic, title: "Sonic", category: "Website", area: "1 / 1 / 3 / 4" },
  { id: 1, image: darkfashion, title: "Dark Fashion", category: "Web App", area: "1 / 4 / 2 / 6" },
  { id: 2, image: photography, title: "TURAKHMAT", category: "Web App", area: "1 / 6 / 2 / 8" },
  { id: 3, image: keyart, title: "KeYart", category: "Web App", area: "2 / 4 / 3 / 6" },
  { id: 4, image: avatran, title: "Avatran Soul", category: "Mobile App", area: "2 / 6 / 3 / 8" },
  { id: 5, image: invisio, title: "Invisio", category: "Website", area: "3 / 1 / 4 / 3" },
  { id: 6, image: ihoreca, title: "ihoreca", category: "Mobile App", area: "4 / 1 / 5 / 3" },
  { id: 7, image: retype, title: "reType", category: "Website", area: "3 / 3 / 5 / 6" },
  { id: 8, image: kff, title: "KOREAN FENCING FEDERATION", category: "Mobile App", area: "3 / 6 / 4 / 8" },
  { id: 9, image: jobs, title: "JOBS Clinic", category: "Mobile App", area: "4 / 6 / 5 / 8" },
  { id: 10, image: kelecek, title: "Kelechek", category: "Mobile App", area: "5 / 1 / 5 / 3" },
  { id: 11, image: suudland, title: "Suudland Travel", category: "Mobile App", area: "5 / 3 / 5 / 6" },
];
</script>
