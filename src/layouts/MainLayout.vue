<template>
  <div class="min-h-screen bg-gradient-to-b from-[#f5e6d3] via-[#e8d4be] via-50% to-[#d4b5a0]">
    <TheHeader />
    <main class="min-h-[calc(100vh-72px)]">
      <RouterView />
    </main>
    <TheFooter />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import TheHeader from '@/components/TheHeader.vue'
import TheFooter from '@/components/TheFooter.vue'
</script>
