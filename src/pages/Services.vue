<template>
  <section id="closeSer" class="py-16 mt-10 bg-white">
    <div class="max-w-6xl mx-auto px-4 text-center">

      <!-- Title & Subtitle -->
      <div
          class="flex flex-col space-y-4 justify-center items-center"
          data-aos="fade-down"
      >
        <h1 class="font-bold sm:text-5xl text-3xl">{{$t("serviceSection.title")}}</h1>
        <p class="text-[22px] text-gray-500 sm:text-[22px] text-base">
          {{$t("serviceSection.text")}}
        </p>
      </div>

      <!-- Video Section -->
      <div
          class="relative w-full max-w-[1100px] mx-auto mt-10 rounded-xl shadow-lg overflow-hidden aspect-video sm:h-[400px] md:h-[500px] lg:h-[600px] p-4 sm:p-8"
          data-aos="fade-down"
      >
        <!-- Video as background -->
        <video
            class="absolute top-0 left-0 w-full h-full object-cover"
            autoplay
            muted
            loop
            playsinline
        >
          <source src="https://sgjksnpjllcugasriejo.supabase.co/storage/v1/object/sign/videos/service.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lYThhYmE0OS1lY2MyLTQ3MDMtODc4Ny0zZTdmNGJkY2I5YzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3Mvc2VydmljZS5tcDQiLCJpYXQiOjE3NTQ2NTAxODQsImV4cCI6MTc4NjE4NjE4NH0.CxCEXGkWRwT1TPdM8Tcj692mHp5cWPtvjmV7q4kq7_o" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <!-- Overlay -->
        <div class="absolute top-0 left-0 w-full h-full bg-black/30 z-[1]"></div>

        <!-- Slot Content -->
        <div class="relative z-[2] flex items-center justify-center h-full w-full text-white text-2xl font-medium text-center">
          <slot />
        </div>
      </div>

      <!-- Services Grid -->
      <div
          class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 place-items-center"
      >
        <div
            v-for="(service, i) in services"
            :key="service.title"
            class="w-full max-w-[550px]"
            data-aos="fade-down"
            :data-aos-delay="i * 150"
            data-aos-duration="800"
        >
          <div
              class="bg-gradient-to-t from-gray-100 to-white rounded-xl p-6 border
                transition-transform duration-500
                hover:shadow-2xl hover:-translate-y-2 hover:scale-105 will-change-transform"
          >
            <div class="flex items-start gap-4">
              <div class="p-2 rounded-lg text-white" :class="service.iconBg">
                <component :is="service.icon" class="w-6 h-6" />
              </div>
              <div class="text-left">
                <h3 class="text-2xl font-semibold text-gray-900 sm:text-2xl text-lg">
                  {{ $t(service.titleKey) }}
                </h3>
                <p class="mt-2 text-gray-600 text-lg sm:text-lg text-sm">
                  {{ $t(service.descriptionKey) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
  <ContactForm/>
</template>

<script setup>
import {Globe, Paintbrush, Smartphone, LaptopMinimal, Box, Bot} from "lucide-vue-next";
import ContactForm from "@/components/Common/ContactForm.vue";
import {onMounted} from "vue";
import AOS from 'aos'
import 'aos/dist/aos.css'
import TechnologyCategories from "@/components/Common/TechnologyCategories.vue";
onMounted(()=>{
  window.scrollTo(0,0);
})
const services = [
  {
    titleKey: "serviceCard.0.title",
    descriptionKey: "serviceCard.0.description",
    icon: Globe,
    iconBg: "bg-purple-500",
  },
  {
    titleKey: "serviceCard.1.title",
    descriptionKey: "serviceCard.1.description",
    icon: Paintbrush,
    iconBg: "bg-purple-500",
  },
  {
    titleKey: "serviceCard.2.title",
    descriptionKey: "serviceCard.2.description",
    icon: Smartphone,
    iconBg: "bg-purple-500",
  },
  {
    titleKey: "serviceCard.3.title",
    descriptionKey: "serviceCard.3.description",
    icon: LaptopMinimal,
    iconBg: "bg-purple-500",
  },
  {
    titleKey: "serviceCard.4.title",
    descriptionKey: "serviceCard.4.description",
    icon: Box,
    iconBg: "bg-purple-500",
  },
  {
    titleKey: "serviceCard.5.title",
    descriptionKey: "serviceCard.5.description",
    icon: Bot,
    iconBg: "bg-purple-500",
  },
];

onMounted(() => {
  AOS.init({ once: true }) // faqat bir marta animatsiya bo'lishi uchun
})
</script>
