<template>
  <Transition
    enter-active-class="transition-transform duration-300 ease-out"
    enter-from-class="translate-y-full"
    enter-to-class="translate-y-0"
    leave-active-class="transition-transform duration-200 ease-in"
    leave-from-class="translate-y-0"
    leave-to-class="translate-y-full"
  >
    <div 
      v-if="currentTrack"
      class="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-white shadow-[0_-4px_20px_rgba(0,0,0,0.3)] z-50"
    >
      <!-- Progress Bar -->
      <div 
        class="h-1 bg-[#364153] cursor-pointer group relative"
        @click="seekTo"
        role="slider"
        :aria-valuenow="currentTime"
        :aria-valuemax="duration"
        aria-label="Track progress"
      >
        <div 
          class="h-full bg-gradient-to-r from-[#8b5a3c] to-[#6b4423] relative transition-all"
          :style="{ width: progressPercent + '%' }"
        >
          <div class="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md"></div>
        </div>
      </div>

      <div class="max-w-[1151px] mx-auto px-6 py-3">
        <div class="flex items-center justify-between gap-4">
          <!-- Track Info -->
          <div class="flex items-center gap-4 flex-1 min-w-0 max-w-[300px]">
            <div class="w-14 h-14 bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] rounded-lg shadow-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img 
                v-if="currentTrack.coverUrl" 
                :src="currentTrack.coverUrl" 
                :alt="currentTrack.title"
                class="w-full h-full object-cover"
              />
              <svg v-else class="w-6 h-6 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
              </svg>
            </div>
            <div class="min-w-0 flex-1">
              <h4 class="font-semibold truncate text-white leading-5">{{ currentTrack.title }}</h4>
              <p class="text-sm text-[#99a1af] truncate leading-5">{{ currentTrack.artist }}</p>
            </div>
            <button 
              @click="toggleLike"
              :disabled="isLikeLoading"
              :class="[
                'transition-colors flex-shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center',
                isLiked ? 'text-red-500 hover:text-red-400' : 'text-[#99a1af] hover:text-[#8b5a3c]'
              ]"
              aria-label="Like track"
            >
              <svg v-if="isLiked" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
          </div>

          <!-- Player Controls -->
          <div class="flex items-center gap-2 sm:gap-4">
            <!-- Shuffle -->
            <button 
              class="text-[#99a1af] hover:text-white transition-colors hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center"
              aria-label="Shuffle"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
              </svg>
            </button>

            <!-- Previous -->
            <button 
              class="text-[#d1d5dc] hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Previous track"
              @click="$emit('previous')"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
              </svg>
            </button>

            <!-- Play/Pause -->
            <button 
              class="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg"
              aria-label="Play or pause"
              @click="$emit('toggle-play')"
            >
              <svg 
                v-if="isPlaying" 
                class="w-5 h-5 text-[#101828]" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
              <svg 
                v-else 
                class="w-5 h-5 text-[#101828] ml-0.5" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>

            <!-- Next -->
            <button 
              class="text-[#d1d5dc] hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Next track"
              @click="$emit('next')"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
              </svg>
            </button>

            <!-- Repeat -->
            <button 
              class="text-[#99a1af] hover:text-white transition-colors hidden sm:flex min-h-[44px] min-w-[44px] items-center justify-center"
              aria-label="Repeat"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
              </svg>
            </button>
          </div>

          <!-- Volume & Time -->
          <div class="flex items-center gap-4 flex-1 justify-end max-w-[300px]">
            <span class="text-sm text-[#99a1af] hidden sm:block whitespace-nowrap">
              {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
            </span>
            
            <!-- Fullscreen Button -->
            <RouterLink
              v-if="currentTrack?.id"
              :to="`/player/full/${currentTrack.id}`"
              class="text-[#99a1af] hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Open fullscreen player"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
              </svg>
            </RouterLink>

            <!-- Volume Control -->
            <div class="hidden md:flex items-center gap-2">
              <button 
                class="text-[#99a1af] hover:text-white transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Toggle mute"
                @click="toggleMute"
              >
                <svg v-if="volume > 50" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
                <svg v-else-if="volume > 0" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
              </button>
              <input
                type="range"
                :value="volume"
                min="0"
                max="100"
                class="w-20 h-1 bg-[#364153] rounded-full appearance-none cursor-pointer accent-white [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-md"
                aria-label="Volume"
                @input="$emit('volume-change', Number($event.target.value))"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref, watch, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import * as likesService from '@/services/likes'

const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

const props = defineProps({
  currentTrack: {
    type: Object,
    default: null
  },
  isPlaying: {
    type: Boolean,
    default: false
  },
  currentTime: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number,
    default: 0
  },
  volume: {
    type: Number,
    default: 80
  }
})

const emit = defineEmits(['toggle-play', 'previous', 'next', 'seek', 'volume-change'])

const isLiked = ref(false)
const isLikeLoading = ref(false)

// Watch for track changes to check like status
watch(() => props.currentTrack?.id, async (trackId) => {
  if (trackId && currentUser.value) {
    isLiked.value = await likesService.isTrackLiked(currentUser.value.uid, trackId)
  } else {
    isLiked.value = false
  }
}, { immediate: true })

async function toggleLike() {
  if (!currentUser.value || !props.currentTrack?.id || isLikeLoading.value) return
  
  isLikeLoading.value = true
  try {
    const result = await likesService.toggleLike(currentUser.value.uid, props.currentTrack.id)
    if (result.success) {
      isLiked.value = result.isLiked
    }
  } catch (error) {
    console.error('Error toggling like:', error)
  } finally {
    isLikeLoading.value = false
  }
}

const progressPercent = computed(() => {
  if (!props.duration) return 0
  return (props.currentTime / props.duration) * 100
})

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function seekTo(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const percent = (event.clientX - rect.left) / rect.width
  emit('seek', percent * props.duration)
}

function toggleMute() {
  emit('volume-change', props.volume > 0 ? 0 : 80)
}
</script>
