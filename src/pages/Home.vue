<template>
  <div>
    <Header/>
    <AboutUs/>
    <StatsSection/>
    <ServicesSection/>
    <ProcessStepCards/>
    <CPortfolio/>
    <TeamSlider/>
    <TechnologyCategories/>
    <EventsSection/>
    <Ourclinents/>
    <Map/>
    <ContactForm class="mt-[500px]"/>
  </div>
</template>



<script setup>
import Header from "@/components/header/Header.vue";
import ServicesSection from "@/components/Common/ServicesSection.vue";
import StatsSection from "@/components/Common/StatsSection.vue";
import TeamSlider from "@/components/Common/TeamSlider.vue";
import AboutUs from "@/components/Common/AboutUs.vue";
import ContactForm from "@/components/Common/ContactForm.vue";
import CPortfolio from "@/components/Common/CPortfolio.vue";
import Ourclinents from "@/components/Common/Ourclinents.vue";
import {onMounted} from "vue";
import ProcessStepCards from "@/components/Common/ProcessStepCards.vue";
import Map from "@/components/Common/Map.vue"
import TechnologyCategories from "@/components/Common/TechnologyCategories.vue";
import EventsSection from "@/components/Common/EventsSection.vue";
onMounted(() => {
  window.scroll(0,0)
})
</script>


<style lang="scss" scoped></style>
