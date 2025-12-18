
<template>
  <div class="flex flex-col min-h-screen mt-[100px] sm:mt-[150px]">
    <!-- Title -->
    <div class="w-full text-center px-4">
      <h2 class="text-5xl font-bold mb-2">{{ $t("team.title") }}</h2>
      <p class="text-gray-500 mb-10 text-3xl">{{ $t("team.text") }}</p>
    </div>

    <!-- Member Detail -->
    <div class="p-4 sm:p-6 mx-auto flex flex-col lg:flex-row gap-6 lg:gap-[70px] items-center lg:items-start">
      <template v-if="member">
        <!-- Photo -->
        <img
            :src="member.photo"
            alt="photo"
            class="w-full max-w-[400px] h-[550px] object-cover rounded-[12px] mb-4"
        />

        <!-- Info -->
        <article class="w-full max-w-[600px] text-center lg:text-left">
          <h1 class="text-2xl sm:text-3xl font-bold mb-2">{{ member.name }}</h1>
          <p class="text-gray-500">{{ $t(`teamMember.${member.id}.role`) }}</p>

          <!-- Social Images -->
          <div class="flex justify-center lg:justify-start gap-2 mb-6">
            <img :src="member.img1" alt="" class="w-8 h-8 sm:w-10 sm:h-10 object-contain"/>
            <img :src="member.img2" alt="" class="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
            <img :src="member.img3" alt="" class="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
            <img :src="member.img5" alt="" class="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
          </div>

          <!-- Button -->
          <router-link to="/team">
            <button
                class="w-[130px] sm:w-[150px] rounded-[8px] mb-[160px] hover:text-[#7E1EF4] duration-300 hover:bg-white border border-[#7E1EF4] text-white h-[42px] sm:h-[46px] bg-[#7E1EF4]"
            >
              {{ $t("team.button") }}
            </button>
          </router-link>
        </article>
      </template>

      <!-- No Member Found -->
      <template v-else>
        <div class="text-center py-10">
          <p class="text-xl text-red-500">A'zo topilmadi</p>
          <router-link to="/" class="text-blue-600 hover:underline mt-4 inline-block">
            Bosh sahifaga qaytish
          </router-link>
        </div>
      </template>
    </div>
  </div>

  <ContactForm />
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed, onMounted } from 'vue'
import { team } from '@/components/data/teamData.js'
import ContactForm from "@/components/Common/ContactForm.vue";

const route = useRoute()
const memberId = computed(() => route.params.id)

onMounted(() => {
  window.scroll(0, 0)
})

const member = computed(() => {
  return team.find((m) => Number(m.id) === Number(memberId.value))
})
</script>