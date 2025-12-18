<template>
  <div class="w-full  pt-16 bg-[#F8F9FA]">
    <div
        class="mb-[50px] pl-[180px] pr-[160px] flex justify-between m-auto bg-rgb(243, 244, 246) h-[200px]
      max-lg:flex-col max-lg:items-start max-lg:pl-6 max-lg:pr-6 max-lg:h-auto max-lg:gap-6"
    >
      <!-- Chap blok -->
      <div>
        <img class="w-[140px] h-[30px] mb-[20px]" :src="logo" alt="">
        <p
            class="text-[18px] text-gray-500 font-[500] w-[480px] mb-[65px]
          max-lg:w-full max-lg:text-[16px] max-lg:mb-6"
        >
          {{$t("footer.title")}}
        </p>
        <div class="flex gap-[15px] max-lg:gap-4">
          <a href="https://www.instagram.com/nexara.software_/" target="_blank" rel="noopener noreferrer">
            <Instagram class="hover:text-purple-700 hover:scale-[1.1] transition-all duration-600 w-[30px] h-[30px]" />
          </a>
          <Facebook class="hover:text-purple-700 hover:scale-[1.1] transition-all duration-600 cursor-pointer w-[30px] h-[30px]" />
          <Twitter class="w-[30px] cursor-pointer hover:text-purple-600 transition-all duration-600 hover:scale-[1.1] h-[30px]" />
          <Linkedin class="w-[30px] cursor-pointer hover:text-purple-600 transition-all duration-600 hover:scale-[1.1] h-[30px]" />
          <a href="https://t.me/nexarasoftware" target="_blank" rel="noopener noreferrer">
            <img class="w-[35px] h-[35px] hover:scale-[1.1] transition-all duration-600 hover:text-purple-700" src="../icons/telegram.svg" alt="">
          </a>
        </div>
      </div>

      <!-- Navigatsiya -->
      <div
          data-aos="fade-down" data-aos-delay="200"
          class="max-lg:mt-4 max-lg:flex max-lg:flex-col max-lg:gap-3"
      >
        <p @click="scrollTo('HomeId')" class="mb-[15px] text-[18px] text-gray-500 cursor-pointer transition-all hover:text-purple-600 font-[500] max-lg:mb-0">{{$t("footer.home")}}</p>
        <p @click="scrollTo('aboutUs')" class="mb-[15px] text-[18px] text-gray-500 cursor-pointer transition-all hover:text-purple-600 font-[500] max-lg:mb-0">{{$t("footer.about")}}</p>
        <p @click="scrollTo('closeSer')" class="mb-[15px] text-[18px] text-gray-500 cursor-pointer transition-all hover:text-purple-600 font-[500] max-lg:mb-0">{{$t("footer.service")}}</p>
        <p @click="scrollTo('Portfolio')" class="mb-[15px] text-[18px] text-gray-500 cursor-pointer transition-all hover:text-purple-600 font-[500] max-lg:mb-0">{{$t("footer.portfolio")}}</p>
        <p @click="scrollTo('TeamId')" class="text-[18px] font-[500] cursor-pointer transition-all hover:text-purple-600 text-gray-500">{{$t("footer.team")}}</p>
      </div>

      <!-- Aloqa -->
      <div
          data-aos="fade-down" data-aos-delay="300"
          class="max-lg:mt-4 max-lg:flex max-lg:flex-col max-lg:gap-3"
      >
        <div class="flex items-center gap-[5px] mb-[20px] max-lg:mb-0">
          <EnvelopeIcon class="w-[25px] h-[25px]" />
          <a href="mailto:nexara.software@gmail.com" class="text-[18px] hover:text-purple-500 duration-300 text-gray-500">nexara.software@gmail.com</a>
        </div>
        <div class="flex gap-[5px] mb-[20px] max-lg:mb-0">
          <PhoneIcon class="w-[25px] h-[25px]" />
          <p class="text-[18px] text-gray-500">+998 (90) 044-12-47</p>
        </div>
        <img class="w-[180px] h-[180px] bg-white p-2.5 rounded-2xl max-lg:w-[150px] max-lg:h-[150px]" :src="svgQr" alt="">
      </div>
    </div>

    <!-- Pastki chiziq -->
    <div class="p-8" data-aos="fade-down" data-aos-delay="400">
      <p class="m-auto h-[2px] bg-gray-200"></p>
    </div>

    <!-- Copyright -->
    <p
        class="p-8 text-[17px] mt-[-40px] text-gray-700 m-auto flex justify-end
      max-lg:mt-0 max-lg:justify-center max-lg:text-[14px]"
        data-aos="fade-down" data-aos-delay="500"
    >
        {{$t("footer.bottom")}}
    </p>
  </div>
</template>


<script setup>
import {EnvelopeIcon, PhoneIcon} from "@heroicons/vue/24/solid"
import { Twitter, Linkedin } from 'lucide-vue-next'
import svgQr from "@/assets/SvgFayl/Group (6).png"
import logo from "@/components/icons/nexaralogo.png"
import {Instagram, Facebook} from "lucide-vue-next";
import { onMounted } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'

function  scrollTo(id){
  const saved = document.getElementById(id)
  if (saved){
    saved.scrollIntoView({behavior: "smooth"})
  }
}

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: true
  })
})
</script>

<style lang="scss" scoped>
.box{
  background-color: rgb(243, 244, 246);
}
</style>