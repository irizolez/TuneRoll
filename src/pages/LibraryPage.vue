<template>
  <div class="pb-24">
    <!-- Page Header -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 class="text-4xl font-black text-[#101828] leading-[44px]">Your Library</h1>
            <p class="text-[#4a5565] mt-2 leading-6">Your personal music collection</p>
          </div>
          
          <div class="flex items-center gap-4">
            <!-- New Playlist Button -->
            <RouterLink 
              to="/library/playlists/new"
              class="inline-flex items-center gap-2 px-5 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              New Playlist
            </RouterLink>
            
            <!-- Search Bar -->
            <div class="w-full md:w-96">
              <SearchBar 
                placeholder="Search your library..."
                @search="handleSearch"
              />
            </div>
          </div>
        </div>

        <!-- Filter Tabs -->
        <div class="flex gap-2 mt-8 overflow-x-auto pb-2 -mx-1 px-1">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            :class="[
              'px-5 h-10 rounded-full text-sm font-normal whitespace-nowrap transition-all duration-200 min-h-[40px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
              activeTab === tab.id 
                ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]' 
                : 'bg-white/60 border border-white/20 text-[#364153] hover:bg-white/80 shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
            ]"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </section>

    <!-- Playlists Section -->
    <section v-if="activeTab === 'playlists' || activeTab === 'all'" class="pb-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-[#101828] leading-[32px]">Playlists</h2>
          <span class="text-[#6a7282] text-sm">{{ filteredPlaylists.length }} playlists</span>
        </div>
        
        <div v-if="filteredPlaylists.length === 0 && !isLoadingPlaylists && !searchQuery" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] p-12 text-center">
          <div class="w-16 h-16 rounded-full bg-[#e8d4be] mx-auto mb-4 flex items-center justify-center">
            <svg class="w-8 h-8 text-[#8b5a3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
            </svg>
          </div>
          <h3 class="text-lg font-bold text-[#101828] mb-2">No playlists yet</h3>
          <p class="text-[#6a7282] mb-6">Create your first playlist to organize your favorite tracks</p>
          <RouterLink 
            to="/library/playlists/new"
            class="inline-flex items-center gap-2 px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            Create Playlist
          </RouterLink>
        </div>
        
        <!-- No Search Results -->
        <div v-else-if="filteredPlaylists.length === 0 && searchQuery" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-12 text-center">
          <h3 class="text-lg font-bold text-[#101828] mb-2">No results found</h3>
          <p class="text-[#6a7282]">No playlists match "{{ searchQuery }}"</p>
        </div>
        
        <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          <!-- Create Playlist Card -->
          <RouterLink 
            v-if="!searchQuery"
            to="/library/playlists/new"
            class="group bg-white/40 backdrop-blur-sm border-2 border-dashed border-[#d4b5a0] rounded-2xl p-6 flex flex-col items-center justify-center aspect-square hover:border-[#8b5a3c] hover:bg-white/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
          >
            <div class="w-14 h-14 rounded-full bg-[#e8d4be] group-hover:bg-gradient-to-b group-hover:from-[#8b5a3c] group-hover:to-[#6b4423] flex items-center justify-center transition-all duration-200 mb-3">
              <svg class="w-7 h-7 text-[#6b4423] group-hover:text-white transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
            </div>
            <span class="text-sm font-medium text-[#4a5565] group-hover:text-[#101828] transition-colors duration-200">Create Playlist</span>
          </RouterLink>
          
          <!-- User Playlists -->
          <div 
            v-for="playlist in filteredPlaylists" 
            :key="playlist.id"
            class="group relative bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] overflow-hidden hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200"
          >
            <!-- Cover Image -->
            <div class="aspect-square bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] relative overflow-hidden">
              <img 
                v-if="playlist.coverUrl" 
                :src="playlist.coverUrl" 
                :alt="playlist.title"
                class="w-full h-full object-cover"
              />
              <div v-else class="w-full h-full flex items-center justify-center">
                <svg class="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                </svg>
              </div>
              
              <!-- Visibility Badge -->
              <div class="absolute top-2 right-2">
                <span 
                  :class="[
                    'px-2 py-1 text-xs font-medium rounded-full',
                    playlist.isPublic ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  ]"
                >
                  {{ playlist.isPublic ? 'Public' : 'Private' }}
                </span>
              </div>
              
              <!-- Play Overlay -->
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <RouterLink 
                  :to="`/playlist/${playlist.id}`"
                  class="w-14 h-14 rounded-full bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-200"
                >
                  <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </RouterLink>
              </div>
            </div>
            
            <!-- Playlist Info -->
            <div class="p-4">
              <h3 class="font-bold text-[#101828] truncate">{{ playlist.title }}</h3>
              <p class="text-sm text-[#6a7282] mt-1">{{ playlist.trackIds?.length || 0 }} tracks</p>
              
              <!-- Actions -->
              <div class="flex items-center gap-2 mt-3">
                <RouterLink 
                  :to="`/playlist/${playlist.id}`"
                  class="flex-1 px-3 h-8 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white text-sm font-normal rounded-lg transition-all duration-200 flex items-center justify-center hover:shadow-md"
                >
                  Open
                </RouterLink>
                <button 
                  @click="confirmDeletePlaylist(playlist)"
                  class="w-8 h-8 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 hover:border-red-300 transition-colors duration-200 flex items-center justify-center"
                  aria-label="Delete playlist"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Liked Songs Section -->
    <section v-if="activeTab === 'liked' || activeTab === 'all'" class="pb-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-[#101828] leading-[32px]">Liked Songs</h2>
          <span class="text-[#6a7282] text-sm">{{ filteredLikedSongs.length }} songs</span>
        </div>
        
        <!-- Loading State -->
        <div v-if="isLoadingLiked" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="n in 4" :key="n" class="bg-white/60 rounded-2xl p-4 animate-pulse">
            <div class="aspect-square bg-[#e8d4be]/50 rounded-xl mb-4"></div>
            <div class="h-5 bg-[#e8d4be]/50 rounded mb-2 w-3/4"></div>
            <div class="h-4 bg-[#e8d4be]/50 rounded w-1/2"></div>
          </div>
        </div>
        
        <!-- Empty State -->
        <div v-else-if="filteredLikedSongs.length === 0 && !searchQuery" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-12 text-center">
          <div class="w-16 h-16 rounded-full bg-[#e8d4be] mx-auto mb-4 flex items-center justify-center">
            <svg class="w-8 h-8 text-[#8b5a3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </div>
          <h3 class="text-lg font-bold text-[#101828] mb-2">No liked songs yet</h3>
          <p class="text-[#6a7282]">Like songs by clicking the heart icon while playing</p>
        </div>
        
        <!-- No Search Results -->
        <div v-else-if="filteredLikedSongs.length === 0 && searchQuery" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-12 text-center">
          <h3 class="text-lg font-bold text-[#101828] mb-2">No results found</h3>
          <p class="text-[#6a7282]">No liked songs match "{{ searchQuery }}"</p>
        </div>
        
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TrackCard 
            v-for="track in filteredLikedSongs" 
            :key="track.id" 
            :track="track"
            @play="playTrack"
          />
        </div>
      </div>
    </section>

    <!-- Recently Played Section -->
    <section v-if="activeTab === 'recent' || activeTab === 'all'" class="pb-12">
      <div class="max-w-7xl mx-auto px-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-[#101828] leading-[32px]">Recently Played</h2>
          <span class="text-[#6a7282] text-sm">{{ filteredRecentlyPlayed.length }} songs</span>
        </div>
        
        <!-- Loading State -->
        <div v-if="isLoadingRecent" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="n in 4" :key="n" class="bg-white/60 rounded-2xl p-4 animate-pulse">
            <div class="aspect-square bg-[#e8d4be]/50 rounded-xl mb-4"></div>
            <div class="h-5 bg-[#e8d4be]/50 rounded mb-2 w-3/4"></div>
            <div class="h-4 bg-[#e8d4be]/50 rounded w-1/2"></div>
          </div>
        </div>
        
        <!-- Empty State -->
        <div v-else-if="filteredRecentlyPlayed.length === 0 && !searchQuery" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-12 text-center">
          <div class="w-16 h-16 rounded-full bg-[#e8d4be] mx-auto mb-4 flex items-center justify-center">
            <svg class="w-8 h-8 text-[#8b5a3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <h3 class="text-lg font-bold text-[#101828] mb-2">No play history yet</h3>
          <p class="text-[#6a7282]">Start playing songs to see them here</p>
        </div>
        
        <!-- No Search Results -->
        <div v-else-if="filteredRecentlyPlayed.length === 0 && searchQuery" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] p-12 text-center">
          <h3 class="text-lg font-bold text-[#101828] mb-2">No results found</h3>
          <p class="text-[#6a7282]">No recently played songs match "{{ searchQuery }}"</p>
        </div>
        
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <TrackCard 
            v-for="track in filteredRecentlyPlayed" 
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

    <!-- Delete Playlist Confirmation Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div 
          v-if="showDeleteModal" 
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <!-- Backdrop -->
          <div 
            class="absolute inset-0 bg-black/50 backdrop-blur-sm"
            @click="showDeleteModal = false"
          ></div>
          
          <!-- Modal Content -->
          <div class="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 z-10">
            <!-- Warning Icon -->
            <div class="flex justify-center mb-4">
              <div class="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </div>
            </div>
            
            <h3 class="text-xl font-bold text-[#101828] text-center mb-2">
              Delete Playlist?
            </h3>
            
            <p class="text-sm text-[#6a7282] text-center mb-6">
              Are you sure you want to delete "{{ playlistToDelete?.title }}"? This action cannot be undone.
            </p>
            
            <!-- Modal Buttons -->
            <div class="flex flex-col-reverse sm:flex-row gap-3">
              <button 
                @click="showDeleteModal = false"
                class="flex-1 px-6 h-11 bg-white border border-[#d4b5a0] text-[#364153] font-normal rounded-lg hover:bg-[#f5ebe0] transition-colors duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button 
                @click="deletePlaylist"
                :disabled="isDeleting"
                class="flex-1 px-6 h-11 bg-red-600 text-white font-normal rounded-lg hover:bg-red-700 transition-colors duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <svg v-if="isDeleting" class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                {{ isDeleting ? 'Deleting...' : 'Delete Playlist' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import SearchBar from '@/components/SearchBar.vue'
import TrackCard from '@/components/TrackCard.vue'
import PlayerBar from '@/components/PlayerBar.vue'
import { useAuthStore } from '@/stores/auth'
import { usePlayerStore } from '@/stores/playerStore'
import { storeToRefs } from 'pinia'
import * as playlistService from '@/services/playlists'
import * as likesService from '@/services/likes'
import * as historyService from '@/services/history'

const authStore = useAuthStore()
const playerStore = usePlayerStore()
const { currentUser } = storeToRefs(authStore)
const { currentTrack, isPlaying, currentTime, duration, volume } = storeToRefs(playerStore)

const activeTab = ref('all')
const searchQuery = ref('')

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'liked', label: 'Liked Songs' },
  { id: 'recent', label: 'Recently Played' }
]

// Playlist state
const userPlaylists = ref([])
const isLoadingPlaylists = ref(false)
const showDeleteModal = ref(false)
const playlistToDelete = ref(null)
const isDeleting = ref(false)

// Liked songs state
const likedSongs = ref([])
const isLoadingLiked = ref(false)

// Recently played state
const recentlyPlayed = ref([])
const isLoadingRecent = ref(false)

// Filtered data based on search query
const filteredPlaylists = computed(() => {
  if (!searchQuery.value.trim()) return userPlaylists.value
  const query = searchQuery.value.toLowerCase()
  return userPlaylists.value.filter(playlist => 
    playlist.title?.toLowerCase().includes(query) ||
    playlist.description?.toLowerCase().includes(query)
  )
})

const filteredLikedSongs = computed(() => {
  if (!searchQuery.value.trim()) return likedSongs.value
  const query = searchQuery.value.toLowerCase()
  return likedSongs.value.filter(track => 
    track.title?.toLowerCase().includes(query) ||
    track.artist?.toLowerCase().includes(query) ||
    track.genre?.toLowerCase().includes(query)
  )
})

const filteredRecentlyPlayed = computed(() => {
  if (!searchQuery.value.trim()) return recentlyPlayed.value
  const query = searchQuery.value.toLowerCase()
  return recentlyPlayed.value.filter(track => 
    track.title?.toLowerCase().includes(query) ||
    track.artist?.toLowerCase().includes(query) ||
    track.genre?.toLowerCase().includes(query)
  )
})

// Fetch user playlists from Firestore
async function fetchUserPlaylists() {
  if (!currentUser.value) return
  
  isLoadingPlaylists.value = true
  try {
    const result = await playlistService.getPlaylistsByOwner(currentUser.value.uid)
    if (result.success) {
      userPlaylists.value = result.data
    } else {
      userPlaylists.value = []
    }
  } catch (error) {
    console.error('Error fetching playlists:', error)
    userPlaylists.value = []
  } finally {
    isLoadingPlaylists.value = false
  }
}

// Fetch liked songs from Firestore
async function fetchLikedSongs() {
  if (!currentUser.value) return
  
  isLoadingLiked.value = true
  try {
    const result = await likesService.getLikedTracks(currentUser.value.uid)
    if (result.success) {
      likedSongs.value = result.data.map(track => ({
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
      likedSongs.value = []
    }
  } catch (error) {
    console.error('Error fetching liked songs:', error)
    likedSongs.value = []
  } finally {
    isLoadingLiked.value = false
  }
}

// Fetch recently played from Firestore
async function fetchRecentlyPlayed() {
  if (!currentUser.value) return
  
  isLoadingRecent.value = true
  try {
    const result = await historyService.getRecentlyPlayed(currentUser.value.uid, 20)
    if (result.success) {
      recentlyPlayed.value = result.data.map(track => ({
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
      recentlyPlayed.value = []
    }
  } catch (error) {
    console.error('Error fetching recently played:', error)
    recentlyPlayed.value = []
  } finally {
    isLoadingRecent.value = false
  }
}

// Format duration from seconds to MM:SS
function formatDuration(seconds) {
  if (!seconds || typeof seconds !== 'number') return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

// Confirm delete playlist
function confirmDeletePlaylist(playlist) {
  playlistToDelete.value = playlist
  showDeleteModal.value = true
}

// Delete playlist
async function deletePlaylist() {
  if (!playlistToDelete.value || !currentUser.value) return
  
  isDeleting.value = true
  try {
    const playlistId = playlistToDelete.value.id
    
    const result = await playlistService.deletePlaylist(playlistId, currentUser.value.uid)
    
    if (result.success) {
      // Remove from local state
      userPlaylists.value = userPlaylists.value.filter(p => p.id !== playlistId)
      showDeleteModal.value = false
      playlistToDelete.value = null
    } else {
      console.error('Error deleting playlist:', result.error)
      alert('Failed to delete playlist. Please try again.')
    }
  } catch (error) {
    console.error('Error deleting playlist:', error)
    alert('Failed to delete playlist. Please try again.')
  } finally {
    isDeleting.value = false
  }
}

// Methods
function handleSearch(query) {
  searchQuery.value = query
}

function playTrack(track) {
  const trackList = filteredLikedSongs.value.length > 0 ? filteredLikedSongs.value : filteredRecentlyPlayed.value
  playerStore.playTrack(track, trackList.length > 0 ? trackList : [track])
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
  playerStore.setVolume(parseInt(value))
}

// Lifecycle
onMounted(() => {
  fetchUserPlaylists()
  fetchLikedSongs()
  fetchRecentlyPlayed()
})
</script>
