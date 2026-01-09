<template>
  <div class="py-12 pb-24">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Page Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        <div>
          <h1 class="text-4xl font-black text-[#101828] leading-[44px]">Creator Dashboard</h1>
          <p class="text-[#4a5565] mt-2 leading-6">Manage your music and track performance</p>
        </div>
        
        <RouterLink 
          to="/creator/upload"
          class="inline-flex items-center gap-2 px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[44px]"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          Upload New Track
        </RouterLink>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
          <div class="w-12 h-12 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-xl flex items-center justify-center mb-4">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          </div>
          <div class="text-3xl font-black text-[#101828] leading-[38px]">{{ store.totalTracks }}</div>
          <div class="text-sm text-[#6a7282] mt-1">Total Tracks</div>
        </div>

        <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
          <div class="w-12 h-12 bg-gradient-to-b from-[#22c55e] to-[#16a34a] rounded-xl flex items-center justify-center mb-4">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <div class="text-3xl font-black text-[#101828] leading-[38px]">{{ store.publishedTracks }}</div>
          <div class="text-sm text-[#6a7282] mt-1">Published</div>
        </div>

        <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
          <div class="w-12 h-12 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-xl flex items-center justify-center mb-4">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <div class="text-3xl font-black text-[#101828] leading-[38px]">{{ formatPlays(store.totalPlays) }}</div>
          <div class="text-sm text-[#6a7282] mt-1">Total Plays</div>
        </div>

        <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
          <div class="w-12 h-12 bg-gradient-to-b from-[#ec4899] to-[#db2777] rounded-xl flex items-center justify-center mb-4">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </div>
          <div class="text-3xl font-black text-[#101828] leading-[38px]">{{ formatPlays(store.totalLikes) }}</div>
          <div class="text-sm text-[#6a7282] mt-1">Total Likes</div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="store.isLoading" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] p-12 text-center">
        <div class="w-16 h-16 mx-auto mb-4">
          <svg class="animate-spin w-full h-full text-[#8b5a3c]" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
          </svg>
        </div>
        <h3 class="text-lg font-bold text-[#101828] mb-2">Loading your tracks...</h3>
        <p class="text-[#6a7282]">Please wait while we fetch your music</p>
      </div>

      <!-- Songs Section -->
      <div v-if="!store.isLoading" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
        <div class="px-6 py-4 border-b border-[#e8d4be]/50 flex items-center justify-between">
          <h2 class="text-xl font-bold text-[#101828]">Your Tracks</h2>
          <div class="flex gap-2">
            <button
              v-for="filter in filters"
              :key="filter.value"
              :class="[
                'px-4 h-9 rounded-full text-sm font-normal transition-all duration-200 min-h-[36px]',
                activeFilter === filter.value
                  ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]'
                  : 'bg-white/60 border border-white/20 text-[#364153] hover:bg-white/80'
              ]"
              @click="activeFilter = filter.value"
            >
              {{ filter.label }}
            </button>
          </div>
        </div>

        <!-- Songs List -->
        <div class="divide-y divide-[#e8d4be]/50">
          <div
            v-for="song in filteredSongs"
            :key="song.id"
            class="px-6 py-4 flex items-center gap-4 hover:bg-white/40 transition-colors duration-200"
          >
            <!-- Cover -->
            <div class="w-14 h-14 rounded-[10px] bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] flex-shrink-0 flex items-center justify-center overflow-hidden shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]">
              <img 
                v-if="song.coverUrl" 
                :src="song.coverUrl" 
                :alt="song.title"
                class="w-full h-full object-cover"
              />
              <svg v-else class="w-6 h-6 text-white/60" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
              </svg>
            </div>

            <!-- Info -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2">
                <h3 class="font-medium text-[#101828] truncate">{{ song.title }}</h3>
                <span
                  :class="[
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    song.status === 'published'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-amber-100 text-amber-700'
                  ]"
                >
                  {{ song.status === 'published' ? 'Published' : 'Draft' }}
                </span>
              </div>
              <div class="flex items-center gap-3 text-sm text-[#6a7282] mt-0.5">
                <span>{{ song.genre }}</span>
                <span>•</span>
                <span>{{ song.duration }}</span>
                <span>•</span>
                <span>{{ formatPlays(song.plays) }} plays</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-2">
              <RouterLink
                :to="`/player/full/${song.id}`"
                class="w-10 h-10 rounded-full flex items-center justify-center text-[#6a7282] hover:text-[#8b5a3c] hover:bg-white/60 transition-all duration-200"
                title="Play"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </RouterLink>

              <RouterLink
                :to="`/creator/songs/${song.id}/edit`"
                class="w-10 h-10 rounded-full flex items-center justify-center text-[#6a7282] hover:text-[#8b5a3c] hover:bg-white/60 transition-all duration-200"
                title="Edit"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </RouterLink>

              <button
                @click="toggleStatus(song.id)"
                class="w-10 h-10 rounded-full flex items-center justify-center text-[#6a7282] hover:text-[#8b5a3c] hover:bg-white/60 transition-all duration-200"
                :title="song.status === 'published' ? 'Unpublish' : 'Publish'"
              >
                <svg v-if="song.status === 'published'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </button>

              <button
                @click="deleteSong(song.id)"
                :disabled="isDeleting === song.id"
                class="w-10 h-10 rounded-full flex items-center justify-center text-[#6a7282] hover:text-red-600 hover:bg-red-50 transition-all duration-200 disabled:opacity-50"
                title="Delete"
              >
                <svg v-if="isDeleting === song.id" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="filteredSongs.length === 0" class="px-6 py-12 text-center">
            <div class="w-16 h-16 mx-auto bg-[#e8d4be] rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-[#8b5a3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-[#101828] mb-2">No tracks found</h3>
            <p class="text-[#6a7282] mb-6">
              {{ activeFilter === 'all' ? "You haven't uploaded any tracks yet." : `No ${activeFilter} tracks.` }}
            </p>
            <RouterLink
              to="/creator/upload"
              class="inline-flex items-center gap-2 px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition-all duration-200"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              Upload Your First Track
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useCreatorSongsStore } from '@/stores/creatorSongsStore'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

const store = useCreatorSongsStore()
const authStore = useAuthStore()
const { isCreator } = storeToRefs(authStore)

const activeFilter = ref('all')
const isDeleting = ref(null)

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Published', value: 'published' },
  { label: 'Drafts', value: 'draft' }
]

const filteredSongs = computed(() => {
  if (activeFilter.value === 'all') {
    return store.songs
  }
  return store.songs.filter(s => s.status === activeFilter.value)
})

onMounted(async () => {
  // Fetch songs from Firestore when component mounts
  await store.fetchSongs()
})

function formatPlays(plays) {
  if (plays >= 1000000) {
    return (plays / 1000000).toFixed(1) + 'M'
  } else if (plays >= 1000) {
    return (plays / 1000).toFixed(1) + 'K'
  }
  return plays.toString()
}

async function toggleStatus(id) {
  await store.toggleStatus(id)
}

async function deleteSong(id) {
  if (confirm('Are you sure you want to delete this track? This action cannot be undone.')) {
    isDeleting.value = id
    await store.removeSong(id)
    isDeleting.value = null
  }
}
</script>
