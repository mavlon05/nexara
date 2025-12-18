<template>
  <div class="w-full m-auto bg-gray-100 px-2 py-10">

    <!-- Title -->
    <div data-aos="fade-down" class="max-w-[1350px] text-center m-auto">
      <h2 class="xxl:text-4xl lg:text-3xl smm:text-2xl text-4xl font-[600] mb-2">
        {{$t("softwareProcess.title")}}
      </h2>
      <p class="text-[18px] text-gray-500">
        {{$t("softwareProcess.text")}}
      </p>
    </div>

    <!-- Cards -->
    <!-- Cards -->
    <div data-aos="fade-up" class="pt-10 max-w-[1200px] m-auto flex xxl:flex smm:block">
      <div
          v-for="item in fouerCards"
          :key="item.id"
          @click="clickCard(item.id)"
          class="cursor-pointer flex lg:flex smm:block border rounded-[15px] bg-white overflow-hidden duration-300 transition-all"
          :class="{
        'w-[600px] h-[350px]': isOpen(item.id) && !isMobile,
        'w-[220px] h-[350px]': !isOpen(item.id) && !isMobile,
        'w-full': isMobile
      }"
      >
        <!-- Number -->
        <p :class="['text-[50px] font-[600] p-4', isOpen(item.id) ? 'text-purple-600' : 'text-gray-600']">
          {{ item.number }}
        </p>

        <!-- Desktop text + image -->
        <div v-if="!isMobile && isOpen(item.id)" class="flex">
          <div class="flex-1 pr-[10px]">
            <p class="text-lg pl-[30px] xxl:mt-[30px] mt-[30px] lg:mt-[20px] font-semibold">
              {{ $t(`process.${item.id}.pi1`) }}
            </p>
            <p class="text-gray-500 w-[170px] mt-[80px]">
              {{ $t(`process.${item.id}.pi2`) }}
            </p>
          </div>
          <img
              v-if="item.img"
              :src="item.img"
              alt=""
              class="w-[300px] pr-[5px] h-[340px] mt-[5px] rounded-[10px]"
          />
        </div>


        <!-- Mobile accordion -->
        <div
            v-if="isMobile"
            class="overflow-hidden transition-all duration-500"
            :class="isOpen(item.id) ? 'xxl:pl-[0] lg:pl-[50px] pl-0 md:pl-[5px]  smm:pl-[10px] xxl:pr-[0] lg:pr-[50px] pr-0 md:pr-[5px] smm:pr-[10px]  max-h-[600px] -mt-[0px]' : 'max-h-0 p-0'"
        >
          <p class="text-lg font-semibold">{{ item.pi1 }}</p>
          <p class="text-gray-500">{{ item.pi2 }}</p>
          <img
              v-if="item.img"
              :src="item.img"
              alt=""
              class="xxl:w-[1000px] md:w-[900px] h-[490px] rounded mt-3 object-cover"
          />
        </div>


      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import twoGuysW from "@/assets/image/building.jpg";
import planning from "@/assets/image/paintingWord.jpg";
import rightSide from "@/assets/image/rightSideLimg.avif";
import infront from "@/assets/image/infrontLImg.webp";

const fouerCards = [
  { id: 1, number: "01", img: twoGuysW },
  { id: 2, number: "02", img: planning },
  { id: 3, number: "03", img: rightSide },
  { id: 4, number: "04", img: infront }
];

const MOBILE_BREAKPOINT = 1502;
const nowOpenCard = ref(1);
const isMobile = ref(window.innerWidth <= MOBILE_BREAKPOINT);

function updateIsMobile() {
  isMobile.value = window.innerWidth <= MOBILE_BREAKPOINT;
}

onMounted(() => {
  updateIsMobile();
  window.addEventListener("resize", updateIsMobile);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateIsMobile);
});

function clickCard(id) {
  if (isOpen(id)) return;
  nowOpenCard.value = id;
}

function isOpen(id) {
  return nowOpenCard.value === id;
}
</script>
