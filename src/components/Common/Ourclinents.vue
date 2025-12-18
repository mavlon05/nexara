<template>
  <div id="clients" class="w-full overflow-hidden bg-white py-20">
    <!-- CONTAINER BOSHI -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col space-y-4 justify-center items-center">
        <h1 class="text-5xl font-bold text-center"> {{$t("ourClients.title")}}</h1>
        <p class="text-[22px] text-gray-500 text-center max-w-3xl">
          {{$t("ourClients.text")}}
        </p>
      </div>

      <div class="relative mt-20 overflow-hidden space-y-5">
        <!-- Gradient edges -->
        <div
            class="absolute left-0 top-0 h-full w-16 sm:w-64 bg-gradient-to-r from-white/95 via-white/70 to-transparent z-10 pointer-events-none"
        />
        <div
            class="absolute right-0 top-0 h-full w-16 sm:w-64 bg-gradient-to-l from-white/95 via-white/70 to-transparent z-10 pointer-events-none"
        />
        <!-- First row -->
        <div
            class="flex w-max animate-marquee pt-3 gap-4 sm:gap-6"
            @mouseenter="isPaused = true"
            @mouseleave="isPaused = false"
            :class="{ paused: isPaused }"
        >
          <template
              v-for="(client, i) in duplicatedClients"
              :key="`top-${client.id}-${i}`"
          >
            <ReviewCard :client="client" />
          </template>
        </div>

        <!-- Second row -->
        <div
            class="flex w-max animate-marquee-reverse pb-5 gap-4 sm:gap-6"
            @mouseenter="isPaused = true"
            @mouseleave="isPaused = false"
            :class="{ paused: isPaused }"
        >
          <template
              v-for="(client, i) in duplicatedClients"
              :key="`bottom-${client.id}-${i}`"
          >
            <ReviewCard :client="client" />
          </template>
        </div>
      </div>
    </div>
    <!-- CONTAINER YAKUNI -->
  </div>
</template>


<script setup>
import ObidjonImg from "@/components/icons/Brat.svg";
import ReviewCard from "@/components/Common/ReviewCard.vue";
import odamP from "@/assets/image/man img picture.jpg"
import SecondImg from "@/assets/image/2manImg.jpg"
import thirdMan from "@/assets/image/ThirtdImgMan.jpg"
import StarIcon from "@/components/icons/stars.svg";
import fouthMan from "@/assets/image/fourthManImg.webp"
import { ref, computed } from "vue";

const isPaused = ref(false);

const clients = [
  {
    id: 1,
    name: "James",
    image: ObidjonImg,
    icon: StarIcon,
    rating: 5,
    description:
      "Working with Nexara was a seamless experience. They delivered our project on time and exceeded our expectations...",
  },
  {
    id: 2,
    name: "Thomas",
    image: odamP,
    icon: StarIcon,
    rating: 5,
    description:
      "The app developed by CodeSpark boosted our user engagement by 60%. Their team is creative...",
  },
  {
    id: 3,
    name: "Brad",
    image: SecondImg,
    icon: StarIcon,
    rating: 5,
    description:
        "Thanks to ByteForge, our e-commerce platform runs faster and smoother. Their backend work is top-notch...",
  },
  {
    id: 4,
    name: "Jack",
    image: thirdMan,
    icon: StarIcon,
    rating: 5,
    description:
      "PixelNest turned our complex idea into a clean, functional product. Their attention to design details made a big difference...",
  },
  {
    id: 5,
    name: "Conti",
    image: fouthMan,
    icon: StarIcon,
    rating: 5,
    description:
      "TechNova's design team truly understood our vision and brought it to life. The UI/UX is stunning and intuitive....",
  },
];

const duplicatedClients = computed(() => [...clients, ...clients]);
</script>

<style scoped>
@keyframes marquee {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes marquee-reverse {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0%);
  }
}

.animate-marquee {
  animation: marquee 80s linear infinite;
}

.animate-marquee-reverse {
  animation: marquee-reverse 80s linear infinite;
}

.paused {
  animation-play-state: paused !important;
}

.line-clamp-4 {
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
