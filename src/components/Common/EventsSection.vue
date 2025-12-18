<template>

  <section ref="container" class="relative pt-[100px] pb-[600px]">
    <div class="max-w-[800px] m-auto text-center mb-[60px] font-[600]">
      <p class="text-[46px]">
        {{$t("events.title")}}
      </p>
      <p class="text-[22px] text-gray-500 text-center">
        {{$t("events.text")}}
      </p>
    </div>
    <div
        v-for="(step, idx) in company"
        :key="idx"
        class="max-w-[1300px] xl:max-w-[1300px] md:max-w-[1000px] smm:max-w-[700px] rounded-[23px] mb-[0px] h-[450px] m-auto bg-white shadow-xl xl:flex smm:block xxl:pl-[0px] sm:pl-[150px] smm:pl-[40px] flex items-center justify-center gap-10"
        :ref="el => stepRefs[idx] = el"
    >
      <!-- Step Number -->
      <div class="xxl:mt-[0px] smm:mt-[-30px] flex-shrink-0 w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg">
        {{ idx + 1 }}
      </div>

      <!-- Text Content -->
      <div class="max-w-md xxl:mb-[0] smm:mb-[20px]">
        <h2 class="text-4xl font-bold mb-4 opacity-0 translate-y-8">{{ step.title }}</h2>
        <p class="text-gray-500 text-lg opacity-0 translate-y-8">{{ $t(`company.${step.id}.desc`) }}</p>
      </div>

      <!-- Image -->
      <div class="w-1/3 xxl:w-1/3 sm:w-[400px] smm:w-[300px] rounded-xl shadow-lg">
        <img
            :src="step.img"
            alt=""
            class=" xxl:h-[300px] smm:h-[170px] w-full xxl:w-full smm:w-[400px] h-[300px] object-cover scale-105"
        />
      </div>
    </div>
  </section>


</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import odoo from '@/assets/image/odoo.webp'
import bilz from '@/assets/image/BILIIZ.png'
import amazon from '@/assets/image/amazon.webp'
import ftp from '@/assets/image/FPTIMG.png'

gsap.registerPlugin(ScrollTrigger)

const company = [
  {
    id: 1,
    img: odoo,
    title: 'Odoo',
    desc: 'Odoo is a platform that provides ERP solutions for companies.'
  },
  {
    id: 2,
    img: bilz,
    title: 'Bilz',
    desc: 'Bilz offers advanced technologies for business automation.'
  },
  {
    id: 3,
    img: amazon,
    title: 'Amazon',
    desc: 'Amazon is one of the largest e-commerce platforms in the world..'
  },
  {
    id: 4,
    img: ftp,
    title: 'FTP',
    desc: 'FTP is your reliable partner in data exchange and transfer.'
  }
]

const stepRefs = ref([])
const imageRefs = ref([])
const container = ref(null)

onMounted(async () => {
  await nextTick()

  stepRefs.value.forEach((section, i) => {
    // Pin section
    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom+=100 top',
      pin: true,
      pinSpacing: false,
      scrub: true
    })

    // Fade in text
    const title = section.querySelector('h2')
    const desc = section.querySelector('p')
    gsap.fromTo(
        [title, desc],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
    )

    // Parallax image

  })
})
</script>

<style scoped>
section {
  background-color: #f9f9f9;
}
</style>
