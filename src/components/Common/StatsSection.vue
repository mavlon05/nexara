<template>
  <section  class="bg-gray-100 min-h-[247px] py-8">
    <div
        class="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center"
    >
      <div
          v-for="(item, index) in stats"
          :key="item.label"
          class="stat-block"
          :ref="(el) => (elRefs[index] = el)"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
          data-aos-duration="800"
      >
        <div class="text-7xl font-bold text-purple-600">
          {{ animatedValues[index] }}
        </div>
        <div class="mt-2 text-gray-500 text-2xl">
          {{ $t(`eventSection.${index}.title`) }}
        </div>
      </div>

    </div>
  </section>
</template>
<script setup>
import { ref, onMounted } from "vue";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import AOS from 'aos'
import 'aos/dist/aos.css'

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 5 },
  { value: 12 },
  { value: 34},
  { value: 4},
];

const animatedValues = ref(stats.map(() => 0));
const elRefs = ref([]);

onMounted(() => {
  AOS.init({
    duration: 1000, // animatsiya davomiyligi
    once: true,     // faqat bir marta ishlasin
  })

  stats.forEach((item, index) => {
    const obj = { val: 0 };

    ScrollTrigger.create({
      trigger: elRefs.value[index],
      start: "top 80%",
      onEnter: () => {
        obj.val = 0;
        gsap.to(obj, {
          val: item.value,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            animatedValues.value[index] = Math.round(obj.val);
          },
        });
      },
      onLeaveBack: () => {
        animatedValues.value[index] = 0;
      },
      toggleActions: "play none none reset",
    });
  });
});
</script>
