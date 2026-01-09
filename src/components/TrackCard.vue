<template>
  <div class="group bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl p-5 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1">
    <!-- Album Art -->
    <div class="relative mb-4">
      <div 
        :class="[
          'w-full aspect-square rounded-[14px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] flex items-center justify-center overflow-hidden',
          !track.coverUrl && colorClass
        ]"
      >
        <!-- Cover Image if available -->
        <img 
          v-if="track.coverUrl" 
          :src="track.coverUrl" 
          :alt="track.title"
          class="w-full h-full object-cover"
        />
        <!-- Vinyl Record Design (fallback) -->
        <div v-else class="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center">
          <div class="w-8 h-8 rounded-full bg-black/50"></div>
        </div>
      </div>
      
      <!-- Play Button Overlay (inline play) -->
      <button 
        class="absolute bottom-2 right-2 w-10 h-10 bg-white rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 min-h-[44px] min-w-[44px]"
        @click.stop="$emit('play', track)"
        aria-label="Play track"
      >
        <svg class="w-4 h-4 text-[#6b4423] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
      </button>

      <!-- Fullscreen Player Button -->
      <RouterLink 
        :to="`/player/full/${track.id}`"
        class="absolute top-2 right-2 w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/60"
        @click.stop
        aria-label="Open fullscreen player"
      >
        <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
        </svg>
      </RouterLink>
    </div>

    <!-- Track Info -->
    <div class="space-y-1 overflow-hidden">
      <h3 class="font-bold text-[#101828] text-lg leading-[27px] truncate">{{ track.title }}</h3>
      <p class="text-[#4a5565] text-sm leading-5 truncate">{{ track.artist }}</p>
    </div>

    <!-- Meta Info -->
    <div class="flex items-center justify-between mt-3 text-xs text-[#6a7282] leading-4">
      <div class="flex items-center gap-1">
        <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
        </svg>
        <span>{{ formatPlays(track.plays) }}</span>
      </div>
      <span>{{ track.duration }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  track: {
    type: Object,
    required: true
  }
})

defineEmits(['play'])

const colors = [
  'bg-[#8b5a3c]',
  'bg-[#6b4423]',
  'bg-[#9b7653]',
  'bg-[#7a4a2f]',
  'bg-[#5a3a1f]',
  'bg-[#a0826d]'
]

const colorClass = computed(() => {
  const index = (props.track.id - 1) % colors.length
  return colors[index]
})

function formatPlays(plays) {
  if (plays >= 1000000) {
    return (plays / 1000000).toFixed(1) + 'M'
  } else if (plays >= 1000) {
    return (plays / 1000).toFixed(1) + 'K'
  }
  return plays.toString()
}
</script>
