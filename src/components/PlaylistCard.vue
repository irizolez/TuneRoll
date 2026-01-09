<template>
  <RouterLink 
    :to="`/playlist/${playlist.id}`"
    class="group block bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1"
  >
    <!-- Cover Image Grid -->
    <div class="relative aspect-square bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] p-4">
      <div class="grid grid-cols-2 gap-2 h-full">
        <div 
          v-for="index in 4" 
          :key="index"
          class="bg-white/20 rounded-lg flex items-center justify-center"
        >
          <svg class="w-8 h-8 text-white/60" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
        </div>
      </div>
      
      <!-- Play Overlay -->
      <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
        <div class="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transform scale-90 group-hover:scale-100 transition-transform duration-300">
          <svg class="w-6 h-6 text-[#6b4423] ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- Info -->
    <div class="p-4">
      <h3 class="font-bold text-[#101828] truncate group-hover:text-[#6b4423] transition-colors duration-200 leading-6">
        {{ playlist.name }}
      </h3>
      <p class="text-sm text-[#4a5565] mt-1 leading-5">{{ playlist.tracks.length }} tracks</p>
      <p class="text-xs text-[#6a7282] mt-1 leading-4">By {{ playlist.creator }}</p>
    </div>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  playlist: {
    type: Object,
    required: true
  }
})
</script>
