<template>
  <div class="relative">
    <div class="absolute inset-y-0 left-4 flex items-center pointer-events-none">
      <svg class="w-4 h-4 text-[#364153]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
    </div>
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="placeholder"
      class="w-full pl-11 pr-10 py-2.5 bg-white/60 backdrop-blur-sm border border-white/20 rounded-full shadow-lg text-sm text-[#364153] placeholder-[#364153]/60 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/30 focus:border-[#8b5a3c]/50 transition-all duration-200 min-h-[40px]"
      @input="$emit('search', searchQuery)"
      @keyup.enter="$emit('submit', searchQuery)"
    />
    <Transition
      enter-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <button 
        v-if="searchQuery"
        class="absolute inset-y-0 right-3 flex items-center text-[#364153]/60 hover:text-[#364153] transition-colors min-w-[24px] min-h-[24px]"
        @click="clearSearch"
        aria-label="Clear search"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  placeholder: {
    type: String,
    default: 'Search tracks, artists, or playlists...'
  }
})

const emit = defineEmits(['search', 'submit'])

const searchQuery = ref('')

function clearSearch() {
  searchQuery.value = ''
  emit('search', '')
}
</script>
