<template>
  <div class="py-12 pb-24">
    <div class="max-w-4xl mx-auto px-6">
      <!-- Page Header -->
      <div class="mb-8">
        <RouterLink 
          to="/library" 
          class="inline-flex items-center gap-2 text-[#6b4423] hover:text-[#8b5a3c] transition-colors mb-4"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Library
        </RouterLink>
        <h1 class="text-4xl font-black text-[#101828] leading-[44px]">Create New Playlist</h1>
        <p class="text-[#4a5565] mt-2 leading-6">Organize your favorite tracks into a collection</p>
      </div>

      <!-- Form Card -->
      <form @submit.prevent="handleSubmit" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
        <div class="px-6 py-4 border-b border-[#e8d4be]/50">
          <h2 class="text-xl font-bold text-[#101828]">Playlist Details</h2>
        </div>

        <div class="p-6 space-y-6">
          <!-- Cover Image Upload -->
          <div>
            <label class="block text-sm font-medium text-[#101828] mb-2">
              Cover Image <span class="text-[#6a7282]">(optional)</span>
            </label>
            <div class="flex items-start gap-6">
              <!-- Preview -->
              <div 
                class="w-32 h-32 rounded-2xl bg-[#f5ebe0] border-2 border-dashed border-[#d4b5a0] flex items-center justify-center overflow-hidden flex-shrink-0"
                :class="{ 'border-solid border-[#8b5a3c]': coverPreview }"
              >
                <img 
                  v-if="coverPreview" 
                  :src="coverPreview" 
                  alt="Cover preview"
                  class="w-full h-full object-cover"
                />
                <svg v-else class="w-10 h-10 text-[#d4b5a0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                </svg>
              </div>
              
              <!-- Upload Controls -->
              <div class="flex-1">
                <input 
                  type="file" 
                  ref="coverInputRef"
                  accept="image/jpeg,image/png,image/webp"
                  class="hidden"
                  @change="handleCoverSelect"
                />
                <button 
                  type="button"
                  @click="coverInputRef?.click()"
                  class="px-4 h-10 bg-white border border-[#d4b5a0] text-[#364153] font-normal rounded-lg hover:bg-[#f5ebe0] transition-colors duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
                >
                  {{ coverFile ? 'Change Image' : 'Choose Image' }}
                </button>
                <p class="text-xs text-[#6a7282] mt-2">JPG, PNG, or WebP. Max 5MB. Recommended: 300x300px</p>
                
                <!-- Upload Progress -->
                <div v-if="uploadProgress > 0 && uploadProgress < 100" class="mt-3">
                  <div class="flex items-center justify-between text-xs text-[#6a7282] mb-1">
                    <span>Uploading...</span>
                    <span>{{ uploadProgress }}%</span>
                  </div>
                  <div class="h-2 bg-[#e8d4be] rounded-full overflow-hidden">
                    <div 
                      class="h-full bg-gradient-to-r from-[#8b5a3c] to-[#6b4423] transition-all duration-300"
                      :style="{ width: `${uploadProgress}%` }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Playlist Title -->
          <div>
            <label for="title" class="block text-sm font-medium text-[#101828] mb-2">
              Playlist Title <span class="text-red-500">*</span>
            </label>
            <input
              id="title"
              v-model="form.title"
              type="text"
              placeholder="Enter playlist title"
              class="w-full px-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors"
              :class="{ 'border-red-500 focus:ring-red-500/50': errors.title }"
            />
            <p v-if="errors.title" class="mt-1 text-sm text-red-500">{{ errors.title }}</p>
          </div>

          <!-- Description -->
          <div>
            <label for="description" class="block text-sm font-medium text-[#101828] mb-2">
              Description <span class="text-[#6a7282]">(optional)</span>
            </label>
            <textarea
              id="description"
              v-model="form.description"
              rows="3"
              placeholder="Describe your playlist..."
              class="w-full px-4 py-3 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors resize-none"
            ></textarea>
          </div>

          <!-- Visibility -->
          <div>
            <label class="block text-sm font-medium text-[#101828] mb-2">
              Visibility
            </label>
            <div class="flex gap-4">
              <label 
                class="flex items-center gap-3 px-4 py-3 bg-white border rounded-xl cursor-pointer transition-all duration-200"
                :class="form.isPublic ? 'border-[#8b5a3c] ring-2 ring-[#8b5a3c]/20' : 'border-[#d4b5a0] hover:border-[#8b5a3c]/50'"
              >
                <input 
                  type="radio" 
                  v-model="form.isPublic" 
                  :value="true"
                  class="sr-only"
                />
                <div 
                  class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                  :class="form.isPublic ? 'border-[#8b5a3c] bg-[#8b5a3c]' : 'border-[#d4b5a0]'"
                >
                  <svg v-if="form.isPublic" class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="6"/>
                  </svg>
                </div>
                <div>
                  <span class="font-medium text-[#101828]">Public</span>
                  <p class="text-xs text-[#6a7282]">Anyone can see this playlist</p>
                </div>
              </label>
              
              <label 
                class="flex items-center gap-3 px-4 py-3 bg-white border rounded-xl cursor-pointer transition-all duration-200"
                :class="!form.isPublic ? 'border-[#8b5a3c] ring-2 ring-[#8b5a3c]/20' : 'border-[#d4b5a0] hover:border-[#8b5a3c]/50'"
              >
                <input 
                  type="radio" 
                  v-model="form.isPublic" 
                  :value="false"
                  class="sr-only"
                />
                <div 
                  class="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"
                  :class="!form.isPublic ? 'border-[#8b5a3c] bg-[#8b5a3c]' : 'border-[#d4b5a0]'"
                >
                  <svg v-if="!form.isPublic" class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="6"/>
                  </svg>
                </div>
                <div>
                  <span class="font-medium text-[#101828]">Private</span>
                  <p class="text-xs text-[#6a7282]">Only you can see this playlist</p>
                </div>
              </label>
            </div>
          </div>

          <!-- Track Selection -->
          <div>
            <label class="block text-sm font-medium text-[#101828] mb-2">
              Add Tracks <span class="text-[#6a7282]">(optional)</span>
            </label>
            <p class="text-xs text-[#6a7282] mb-4">Select tracks from your liked songs or uploads to add to this playlist</p>
            
            <!-- Track Search -->
            <div class="relative mb-4">
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6a7282]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input
                v-model="trackSearchQuery"
                type="text"
                placeholder="Search tracks..."
                class="w-full pl-12 pr-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors"
              />
            </div>
            
            <!-- Selected Tracks Chips -->
            <div v-if="selectedTracks.length > 0" class="flex flex-wrap gap-2 mb-4">
              <span 
                v-for="track in selectedTracks" 
                :key="track.id"
                class="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white text-sm rounded-full"
              >
                {{ track.title }}
                <button 
                  type="button"
                  @click="removeTrack(track.id)"
                  class="w-4 h-4 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                >
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </span>
            </div>
            
            <!-- Available Tracks List -->
            <div class="max-h-64 overflow-y-auto border border-[#d4b5a0] rounded-xl bg-white divide-y divide-[#e8d4be]/50">
              <!-- Loading State -->
              <div v-if="isLoadingTracks" class="p-6 text-center">
                <div class="w-8 h-8 mx-auto mb-3 border-2 border-[#8b5a3c]/30 border-t-[#8b5a3c] rounded-full animate-spin"></div>
                <p class="text-sm text-[#6a7282]">Loading tracks...</p>
              </div>
              
              <!-- Empty State -->
              <div v-else-if="filteredTracks.length === 0" class="p-6 text-center text-[#6a7282]">
                <svg class="w-12 h-12 mx-auto mb-2 text-[#d4b5a0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                </svg>
                <p class="text-sm">No tracks available</p>
                <p class="text-xs mt-1">Tracks will appear once creators upload music</p>
              </div>
              
              <template v-else>
                <label 
                  v-for="track in filteredTracks" 
                  :key="track.id"
                  class="flex items-center gap-4 p-4 cursor-pointer hover:bg-[#f5ebe0]/50 transition-colors"
                >
                <input 
                  type="checkbox" 
                  :value="track.id"
                  :checked="isTrackSelected(track.id)"
                  @change="toggleTrack(track)"
                  class="sr-only"
                />
                <div 
                  class="w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors"
                  :class="isTrackSelected(track.id) ? 'bg-[#8b5a3c] border-[#8b5a3c]' : 'border-[#d4b5a0]'"
                >
                  <svg v-if="isTrackSelected(track.id)" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                
                <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img v-if="track.coverUrl" :src="track.coverUrl" :alt="track.title" class="w-full h-full object-cover" />
                  <svg v-else class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                  </svg>
                </div>
                
                <div class="flex-1 min-w-0">
                  <h4 class="font-medium text-[#101828] truncate">{{ track.title }}</h4>
                  <p class="text-sm text-[#6a7282] truncate">{{ track.artist }}</p>
                </div>
                
                <span class="text-sm text-[#6a7282]">{{ track.duration }}</span>
              </label>
              </template>
            </div>
          </div>
        </div>

        <!-- Form Actions -->
        <div class="px-6 py-4 border-t border-[#e8d4be]/50 flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
          <RouterLink 
            to="/library"
            class="px-6 h-11 bg-white border border-[#d4b5a0] text-[#364153] font-normal rounded-full hover:bg-[#f5ebe0] transition-colors duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2 flex items-center justify-center"
          >
            Cancel
          </RouterLink>
          <button 
            type="submit"
            :disabled="isSubmitting"
            class="px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <svg v-if="isSubmitting" class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            {{ isSubmitting ? 'Creating...' : 'Create Playlist' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import * as playlistService from '@/services/playlists'
import * as trackService from '@/services/tracks'

const router = useRouter()
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

// Form state
const form = ref({
  title: '',
  description: '',
  isPublic: true
})

const errors = ref({
  title: ''
})

// Cover image
const coverInputRef = ref(null)
const coverFile = ref(null)
const coverPreview = ref(null)
const uploadProgress = ref(0)

// Track selection
const trackSearchQuery = ref('')
const selectedTracks = ref([])

// Submission state
const isSubmitting = ref(false)

// Available tracks from Firestore
const availableTracks = ref([])
const isLoadingTracks = ref(false)

// Fetch published tracks from Firestore
async function fetchAvailableTracks() {
  isLoadingTracks.value = true
  try {
    const result = await trackService.getPublishedTracks(50)
    if (result.success) {
      availableTracks.value = result.data.map(track => ({
        id: track.id,
        title: track.title || 'Unknown Track',
        artist: track.artist || 'Unknown Artist',
        duration: formatDuration(track.duration),
        coverUrl: track.coverUrl
      }))
    } else {
      availableTracks.value = []
    }
  } catch (e) {
    console.error('Error fetching tracks:', e)
    availableTracks.value = []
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

// Load tracks on mount
onMounted(() => {
  fetchAvailableTracks()
})

// Computed
const filteredTracks = computed(() => {
  if (!trackSearchQuery.value.trim()) {
    return availableTracks.value
  }
  const query = trackSearchQuery.value.toLowerCase()
  return availableTracks.value.filter(track => 
    track.title.toLowerCase().includes(query) || 
    track.artist.toLowerCase().includes(query)
  )
})

// Methods
function handleCoverSelect(event) {
  const file = event.target.files?.[0]
  if (!file) return

  // Validate file type
  const validTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!validTypes.includes(file.type)) {
    alert('Please select a valid image file (JPG, PNG, or WebP)')
    return
  }

  // Validate file size (5MB max)
  if (file.size > 5 * 1024 * 1024) {
    alert('Image file must be less than 5MB')
    return
  }

  coverFile.value = file
  coverPreview.value = URL.createObjectURL(file)
}

function isTrackSelected(trackId) {
  return selectedTracks.value.some(t => t.id === trackId)
}

function toggleTrack(track) {
  if (isTrackSelected(track.id)) {
    selectedTracks.value = selectedTracks.value.filter(t => t.id !== track.id)
  } else {
    selectedTracks.value.push(track)
  }
}

function removeTrack(trackId) {
  selectedTracks.value = selectedTracks.value.filter(t => t.id !== trackId)
}

function validateForm() {
  errors.value.title = ''
  
  if (!form.value.title.trim()) {
    errors.value.title = 'Playlist title is required'
    return false
  }
  
  return true
}

async function handleSubmit() {
  if (!validateForm()) return
  if (!currentUser.value) {
    alert('Please log in to create a playlist')
    return
  }

  isSubmitting.value = true

  try {
    // Use the playlist service to create the playlist with cover upload
    const result = await playlistService.createPlaylist(
      currentUser.value.uid,
      currentUser.value.displayName || 'TuneRoll User',
      {
        title: form.value.title.trim(),
        description: form.value.description.trim() || '',
        trackIds: selectedTracks.value.map(t => t.id),
        isPublic: form.value.isPublic
      },
      coverFile.value,
      (progress) => {
        uploadProgress.value = progress
      }
    )

    if (result.success) {
      // Navigate to library
      router.push('/library')
    } else {
      console.error('Error creating playlist:', result.error)
      alert('Failed to create playlist. Please try again.')
    }
  } catch (error) {
    console.error('Error creating playlist:', error)
    alert('Failed to create playlist. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
