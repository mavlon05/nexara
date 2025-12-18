<template>
  <div>
    <Navbar/>
    <main>
      <slot />
    </main>
    <Footer/>
  </div>
</template>

<script setup>
import Navbar from "@/components/header/Navbar.vue";
import Footer from "@/components/layout/Footer.vue"
</script>
