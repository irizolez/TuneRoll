<template>
  <div class="pb-24">
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-10 left-0 w-96 h-96 bg-[#8b5a3c] rounded-full blur-3xl opacity-50"></div>
        <div class="absolute top-52 right-0 w-80 h-80 bg-[#6b4423] rounded-full blur-3xl opacity-40"></div>
      </div>

      <div class="relative max-w-7xl mx-auto px-6 py-16 lg:py-28">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Left Content -->
          <div class="space-y-6">
            <!-- Badge -->
            <div class="inline-flex items-center gap-2 pl-3 pr-4 h-9 bg-white/60 backdrop-blur-sm border border-white/20 rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
              <svg class="w-4 h-4 text-[#6b4423]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
              <span class="text-sm text-[#364153] font-normal">The future of music streaming</span>
            </div>

            <!-- Headline -->
            <div class="space-y-1">
              <h1 class="text-5xl lg:text-7xl font-black leading-[1.1]">
                <span class="bg-gradient-to-b from-[#8b5a3c] via-[#6b4423] to-[#4a2f1a] bg-clip-text text-transparent">
                  Stream Music
                </span>
              </h1>
              <h1 class="text-5xl lg:text-7xl font-black text-[#101828] leading-[1.1]">with Soul</h1>
            </div>

            <!-- Description -->
            <p class="text-lg text-[#4a5565] max-w-lg leading-7">
              Experience the warmth of vinyl in the digital age. Discover tracks, support creators, and feel the authentic groove.
            </p>

            <!-- CTA Buttons -->
            <div class="flex flex-wrap gap-4 pt-2">
              <BaseButton size="lg" @click="startListening">
                <template #icon>
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </template>
                Start Listening
              </BaseButton>
              <BaseButton variant="secondary" size="lg" @click="handleCreatorClick">
                <template #icon>
                  <svg v-if="isCreator" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/>
                  </svg>
                  <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </template>
                {{ creatorButtonText }}
              </BaseButton>
            </div>

            <!-- Stats -->
            <div class="flex gap-10 pt-8 border-t border-[#d4b5a0]/50">
              <div>
                <div class="text-3xl font-black text-[#6b4423] leading-[38px]">∞</div>
                <div class="text-sm text-[#6a7282] mt-0.5">Tracks</div>
              </div>
              <div>
                <div class="text-3xl font-black text-[#6b4423] leading-[38px]">∞</div>
                <div class="text-sm text-[#6a7282] mt-0.5">Artists</div>
              </div>
              <div>
                <div class="text-3xl font-black text-[#6b4423] leading-[38px]">∞</div>
                <div class="text-sm text-[#6a7282] mt-0.5">Listeners</div>
              </div>
            </div>
          </div>

          <!-- Right Content - Vinyl Record -->
          <div class="relative hidden lg:flex justify-center items-center">
            <VinylRecord :is-playing="isHeroPlaying" class="w-full max-w-md" />
          </div>
        </div>
      </div>
    </section>

    <!-- Latest Releases Section -->
    <section id="latest" class="bg-white/30 py-16">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Section Header -->
        <div class="flex items-center justify-between mb-10">
          <div>
            <h2 class="text-4xl font-black text-[#101828] leading-[44px]">Latest Releases</h2>
            <p class="text-[#4a5565] mt-2 leading-6">Fresh tracks just uploaded by creators</p>
          </div>
          <router-link to="/latest" class="text-[#6b4423] text-sm font-medium hover:underline min-h-[44px] px-4 -mr-4 transition-colors hover:text-[#8b5a3c] flex items-center">View All</router-link>
        </div>

        <!-- Loading State -->
        <div v-if="isLoadingTracks" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="n in 4" :key="n" class="bg-white/60 rounded-2xl p-4 animate-pulse">
            <div class="aspect-square bg-[#e8d4be]/50 rounded-xl mb-4"></div>
            <div class="h-5 bg-[#e8d4be]/50 rounded mb-2 w-3/4"></div>
            <div class="h-4 bg-[#e8d4be]/50 rounded w-1/2"></div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else-if="latestTracks.length === 0" class="text-center py-16">
          <div class="w-20 h-20 mx-auto mb-6 bg-[#e8d4be]/50 rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#6b4423]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
            </svg>
          </div>
          <h3 class="text-xl font-bold text-[#101828] mb-2">No tracks yet</h3>
          <p class="text-[#6a7282] max-w-sm mx-auto">Be the first to upload a track and start the music revolution!</p>
        </div>

        <!-- Track Grid -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TrackCard 
            v-for="track in latestTracks" 
            :key="track.id" 
            :track="track"
            @play="playTrack"
          />
        </div>
      </div>
    </section>

    <!-- Explore by Genre Section -->
    <section class="bg-white/30 py-16">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-4xl font-black text-[#101828] leading-[44px]">Explore by Genre</h2>
          <p class="text-[#4a5565] mt-2 leading-6">Find your perfect sound</p>
        </div>

        <!-- Genre Grid -->
        <div class="flex flex-wrap justify-center gap-5">
          <GenreCard 
            v-for="genre in genres" 
            :key="genre.id" 
            :genre="genre"
            @select="selectGenre"
          />
        </div>
      </div>
    </section>

    <!-- The Vinyl Experience Section -->
    <section class="py-20 bg-gradient-to-br from-[#6b4423]/10 to-[#8b5a3c]/10">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-5xl font-black text-[#101828] leading-[56px]">The Vinyl Experience</h2>
          <p class="text-xl text-[#4a5565] mt-4 leading-7">Where analog warmth meets digital convenience</p>
        </div>

        <!-- Feature Cards -->
        <div class="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            title="Authentic Sound"
            description="Experience music with the warmth and character of vinyl, enhanced by modern streaming technology."
          >
            <template #icon>
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
              </svg>
            </template>
          </FeatureCard>

          <FeatureCard 
            title="Curated Collections"
            description="Discover handpicked playlists and albums curated by music enthusiasts and industry experts."
          >
            <template #icon>
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
            </template>
          </FeatureCard>

          <FeatureCard 
            title="Support Artists"
            description="Every stream directly supports creators. Help independent artists grow their craft."
          >
            <template #icon>
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </template>
          </FeatureCard>
        </div>
      </div>
    </section>

    <!-- Ready to Spin CTA Section -->
    <section class="bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] py-24 relative overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div class="relative max-w-3xl mx-auto px-6 text-center">
        <h2 class="text-5xl font-black text-white mb-6 leading-[56px]">Ready to Spin?</h2>
        <p class="text-xl text-white/90 mb-10 leading-7">
          Join millions of music lovers experiencing the vinyl revolution.
        </p>
        
        <div class="flex flex-wrap justify-center gap-4">
          <button class="inline-flex items-center gap-2 px-8 h-[52px] bg-white text-[#6b4423] font-normal rounded-full shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[52px]">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Get Started Free
          </button>
          <button class="px-8 h-[52px] bg-white/20 text-white font-normal rounded-full border-2 border-white hover:bg-white/30 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[52px]">
            Learn More
          </button>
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
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { usePlayerStore } from '@/stores/playerStore'
import { storeToRefs } from 'pinia'
import * as trackService from '@/services/tracks'
import BaseButton from '@/components/BaseButton.vue'
import TrackCard from '@/components/TrackCard.vue'
import GenreCard from '@/components/GenreCard.vue'
import FeatureCard from '@/components/FeatureCard.vue'
import VinylRecord from '@/components/VinylRecord.vue'
import PlayerBar from '@/components/PlayerBar.vue'

const router = useRouter()
const authStore = useAuthStore()
const playerStore = usePlayerStore()
const { isAuthenticated, isCreator } = storeToRefs(authStore)
const { currentTrack, isPlaying, currentTime, duration, volume } = storeToRefs(playerStore)

// Hero state
const isHeroPlaying = ref(true)

// Computed for creator button text
const creatorButtonText = computed(() => {
  if (isCreator.value) {
    return 'Go to Dashboard'
  }
  return 'Become Creator'
})

// Live data from Firestore
const latestTracks = ref([])
const isLoadingTracks = ref(false)

// Static genres for UI (these are filter options, not dynamic data)
const genres = ref([
  { id: 1, name: 'Jazz' },
  { id: 2, name: 'Rock' },
  { id: 3, name: 'Electronic' },
  { id: 4, name: 'Hip Hop' },
  { id: 5, name: 'Classical' },
  { id: 6, name: 'Indie' },
  { id: 7, name: 'Pop' },
  { id: 8, name: 'R&B' },
  { id: 9, name: 'Country' },
  { id: 10, name: 'Metal' },
  { id: 11, name: 'Lo-fi' },
  { id: 12, name: 'EDM' },
  { id: 13, name: 'Folk' },
  { id: 14, name: 'Soul' }
])

// Fetch latest tracks from Firestore
async function fetchLatestTracks() {
  isLoadingTracks.value = true
  try {
    const result = await trackService.getLatestTracks(8)
    if (result.success) {
      latestTracks.value = result.data.map(track => ({
        id: track.id,
        title: track.title,
        artist: track.artist,
        genre: track.genre || 'Music',
        plays: track.playCount || 0,
        duration: formatDuration(track.duration),
        coverUrl: track.coverUrl,
        audioUrl: track.audioUrl,
        isPublished: track.isPublished
      }))
    } else {
      latestTracks.value = []
    }
  } catch (e) {
    console.error('Error fetching latest tracks:', e)
    latestTracks.value = []
  } finally {
    isLoadingTracks.value = false
  }
}

// Format duration from seconds to MM:SS
function formatDuration(seconds) {
  if (!seconds || typeof seconds !== 'number') return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Load data on mount
onMounted(() => {
  fetchLatestTracks()
})

// Methods
function startListening() {
  if (latestTracks.value.length > 0) {
    playerStore.playTrack(latestTracks.value[0], latestTracks.value)
  }
}

function handleCreatorClick() {
  if (isCreator.value) {
    router.push('/creator')
  } else if (isAuthenticated.value) {
    router.push('/creator/become')
  } else {
    router.push('/register')
  }
}

function playTrack(track) {
  playerStore.playTrack(track, latestTracks.value)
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

function selectGenre(genre) {
  // Use encodeURIComponent to handle spaces and special characters
  router.push(`/genre/${encodeURIComponent(genre.name)}`)
}

function parseDuration(durationStr) {
  const [mins, secs] = durationStr.split(':').map(Number)
  return mins * 60 + secs
}
</script>
