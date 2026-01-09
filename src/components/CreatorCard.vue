<template>
  <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl px-6 pt-6 pb-5 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-300">
    <div class="flex items-start gap-4">
      <!-- Avatar -->
      <div class="relative flex-shrink-0">
        <div class="w-20 h-20 rounded-full bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] flex items-center justify-center text-white text-2xl font-bold">
          {{ creator.name.charAt(0) }}
        </div>
        <!-- Verified Badge -->
        <div 
          v-if="creator.verified"
          class="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-[#2b7fff] rounded-full border-2 border-white flex items-center justify-center"
        >
          <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </div>
      </div>

      <!-- Info -->
      <div class="flex-1 min-w-0">
        <h3 class="font-bold text-[#101828] text-lg leading-[27px] truncate">{{ creator.name }}</h3>
        <div class="flex items-center gap-3 text-sm text-[#4a5565] mt-1 leading-5">
          <span>{{ creator.tracks }} tracks</span>
          <span class="text-[#4a5565]">•</span>
          <span>{{ formatFollowers(creator.followers) }} followers</span>
        </div>
        
        <!-- Follow Button -->
        <button 
          class="mt-4 inline-flex items-center gap-2 pl-4 pr-4 h-9 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white text-sm font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[36px]"
          @click="$emit('follow', creator)"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
          </svg>
          Follow
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  creator: {
    type: Object,
    required: true
  }
})

defineEmits(['follow'])

function formatFollowers(count) {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + 'M'
  } else if (count >= 1000) {
    return (count / 1000).toFixed(0) + 'K'
  }
  return count.toString()
}
</script>
