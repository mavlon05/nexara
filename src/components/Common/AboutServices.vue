<template>
  <div class="mt-20 max-w-6xl mx-auto px-4">
    <!-- Title -->
    <h1
        class="text-4xl font-mono font-bold text-center mb-10"
        data-aos="fade-down"
        data-aos-delay="100"
    >
      Nexara
    </h1>
    <!-- Services list -->
    <div
        v-for="(item, index) in services"
        :key="item.id"
        data-aos="fade-up"
        class="mb-8 flex items-start gap-6 bg-white p-6 rounded-xl shadow transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-xl"
    >
      <!-- Icon -->
      <div
          class="bg-purple-500 rounded-2xl flex justify-center items-center w-[44px] h-[44px] shrink-0"
          data-aos="fade-down"
          :data-aos-delay="index * 100"
          data-aos-duration="700"
      >
        <img :src="item.image" :alt="item.title" class="w-7 h-7 object-contain" />
      </div>

      <!-- Text -->
      <div>
        <h2 class="text-xl font-serif font-semibold mb-2">
          {{ item.title }}
        </h2>
        <p class="text-gray-700 text-justify leading-relaxed">
          {{ item.description }}
        </p>
      </div>
    </div>

  </div>
</template>

<script setup>

import Company from '@/components/icons/comapany.svg'
import SkillsIcon from '@/components/icons/skills.svg'
import TeamIcon from '@/components/icons/team.svg'
import { useI18n } from "vue-i18n";
const { t } = useI18n();
import { computed } from "vue";


const services = computed(() => [
  {
    id: 1,
    image: Company,
    title: t("services[0].title"),
    description: t("services[0].description"),
  },
  {
    id: 2,
    image: SkillsIcon,
    title: t("services[1].title"),
    description: t("services[1].description"),
  },
  {
    id: 3,
    image: TeamIcon,
    title: t("services[2].title"),
    description: t("services[2].description"),
  },
]);
</script>

<style scoped>
/* Optional style tweaks can go here */
</style>
