<template>
  <div id="TeamId" class="w-full py-12 mt-12 px-4 md:px-16  text-center">
    <h1 data-aos="fade-down" class="text-5xl font-bold mb-2">{{$t("teamPage.title")}}</h1>
    <p data-aos="fade-down" class="text-gray-500 mb-10 text-2xl">{{$t("teamPage.text")}}</p>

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
        <source src="https://sgjksnpjllcugasriejo.supabase.co/storage/v1/object/sign/videos/team.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lYThhYmE0OS1lY2MyLTQ3MDMtODc4Ny0zZTdmNGJkY2I5YzkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlb3MvdGVhbS5tcDQiLCJpYXQiOjE3NTQ2NTAyMDAsImV4cCI6MTc4NjE4NjIwMH0.ibjjecMXjQPKMHGI0DO-7Nfcfh7BDnOXPdCHtm1XaF0" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <!-- Optional: Overlay for better text visibility -->
      <div class="absolute top-0 left-0 w-full h-full  z-[1]"></div>

      <!-- Content over video -->
      <!-- Content over video -->
      <div class="relative z-[2] flex items-center justify-center h-full w-full text-white text-2xl font-medium text-center">
        <slot />
      </div>
    </div>


    <div id="TeamId" class="w-full  py-12 mt-[100px] px-4 md:px-16 text-center">
      <h2 data-aos="fade-down" class="text-5xl font-bold mb-2">{{$t("teamPage.title")}}</h2>
      <p data-aos="fade-down" class="text-gray-500 mb-10 text-3xl">{{$t("teamPage.text")}}</p>

      <div data-aos="fade-up"
          class="grid gap-6 max-w-[1550px] mx-auto
             grid-cols-1
             sm:grid-cols-2
             md:grid-cols-4"
      >
        <div
            v-for="member in team"
            :key="member.id"
            class="rounded-2xl overflow-hidden shadow-lg bg-white h-[500px]"
        >
          <router-link :to="`/team/${member.id}`" class="block relative w-full h-full">
            <img
                :src="member.photo"
                :alt="member.name"
                class="w-full h-full object-cover rounded-2xl"
            />
            <div class="absolute bottom-4 left-4 flex flex-col gap-2">
            <span class="bg-black/40 text-white text-sm px-3 py-1 rounded-full w-max">
              {{ member.name }}
            </span>
              <span class="bg-black/40 text-white text-sm px-3 py-1 rounded-full w-max">
              {{ member.bio }}
            </span>
            </div>
          </router-link>
        </div>
      </div>
    </div>

  </div>
  <Map/>

  <ContactForm class="mt-[500px]" />
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { onMounted } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'


import { team } from "@/components/data/teamData.js"
import ContactForm from "@/components/Common/ContactForm.vue";
import Map from "@/components/Common/Map.vue";
onMounted(()=>{
  window.scrollTo(0,0);
})
const modules = [Navigation, Pagination, Autoplay]
</script>

<style scoped>
.swiper-button-next,
.swiper-button-prev {
  background: #a78bfa;
  border-radius: 9999px;
  width: 40px;
  height: 40px;
  color: white;
  top: 40%;
}

.swiper-button-next::after,
.swiper-button-prev::after {
  font-size: 16px;
}

.swiper-pagination-bullet {
  background: #d8b4fe;
  opacity: 1;
}

.swiper-pagination-bullet-active {
  background: #8b5cf6;
}
</style>
