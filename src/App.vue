<template>
  <div id="app" class="font-sans">
    <Navbar />
    <RouterView/>
    <DefaultLayout/>
  </div>
</template>


<script setup>
import Navbar from './components/header/Navbar.vue'
import { RouterView } from 'vue-router'
import DefaultLayout from "@/components/layout/DefaultLayout.vue";
</script>
