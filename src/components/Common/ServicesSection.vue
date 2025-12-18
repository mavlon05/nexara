<template>
  <section id="closeSer" class="py-16 mt-10 bg-white">
    <div class="max-w-6xl mx-auto px-4 text-center">

      <!-- Title & Subtitle -->
      <div
          class="flex flex-col space-y-4 justify-center items-center"
          data-aos="fade-down"
      >
        <h1 class="text-5xl font-bold sm:text-5xl text-3xl">{{$t("serviceSection.title")}}</h1>
        <p class="text-[22px] text-gray-500 sm:text-[22px] text-base">
          {{$t("serviceSection.text")}}
        </p>
      </div>


      <!-- Services Grid -->
        <div
          class="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 place-items-center"
      >
        <!-- Service Card -->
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
                   transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
                   hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transform"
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
        <!-- End Service Card -->
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from "vue-i18n";

import { Globe, Paintbrush, Smartphone, Bot, Box, LaptopMinimal } from "lucide-vue-next";
import {onMounted} from "vue";
import AOS from 'aos'
import 'aos/dist/aos.css'
onMounted(()=>{
  window.scrollTo(0,0);
})
const { t } = useI18n();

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
