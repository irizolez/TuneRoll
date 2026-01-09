<template>
  <div class="pb-24">
    <!-- Loading State -->
    <div v-if="isLoading" class="max-w-7xl mx-auto px-6 py-12">
      <div class="flex flex-col md:flex-row gap-8 items-start md:items-end animate-pulse">
        <div class="w-48 h-48 md:w-56 md:h-56 bg-[#e8d4be]/50 rounded-2xl"></div>
        <div class="flex-1 space-y-4">
          <div class="h-4 bg-[#e8d4be]/50 rounded w-24"></div>
          <div class="h-12 bg-[#e8d4be]/50 rounded w-3/4"></div>
          <div class="h-4 bg-[#e8d4be]/50 rounded w-1/2"></div>
          <div class="h-4 bg-[#e8d4be]/50 rounded w-1/3"></div>
        </div>
      </div>
    </div>

    <!-- Not Found State -->
    <div v-else-if="notFound" class="max-w-7xl mx-auto px-6 py-24 text-center">
      <div class="w-24 h-24 mx-auto mb-6 bg-[#e8d4be]/50 rounded-full flex items-center justify-center">
        <svg class="w-12 h-12 text-[#6b4423]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-[#101828] mb-2">Playlist not found</h2>
      <p class="text-[#6a7282] mb-6">This playlist may have been deleted or doesn't exist.</p>
      <button 
        @click="router.push('/library')"
        class="px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200"
      >
        Back to Library
      </button>
    </div>

    <!-- Playlist Content -->
    <template v-else>
      <!-- Playlist Header -->
    <section class="relative overflow-hidden">
      <!-- Background Gradient -->
      <div class="absolute inset-0 bg-gradient-to-b from-[#8b5a3c]/30 to-transparent"></div>
      
      <div class="relative max-w-7xl mx-auto px-6 py-12">
        <div class="flex flex-col md:flex-row gap-8 items-start md:items-end">
          <!-- Playlist Cover -->
          <div class="w-48 h-48 md:w-56 md:h-56 bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] rounded-2xl shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] flex-shrink-0 overflow-hidden">
            <img 
              v-if="playlist.coverUrl" 
              :src="playlist.coverUrl" 
              :alt="playlist.name"
              class="w-full h-full object-cover"
            />
            <div v-else class="w-full h-full p-6">
              <div class="grid grid-cols-2 gap-2 h-full">
                <div v-for="i in 4" :key="i" class="bg-white/20 rounded-lg flex items-center justify-center">
                  <svg class="w-8 h-8 text-white/60" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Playlist Info -->
          <div class="flex-1">
            <span class="text-sm font-medium text-[#6a7282] uppercase tracking-wider">PLAYLIST</span>
            <h1 class="text-4xl md:text-5xl font-black text-[#101828] mt-2 leading-[1.1]">{{ playlist.name }}</h1>
            <p class="text-[#4a5565] mt-3 max-w-xl leading-6">{{ playlist.description }}</p>
            
            <div class="flex items-center gap-4 mt-4 text-sm text-[#6a7282]">
              <span class="font-medium text-[#101828]">{{ playlist.creator }}</span>
              <span>•</span>
              <span>{{ playlist.tracks.length }} songs</span>
              <span>•</span>
              <span>{{ totalDuration }}</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center gap-4 mt-8">
          <button 
            class="w-14 h-14 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-full shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] flex items-center justify-center hover:scale-105 hover:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
            @click="playAll"
            aria-label="Play all"
          >
            <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
          
          <button 
            class="w-12 h-12 rounded-full border-2 border-[#d4b5a0] flex items-center justify-center text-[#6a7282] hover:border-[#8b5a3c] hover:text-[#8b5a3c] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
            aria-label="Like playlist"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
          
          <button 
            class="w-12 h-12 rounded-full border-2 border-[#d4b5a0] flex items-center justify-center text-[#6a7282] hover:border-[#8b5a3c] hover:text-[#8b5a3c] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
            aria-label="Share playlist"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
            </svg>
          </button>
          
          <button 
            class="w-12 h-12 rounded-full flex items-center justify-center text-[#6a7282] hover:text-[#8b5a3c] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
            aria-label="More options"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
            </svg>
          </button>
          
          <!-- Add Tracks Button (only for owner) -->
          <button 
            v-if="isOwner"
            @click="openAddTracksModal"
            class="px-4 h-10 bg-white border border-[#d4b5a0] text-[#364153] font-normal rounded-full hover:bg-[#f5ebe0] transition-colors duration-200 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            Add Tracks
          </button>
        </div>
      </div>
    </section>

    <!-- Track List -->
    <section class="py-8">
      <div class="max-w-7xl mx-auto px-6">
        <!-- Empty Tracks State -->
        <div v-if="playlist.tracks.length === 0" class="text-center py-16">
          <div class="w-20 h-20 mx-auto mb-6 bg-[#e8d4be]/50 rounded-full flex items-center justify-center">
            <svg class="w-10 h-10 text-[#6b4423]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
            </svg>
          </div>
          <h3 class="text-xl font-bold text-[#101828] mb-2">No tracks in this playlist</h3>
          <p class="text-[#6a7282]">This playlist is empty. Add some tracks to get started!</p>
        </div>

        <template v-else>
          <!-- Table Header -->
          <div class="hidden md:grid gap-4 px-4 py-3 border-b border-[#d4b5a0]/50 text-sm text-[#6a7282] font-medium uppercase tracking-wider" :class="isOwner ? 'grid-cols-[40px_1fr_1fr_80px_40px]' : 'grid-cols-[40px_1fr_1fr_80px]'">
            <span class="text-center">#</span>
            <span>TITLE</span>
            <span>ALBUM</span>
            <span class="text-right">
              <svg class="w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </span>
            <span v-if="isOwner"></span>
          </div>

          <!-- Track Rows -->
          <div class="divide-y divide-[#e8d4be]/50">
            <div 
              v-for="(track, index) in playlist.tracks" 
              :key="track.id"
              class="group grid grid-cols-1 gap-4 px-4 py-3 hover:bg-white/50 rounded-lg cursor-pointer transition-all duration-200"
              :class="isOwner ? 'md:grid-cols-[40px_1fr_1fr_80px_40px]' : 'md:grid-cols-[40px_1fr_1fr_80px]'"
              @click="playTrack(track)"
            >
              <!-- Number / Play Button -->
              <div class="hidden md:flex items-center justify-center">
                <span class="group-hover:hidden text-[#6a7282] tabular-nums">{{ index + 1 }}</span>
                <svg class="hidden group-hover:block w-4 h-4 text-[#6b4423]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>

              <!-- Title & Artist -->
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] rounded-[10px] flex items-center justify-center flex-shrink-0 md:hidden shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                  </svg>
                </div>
                <div class="min-w-0">
                  <h4 class="font-medium text-[#101828] truncate group-hover:text-[#6b4423] transition-colors duration-200">{{ track.title }}</h4>
                <p class="text-sm text-[#6a7282] truncate">{{ track.artist }}</p>
              </div>
            </div>

            <!-- Album -->
            <div class="hidden md:flex items-center">
              <span class="text-[#6a7282] truncate hover:text-[#4a5565] transition-colors duration-200">{{ track.album }}</span>
            </div>

            <!-- Duration -->
            <div class="hidden md:flex items-center justify-end text-[#6a7282] tabular-nums">
              {{ track.duration }}
            </div>
            
            <!-- Delete Button (only for owner) -->
            <div v-if="isOwner" class="hidden md:flex items-center justify-center">
              <button 
                @click.stop="removeTrackFromPlaylist(track.id)"
                class="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                title="Remove from playlist"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
        </template>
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
    
    <!-- Add Tracks Modal -->
    <Teleport to="body">
      <div v-if="showAddTracksModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
          <!-- Modal Header -->
          <div class="p-6 border-b border-gray-200">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-2xl font-semibold text-[#364153]">Add Tracks to Playlist</h2>
              <button 
                @click="showAddTracksModal = false"
                class="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <!-- Search -->
            <input
              v-model="trackSearchQuery"
              type="text"
              placeholder="Search tracks..."
              class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50"
            />
          </div>
          
          <!-- Track List -->
          <div class="flex-1 overflow-y-auto p-4">
            <div v-if="isLoadingAvailableTracks" class="flex items-center justify-center py-8">
              <div class="w-8 h-8 border-4 border-[#8b5a3c] border-t-transparent rounded-full animate-spin"></div>
            </div>
            
            <div v-else-if="filteredAvailableTracks.length === 0" class="text-center py-8 text-gray-500">
              No tracks available to add
            </div>
            
            <div v-else class="space-y-2">
              <div 
                v-for="track in filteredAvailableTracks" 
                :key="track.id"
                @click="toggleTrackToAdd(track)"
                class="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors duration-200"
                :class="isTrackSelectedToAdd(track.id) ? 'bg-[#f5ebe0] border border-[#d4b5a0]' : 'hover:bg-gray-50'"
              >
                <!-- Checkbox -->
                <div 
                  class="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0"
                  :class="isTrackSelectedToAdd(track.id) ? 'bg-[#8b5a3c] border-[#8b5a3c]' : 'border-gray-300'"
                >
                  <svg v-if="isTrackSelectedToAdd(track.id)" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                
                <!-- Cover -->
                <div class="w-12 h-12 rounded-lg bg-[#f5ebe0] flex-shrink-0 overflow-hidden">
                  <img v-if="track.coverUrl" :src="track.coverUrl" :alt="track.title" class="w-full h-full object-cover"/>
                  <div v-else class="w-full h-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-[#8b5a3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                    </svg>
                  </div>
                </div>
                
                <!-- Info -->
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-[#364153] truncate">{{ track.title }}</p>
                  <p class="text-sm text-gray-500 truncate">{{ track.artistName }}</p>
                </div>
                
                <!-- Duration -->
                <span class="text-sm text-gray-500">{{ formatDuration(track.duration) }}</span>
              </div>
            </div>
          </div>
          
          <!-- Modal Footer -->
          <div class="p-4 border-t border-gray-200 flex items-center justify-between">
            <span class="text-sm text-gray-500">
              {{ selectedTracksToAdd.length }} track(s) selected
            </span>
            <div class="flex gap-3">
              <button 
                @click="showAddTracksModal = false"
                class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button 
                @click="addSelectedTracks"
                :disabled="selectedTracksToAdd.length === 0 || isAddingTracks"
                class="px-6 py-2 bg-[#8b5a3c] text-white rounded-lg hover:bg-[#7a4d33] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <span v-if="isAddingTracks" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                {{ isAddingTracks ? 'Adding...' : 'Add Selected' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import * as playlistService from '@/services/playlists'
import * as trackService from '@/services/tracks'
import PlayerBar from '@/components/PlayerBar.vue'
import { usePlayerStore } from '@/stores/playerStore'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

const route = useRoute()
const router = useRouter()
const playerStore = usePlayerStore()
const authStore = useAuthStore()
const { currentTrack, isPlaying, currentTime, duration, volume } = storeToRefs(playerStore)
const { currentUser } = storeToRefs(authStore)

// Loading and error states
const isLoading = ref(true)
const notFound = ref(false)

// Add tracks modal
const showAddTracksModal = ref(false)
const availableTracks = ref([])
const isLoadingAvailableTracks = ref(false)
const selectedTracksToAdd = ref([])
const isAddingTracks = ref(false)
const trackSearchQuery = ref('')

// Check if current user is the owner
const isOwner = computed(() => {
  return currentUser.value && playlist.value.ownerId === currentUser.value.uid
})

// Playlist data - loaded from Firestore
const playlist = ref({
  id: '',
  name: '',
  description: '',
  creator: '',
  ownerId: '',
  tracks: []
})

// Fetch playlist from Firestore
async function fetchPlaylist() {
  const playlistId = route.params.id
  if (!playlistId) {
    notFound.value = true
    isLoading.value = false
    return
  }

  isLoading.value = true
  notFound.value = false

  try {
    // Fetch playlist document
    const playlistResult = await playlistService.getPlaylistById(playlistId)

    if (!playlistResult.success || !playlistResult.data) {
      notFound.value = true
      isLoading.value = false
      return
    }

    const playlistData = playlistResult.data
    
    // Fetch tracks if trackIds exist
    let tracks = []
    if (playlistData.trackIds && playlistData.trackIds.length > 0) {
      const tracksResult = await trackService.getTracksByIds(playlistData.trackIds)
      
      if (tracksResult.success) {
        tracks = tracksResult.data.map(track => ({
          id: track.id,
          title: track.title || 'Unknown Track',
          artist: track.artist || 'Unknown Artist',
          album: track.album || '',
          duration: formatDuration(track.duration),
          coverUrl: track.coverUrl,
          audioUrl: track.audioUrl
        }))
        
        // Sort tracks to match original trackIds order
        tracks.sort((a, b) => playlistData.trackIds.indexOf(a.id) - playlistData.trackIds.indexOf(b.id))
      }
    }

    playlist.value = {
      id: playlistData.id,
      name: playlistData.title || 'Untitled Playlist',
      description: playlistData.description || '',
      creator: playlistData.ownerName || 'TuneRoll User',
      ownerId: playlistData.ownerId,
      coverUrl: playlistData.coverUrl,
      tracks: tracks
    }
  } catch (e) {
    console.error('Error fetching playlist:', e)
    notFound.value = true
  } finally {
    isLoading.value = false
  }
}

// Format duration from seconds to MM:SS
function formatDuration(seconds) {
  if (!seconds || typeof seconds !== 'number') return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Load playlist on mount
onMounted(() => {
  fetchPlaylist()
})

const totalDuration = computed(() => {
  const totalSeconds = playlist.value.tracks.reduce((acc, track) => {
    const [mins, secs] = track.duration.split(':').map(Number)
    return acc + mins * 60 + secs
  }, 0)
  const hours = Math.floor(totalSeconds / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  return hours > 0 ? `${hours} hr ${mins} min` : `${mins} min`
})

function playAll() {
  if (playlist.value.tracks.length > 0) {
    playTrack(playlist.value.tracks[0])
  }
}

function playTrack(track) {
  // Use the global player store with audioUrl
  playerStore.playTrack({
    id: track.id,
    title: track.title,
    artist: track.artist,
    audioUrl: track.audioUrl,
    coverUrl: track.coverUrl,
    duration: track.duration
  }, playlist.value.tracks)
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
  playerStore.seek(time)
}

function setVolume(value) {
  playerStore.setVolume(parseInt(value))
}

function parseDuration(durationStr) {
  if (!durationStr || typeof durationStr !== 'string') return 0
  const [mins, secs] = durationStr.split(':').map(Number)
  return (mins || 0) * 60 + (secs || 0)
}

// Remove track from playlist
async function removeTrackFromPlaylist(trackId) {
  if (!confirm('Remove this track from the playlist?')) return
  
  try {
    const result = await playlistService.removeTrackFromPlaylist(route.params.id, trackId)
    if (result.success) {
      // Update local state
      playlist.value.tracks = playlist.value.tracks.filter(t => t.id !== trackId)
    } else {
      alert('Failed to remove track: ' + (result.error || 'Unknown error'))
    }
  } catch (e) {
    console.error('Error removing track:', e)
    alert('Failed to remove track')
  }
}

// Add tracks modal functions
async function openAddTracksModal() {
  showAddTracksModal.value = true
  selectedTracksToAdd.value = []
  trackSearchQuery.value = ''
  await fetchAvailableTracks()
}

async function fetchAvailableTracks() {
  isLoadingAvailableTracks.value = true
  try {
    const result = await trackService.getPublishedTracks(50)
    if (result.success) {
      // Filter out tracks already in playlist
      const existingIds = playlist.value.tracks.map(t => t.id)
      availableTracks.value = result.data
        .filter(track => !existingIds.includes(track.id))
        .map(track => ({
          id: track.id,
          title: track.title || 'Unknown Track',
          artist: track.artist || 'Unknown Artist',
          duration: formatDuration(track.duration),
          coverUrl: track.coverUrl,
          audioUrl: track.audioUrl
        }))
    }
  } catch (e) {
    console.error('Error fetching available tracks:', e)
  } finally {
    isLoadingAvailableTracks.value = false
  }
}

const filteredAvailableTracks = computed(() => {
  if (!trackSearchQuery.value.trim()) return availableTracks.value
  const query = trackSearchQuery.value.toLowerCase()
  return availableTracks.value.filter(t => 
    t.title.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query)
  )
})

function isTrackSelectedToAdd(trackId) {
  return selectedTracksToAdd.value.some(t => t.id === trackId)
}

function toggleTrackToAdd(track) {
  if (isTrackSelectedToAdd(track.id)) {
    selectedTracksToAdd.value = selectedTracksToAdd.value.filter(t => t.id !== track.id)
  } else {
    selectedTracksToAdd.value.push(track)
  }
}

async function addSelectedTracks() {
  if (selectedTracksToAdd.value.length === 0) return
  
  isAddingTracks.value = true
  try {
    for (const track of selectedTracksToAdd.value) {
      await playlistService.addTrackToPlaylist(playlist.value.id, track.id)
    }
    // Refresh playlist
    await fetchPlaylist()
    showAddTracksModal.value = false
  } catch (e) {
    console.error('Error adding tracks:', e)
    alert('Failed to add tracks. Please try again.')
  } finally {
    isAddingTracks.value = false
  }
}
</script>
