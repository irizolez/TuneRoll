<template>
  <div class="relative">
    <!-- Glow Effect -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] blur-3xl opacity-20 rounded-full scale-90"></div>
    
    <!-- Vinyl Record -->
    <div 
      :class="[
        'relative w-full aspect-square rounded-full shadow-[0_25px_50px_rgba(0,0,0,0.15)]',
        isPlaying ? 'animate-spin-slow' : ''
      ]"
    >
      <!-- Base Black Vinyl -->
      <div class="absolute inset-0 rounded-full bg-gradient-to-br from-[#1a1a1a] via-[#0d0d0d] to-black"></div>
      
      <!-- Outer Shine -->
      <div class="absolute inset-[2.5%] rounded-full border border-[#3a3a3a]/50"></div>
      
      <!-- Grooves - Multiple rings -->
      <div 
        v-for="i in 16" 
        :key="i"
        class="absolute rounded-full border border-[#2a2a2a]/60"
        :style="{
          inset: `${6 + i * 1.5}%`
        }"
      ></div>
      
      <!-- Center Label Area -->
      <div class="absolute inset-[32%] rounded-full bg-gradient-to-br from-[#8b5a3c] via-[#7a4a2f] to-[#6b4423] shadow-inner">
        <!-- Inner ring on label -->
        <div class="absolute inset-[15%] rounded-full border-2 border-white/20"></div>
        <!-- Center hole -->
        <div class="absolute inset-[40%] rounded-full bg-gradient-to-br from-[#1a1a1a] to-black shadow-lg"></div>
      </div>
      
      <!-- Highlight/Shine Effect -->
      <div class="absolute inset-0 rounded-full bg-gradient-to-br from-white/5 via-transparent to-transparent"></div>
      <div class="absolute inset-0 rounded-full bg-gradient-to-tl from-white/3 via-transparent to-transparent"></div>
    </div>
    
    <!-- Tonearm (positioned above vinyl with z-index) -->
    <div class="absolute -top-10 -right-6 transform origin-top rotate-[35deg] z-10">
      <!-- Arm base/pivot -->
      <div class="relative">
        <!-- Pivot point -->
        <div class="w-6 h-6 bg-gradient-to-br from-[#4a5565] via-[#364153] to-[#1e2939] rounded-full shadow-lg border border-[#4a5565]/50 flex items-center justify-center">
          <div class="w-2 h-2 rounded-full bg-gradient-to-br from-[#6a7282] to-black"></div>
        </div>
        <!-- Main arm -->
        <div class="absolute top-5 left-1/2 -translate-x-1/2 w-2 h-52 bg-gradient-to-b from-[#4a5565] via-[#364153] to-[#1e2939] rounded-full shadow-[2px_4px_8px_rgba(0,0,0,0.3)]"></div>
        <!-- Headshell -->
        <div class="absolute top-[220px] left-1/2 -translate-x-1/2 w-4 h-6 bg-gradient-to-b from-[#364153] to-[#1e2939] rounded-sm shadow-md"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isPlaying: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.animate-spin-slow {
  animation: spin 4s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
