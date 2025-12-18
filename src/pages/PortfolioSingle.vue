<template>
  <div class="min-h-screen max-w-[1184px] mx-auto flex flex-col items-center mt-20 justify-center px-4 sm:px-6 lg:px-8">
    <div
        v-if="selected"
        class="flex flex-col md:flex-row items-center gap-8 p-6 sm:p-8 rounded-xl w-full"
    >
      <!-- Image -->
      <div class="w-full md:w-[582px] h-auto md:h-[448px] flex justify-center">
        <img
            :src="selected.image"
            :alt="selected.title"
            class="rounded-xl shadow-lg w-full md:w-[582px] h-auto md:h-[448px] object-cover"
        />
      </div>

      <!-- Text -->
      <div class="flex flex-col items-start gap-4 sm:gap-5 flex-1">
        <h2 class="text-2xl sm:text-3xl font-black text-gray-800 text-center md:text-left">
          {{ selected.title }}
        </h2>
        <p class="text-[#656B71] text-lg sm:text-[24px] leading-relaxed sm:leading-[33.6px] text-center md:text-left">
          {{ $t(selected.descriptionKey) }}
        </p>
        <p class="font-semibold text-gray-700 mb-2 text-center md:text-left">
          Category: {{ selected.category }}
        </p>

        <!-- Go to website button -->
        <a
            :href="selected.link"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-violet-600 hover:bg-violet-700 text-white py-2 px-4 rounded-md transition w-full sm:w-auto text-center"
        >
          Go to website ↗
        </a>
      </div>
    </div>

    <!-- Contact form -->
    <ContactForm class="mt-20 md:mt-0 w-full" />
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { ref, onMounted } from "vue";
import ContactForm from "@/components/Common/ContactForm.vue";

// Rasmlar import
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

const route = useRoute();
const id = Number(route.params.id);
const selected = ref(null);

const portfolio = [
  {
    id: 0,
    image: Sonic,
    title: "Sonic",
    category: "Website",
    link: "https://audio-tech-theta.vercel.app/",
    descriptionKey: "portfolioPage.0.description",
  },
  {
    id: 1,
    image: darkfashion,
    title: "Dark Fashion",
    category: "Web App",
    link: "https://usman-watches-react.vercel.app/",
    descriptionKey: "portfolioPage.1.description",
  },
  {
    id: 2,
    image: photography,
    title: "TURAKHMAT",
    category: "Web App",
    link: "https://photography-ten-sage.vercel.app/",
    descriptionKey: "portfolioPage.2.description",
  },
  {
    id: 3,
    image: keyart,
    title: "KeYart",
    category: "Web App",
    link: "https://www.keyart.uz/",
    descriptionKey: "portfolioPage.3.description",
  },
  {
    id: 4,
    image: suudland,
    title: "Suudland Travel",
    category: "Mobile App",
    link: "https://apps.apple.com/uz/app/suudland-travel/id6448131562",
    descriptionKey: "portfolioPage.4.description",
  },
  {
    id: 5,
    image: kelecek,
    title: "Shop Analitic",
    category: "Mobile App",
    link: "https://play.google.com/store/apps/details?id=com.shvaiberovsa.udpgovkelechek&pli=1",
    descriptionKey: "portfolioPage.5.description",
  },
  {
    id: 6,
    image: avatran,
    title: "Avatran Soul",
    category: "Mobile App",
    link: "https://apps.apple.com/uz/app/avatran-soul/id6461726507",
    descriptionKey: "portfolioPage.6.description",
  },
  {
    id: 7,
    image: invisio,
    title: "Invisio",
    category: "Website",
    link: "https://apps.apple.com/uz/app/invisio/id6741785044",
    descriptionKey: "portfolioPage.7.description",
  },
  {
    id: 8,
    image: ihoreca,
    title: "ihoreca",
    category: "Mobile App",
    link: "https://apps.apple.com/uz/app/ihoreca/id6502435269",
    descriptionKey: "portfolioPage.8.description",
  },
  {
    id: 9,
    image: retype,
    title: "reType",
    category: "Website",
    link: "https://retype-ai.lovable.app/",
    descriptionKey: "portfolioPage.9.description",
  },
  {
    id: 10,
    image: kff,
    title: "KOREAN FENCING FEDERATION",
    category: "Mobile App",
    link: "https://play.google.com/store/apps/details?id=co.kr.kff.kff&hl=en",
    descriptionKey: "portfolioPage.10.description",
  },
  {
    id: 11,
    image: jobs,
    title: "JOBS Clinic",
    category: "Mobile App",
    link: "https://play.google.com/store/apps/details?id=com.exergysystems.jobclinic&pcampaignid=web_share",
    descriptionKey: "portfolioPage.11.description",
  },
];

onMounted(() => {
  selected.value = portfolio[id];
  window.scrollTo(0, 0);
});
</script>

<style scoped>
img {
  transition: transform 0.3s ease;
}
img:hover {
  transform: scale(1.02);
}
</style>
