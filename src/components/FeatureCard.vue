<template>
  <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl px-8 pt-8 pb-7 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.01]">
    <!-- Icon -->
    <div class="w-16 h-16 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] flex items-center justify-center mb-6">
      <slot name="icon">
        <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </slot>
    </div>
    
    <!-- Title -->
    <h3 class="text-2xl font-bold text-[#101828] leading-[32px] mb-3">{{ title }}</h3>
    
    <!-- Description -->
    <p class="text-[#4a5565] text-base leading-6">{{ description }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
})
</script>
