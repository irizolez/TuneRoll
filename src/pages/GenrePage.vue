<template>
  <div class="min-h-screen bg-gradient-to-b from-[#f5ebe0] via-[#efe1d1] to-[#f5ebe0]">
    <!-- Header -->
    <section class="pt-8 pb-6">
      <div class="max-w-7xl mx-auto px-6">
        <button 
          @click="$router.back()" 
          class="flex items-center gap-2 text-[#6a7282] hover:text-[#6b4423] transition-colors mb-6"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Back
        </button>
        
        <h1 class="text-4xl font-black text-[#101828] leading-[44px]">{{ genreName }}</h1>
        <p class="text-[#4a5565] mt-2 leading-6">Explore {{ genreName.toLowerCase() }} tracks</p>
      </div>
    </section>

    <!-- Track Grid -->
    <section class="pb-32">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Loading State -->
        <div v-if="isLoading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="n in 8" :key="n" class="bg-white/60 rounded-2xl p-4 animate-pulse">
            <div class="aspect-square bg-[#e8d4be]/50 rounded-xl mb-4"></div>
            <div class="h-5 bg-[#e8d4be]/50 rounded mb-2 w-3/4"></div>
            <div class="h-4 bg-[#e8d4be]/50 rounded w-1/2"></div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else-if="tracks.length === 0" class="text-center py-16">
          <div class="w-20 h-20 mx-auto mb-6 bg-[#e8d4be]/50 rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#6b4423]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
            </svg>
          </div>
          <h3 class="text-xl font-bold text-[#101828] mb-2">No {{ genreName.toLowerCase() }} tracks yet</h3>
          <p class="text-[#6a7282] max-w-sm mx-auto">Be the first to upload a {{ genreName.toLowerCase() }} track!</p>
        </div>

        <!-- Track Grid -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TrackCard 
            v-for="track in tracks" 
            :key="track.id" 
            :track="track"
            @play="playTrack"
          />
        </div>
      </div>
    </section>

    <!-- Player Bar -->
    <PlayerBar
      :current-track="currentTrack"
      :is-playing="isPlaying"
      :current-time="currentTime"
      :duration="duration"
      :volume="volume"
      @toggle-play="togglePlay"
      @previous="previousTrack"
      @next="nextTrack"
      @seek="seekTo"
      @volume-change="setVolume"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import { storeToRefs } from 'pinia'
import * as trackService from '@/services/tracks'
import TrackCard from '@/components/TrackCard.vue'
import PlayerBar from '@/components/PlayerBar.vue'

const route = useRoute()
const playerStore = usePlayerStore()
const { currentTrack, isPlaying, currentTime, duration, volume } = storeToRefs(playerStore)

const tracks = ref([])
const isLoading = ref(true)

const genreName = computed(() => {
  // Decode URI component to handle spaces and special characters
  return decodeURIComponent(route.params.genre || '')
})

async function fetchTracksByGenre() {
  isLoading.value = true
  try {
    const result = await trackService.getTracksByGenre(genreName.value, 50)
    if (result.success) {
      tracks.value = result.data.map(track => ({
        id: track.id,
        title: track.title,
        artist: track.artist,
        genre: track.genre || 'Music',
        plays: track.playCount || 0,
        duration: formatDuration(track.duration),
        coverUrl: track.coverUrl,
        audioUrl: track.audioUrl
      }))
    } else {
      tracks.value = []
    }
  } catch (e) {
    console.error('Error fetching tracks by genre:', e)
    tracks.value = []
  } finally {
    isLoading.value = false
  }
}

function formatDuration(seconds) {
  if (!seconds || typeof seconds !== 'number') return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function playTrack(track) {
  playerStore.playTrack(track, tracks.value)
}

function togglePlay() {
  playerStore.togglePlay()
}

function previousTrack() {
  playerStore.previousTrack()
}

function nextTrack() {
  playerStore.nextTrack()
}

function seekTo(time) {
  playerStore.seekTo(time)
}

function setVolume(value) {
  playerStore.setVolume(value)
}

// Watch for genre changes in route
watch(() => route.params.genre, () => {
  fetchTracksByGenre()
})

onMounted(() => {
  fetchTracksByGenre()
})
</script>
