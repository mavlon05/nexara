<template>
  <div class="">
    <Abouthero/>
    <AboutServices/>
    <TechnologyCategories/>
    <EventsSection/>
    <ContactForm/>
  </div>
</template>


<script setup>
import {onMounted} from "vue";
onMounted(() => {
  window.scroll(0,0)
})
import Abouthero from "@/components/Common/Abouthero.vue";
import AboutServices from "@/components/Common/AboutServices.vue";
import ContactForm from "@/components/Common/ContactForm.vue";
import TechnologyCategories from "@/components/Common/TechnologyCategories.vue";
import EventsSection from "@/components/Common/EventsSection.vue";
</script>

<style lang="scss" scoped>

</style>