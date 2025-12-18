<template>
  <div class="map-container w-full max-w-6xl mx-auto h-[500px] overflow-hidden px-8 md:px-6 sm:px-4">
    <div class="w-full h-full flex flex-col">
      <!-- H1 -->
      <div data-aos="fade-down" class="h-[100px] flex items-center justify-center">
        <h1 class="text-5xl font-bold">{{$t("map.title")}}</h1>
      </div>
      <!-- IFRAME -->
      <div data-aos="fade-up" class="flex-1">
        <iframe
            src="https://yandex.uz/map-widget/v1/?ll=69.243840%2C41.314760&z=16&mode=search&text=Nexara%20Software"
            width="100%"
            height="100%"
            frameborder="0"
            allowfullscreen="true"
            style="position:relative;"
        ></iframe>
      </div>
    </div>
  </div>
</template>



<style scoped>
@media (max-width: 1024px) {
  .map-container {
    height: 400px !important;
  }
  .map-container h1 {
    font-size: 2.5rem !important; /* ~40px */
  }
}

@media (max-width: 768px) {
  .map-container {
    height: 350px !important;
  }
  .map-container h1 {
    font-size: 2rem !important; /* ~32px */
    text-align: center;
    padding: 0 10px;
  }
}

@media (max-width: 480px) {
  .map-container {
    height: 300px !important;
  }
  .map-container h1 {
    font-size: 1.5rem !important; /* ~24px */
  }
}
</style>

<script setup lang="ts">
</script>
