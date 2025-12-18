<template >
  <div id="HomeId">
    <AnimatedBackground class="h-[800px]">
      <Banner />
        <Herosection />
    </AnimatedBackground>
  </div>
</template>




<script setup>
import AnimatedBackground from '@/components/header/AnimatedBackground.vue'
import Banner from '@/components/header/Banner.vue'
import Herosection from "@/components/header/Herosection.vue"
</script>
