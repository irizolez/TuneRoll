<template>
  <div class="py-12 pb-24">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Page Header -->
      <div class="mb-8">
        <RouterLink 
          to="/creator" 
          class="inline-flex items-center gap-2 text-[#6b4423] hover:text-[#8b5a3c] transition-colors mb-4"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Back to Dashboard
        </RouterLink>
        <h1 class="text-4xl font-black text-[#101828] leading-[44px]">Edit Track</h1>
        <p class="text-[#4a5565] mt-2 leading-6">Update your track details</p>
      </div>

      <!-- Not Found State -->
      <div v-if="!song" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] p-12 text-center">
        <div class="w-16 h-16 mx-auto bg-[#e8d4be] rounded-full flex items-center justify-center mb-4">
          <svg class="w-8 h-8 text-[#8b5a3c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
        </div>
        <h3 class="text-xl font-bold text-[#101828] mb-2">Track not found</h3>
        <p class="text-[#6a7282] mb-6">The track you're looking for doesn't exist or has been deleted.</p>
        <RouterLink
          to="/creator"
          class="inline-flex items-center gap-2 px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition-all duration-200"
        >
          Back to Dashboard
        </RouterLink>
      </div>

      <div v-else class="grid lg:grid-cols-5 gap-8">
        <!-- Form Section -->
        <div class="lg:col-span-3">
          <form @submit.prevent="handleSubmit" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
            <div class="px-6 py-4 border-b border-[#e8d4be]/50">
              <h2 class="text-xl font-bold text-[#101828]">Track Details</h2>
            </div>

            <div class="p-6 space-y-6">
              <!-- Song Title -->
              <div>
                <label for="title" class="block text-sm font-medium text-[#101828] mb-2">
                  Song Title <span class="text-red-500">*</span>
                </label>
                <input
                  id="title"
                  v-model="form.title"
                  type="text"
                  placeholder="Enter song title"
                  class="w-full px-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors"
                  :class="{ 'border-red-500 focus:ring-red-500/50': errors.title }"
                />
                <p v-if="errors.title" class="mt-1 text-sm text-red-500">{{ errors.title }}</p>
              </div>

              <!-- Artist Name -->
              <div>
                <label for="artist" class="block text-sm font-medium text-[#101828] mb-2">
                  Artist Name <span class="text-red-500">*</span>
                </label>
                <input
                  id="artist"
                  v-model="form.artist"
                  type="text"
                  placeholder="Your artist name"
                  class="w-full px-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors"
                  :class="{ 'border-red-500 focus:ring-red-500/50': errors.artist }"
                />
                <p v-if="errors.artist" class="mt-1 text-sm text-red-500">{{ errors.artist }}</p>
              </div>

              <!-- Genre & Mood Row -->
              <div class="grid sm:grid-cols-2 gap-4">
                <!-- Genre -->
                <div>
                  <label for="genre" class="block text-sm font-medium text-[#101828] mb-2">
                    Genre <span class="text-red-500">*</span>
                  </label>
                  <select
                    id="genre"
                    v-model="form.genre"
                    class="w-full px-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors appearance-none cursor-pointer"
                    :class="{ 'border-red-500 focus:ring-red-500/50': errors.genre }"
                  >
                    <option value="" disabled>Select genre</option>
                    <option v-for="genre in genres" :key="genre" :value="genre">{{ genre }}</option>
                  </select>
                  <p v-if="errors.genre" class="mt-1 text-sm text-red-500">{{ errors.genre }}</p>
                </div>

                <!-- Mood -->
                <div>
                  <label for="mood" class="block text-sm font-medium text-[#101828] mb-2">
                    Mood/Tag <span class="text-[#6a7282]">(optional)</span>
                  </label>
                  <select
                    id="mood"
                    v-model="form.mood"
                    class="w-full px-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Select mood</option>
                    <option v-for="mood in moods" :key="mood" :value="mood">{{ mood }}</option>
                  </select>
                </div>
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
                  placeholder="Tell listeners about your track..."
                  class="w-full px-4 py-3 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors resize-none"
                ></textarea>
              </div>

              <!-- Cover Image Upload -->
              <div>
                <label class="block text-sm font-medium text-[#101828] mb-2">
                  Cover Image <span class="text-[#6a7282]">(optional)</span>
                </label>
                <div 
                  class="relative border-2 border-dashed border-[#d4b5a0] rounded-xl p-6 text-center hover:border-[#8b5a3c] transition-colors cursor-pointer"
                  :class="{ 'border-[#8b5a3c] bg-[#8b5a3c]/5': coverPreview }"
                  @click="$refs.coverInput.click()"
                  @dragover.prevent
                  @drop.prevent="handleCoverDrop"
                >
                  <input
                    ref="coverInput"
                    type="file"
                    accept="image/*"
                    class="hidden"
                    @change="handleCoverChange"
                  />
                  <div v-if="coverPreview" class="flex items-center gap-4">
                    <img :src="coverPreview" alt="Cover preview" class="w-20 h-20 rounded-lg object-cover" />
                    <div class="text-left">
                      <p class="font-medium text-[#101828]">{{ coverFile?.name || 'Current cover' }}</p>
                      <p class="text-sm text-[#6a7282]">Click to change</p>
                    </div>
                  </div>
                  <div v-else>
                    <svg class="w-10 h-10 mx-auto text-[#8b5a3c] mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <p class="text-[#4a5565]">Click to upload or drag and drop</p>
                    <p class="text-sm text-[#6a7282] mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </div>

              <!-- Duration -->
              <div>
                <label for="duration" class="block text-sm font-medium text-[#101828] mb-2">
                  Duration <span class="text-red-500">*</span>
                </label>
                <input
                  id="duration"
                  v-model="form.duration"
                  type="text"
                  placeholder="e.g. 3:45"
                  class="w-full px-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors"
                  :class="{ 'border-red-500 focus:ring-red-500/50': errors.duration }"
                />
                <p v-if="errors.duration" class="mt-1 text-sm text-red-500">{{ errors.duration }}</p>
              </div>

              <!-- Publish Status -->
              <div class="flex items-center justify-between p-4 bg-white/60 rounded-xl border border-[#e8d4be]">
                <div>
                  <h3 class="font-medium text-[#101828]">Published</h3>
                  <p class="text-sm text-[#6a7282]">Make this track visible to everyone</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  :aria-checked="form.status === 'published'"
                  :class="[
                    'relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
                    form.status === 'published' ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423]' : 'bg-[#d4b5a0]'
                  ]"
                  @click="form.status = form.status === 'published' ? 'draft' : 'published'"
                >
                  <span
                    :class="[
                      'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition-transform duration-200 ease-in-out mt-1',
                      form.status === 'published' ? 'translate-x-6' : 'translate-x-1'
                    ]"
                  ></span>
                </button>
              </div>

              <!-- Upload Progress -->
              <div v-if="isSubmitting && coverFile && coverProgress > 0 && coverProgress < 100" class="mt-4">
                <div class="flex justify-between text-sm text-[#4a5565] mb-1">
                  <span>Uploading new cover...</span>
                  <span>{{ Math.round(coverProgress) }}%</span>
                </div>
                <div class="w-full h-2 bg-[#e8d4be] rounded-full overflow-hidden">
                  <div 
                    class="h-full bg-gradient-to-r from-[#8b5a3c] to-[#6b4423] transition-all duration-300"
                    :style="{ width: `${coverProgress}%` }"
                  ></div>
                </div>
              </div>

              <!-- Update Error -->
              <div v-if="updateError" class="p-4 bg-red-50 border border-red-200 rounded-xl mt-4">
                <p class="text-red-600 text-sm flex items-center gap-2">
                  <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  {{ updateError }}
                </p>
              </div>
            </div>

            <!-- Form Actions -->
            <div class="px-6 py-4 border-t border-[#e8d4be]/50 flex justify-between">
              <button
                type="button"
                @click="handleDelete"
                :disabled="isDeleting"
                class="px-6 h-11 inline-flex items-center justify-center gap-2 bg-red-50 border border-red-200 text-red-600 font-normal rounded-full hover:bg-red-100 transition-colors min-h-[44px] disabled:opacity-50"
              >
                <svg v-if="isDeleting" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
                {{ isDeleting ? 'Deleting...' : 'Delete Track' }}
              </button>

              <div class="flex gap-4">
                <RouterLink
                  to="/creator"
                  class="px-6 h-11 inline-flex items-center justify-center bg-white border border-[#d4b5a0] text-[#364153] font-normal rounded-full hover:bg-[#f5e6d3] transition-colors min-h-[44px]"
                >
                  Cancel
                </RouterLink>
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="px-6 h-11 inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
                >
                  <svg v-if="isSubmitting" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {{ isSubmitting ? 'Saving...' : 'Save Changes' }}
                </button>
              </div>
            </div>
          </form>
        </div>

        <!-- Preview Section -->
        <div class="lg:col-span-2">
          <div class="sticky top-24">
            <h3 class="text-lg font-bold text-[#101828] mb-4">Preview</h3>
            
            <!-- Track Card Preview -->
            <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
              <!-- Cover -->
              <div class="aspect-square bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] flex items-center justify-center">
                <img
                  v-if="coverPreview"
                  :src="coverPreview"
                  alt="Cover preview"
                  class="w-full h-full object-cover"
                />
                <svg v-else class="w-20 h-20 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                </svg>
              </div>

              <!-- Info -->
              <div class="p-5">
                <h4 class="font-bold text-[#101828] text-lg truncate">
                  {{ form.title || 'Song Title' }}
                </h4>
                <p class="text-[#4a5565] text-sm mt-1 truncate">
                  {{ form.artist || 'Artist Name' }}
                </p>
                <div class="flex items-center justify-between mt-3 text-sm text-[#6a7282]">
                  <span>{{ form.genre || 'Genre' }}</span>
                  <span>{{ form.duration || '0:00' }}</span>
                </div>
                <div v-if="form.mood" class="mt-3">
                  <span class="px-3 py-1 bg-[#e8d4be] text-[#6b4423] text-xs rounded-full">
                    {{ form.mood }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Status Badge -->
            <div class="mt-4 p-4 bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl">
              <div class="flex items-center gap-3">
                <span
                  :class="[
                    'w-3 h-3 rounded-full',
                    form.status === 'published' ? 'bg-green-500' : 'bg-amber-500'
                  ]"
                ></span>
                <span class="text-sm text-[#4a5565]">
                  {{ form.status === 'published' ? 'Published' : 'Draft (not visible)' }}
                </span>
              </div>
            </div>

            <!-- Stats -->
            <div class="mt-4 p-4 bg-white/60 backdrop-blur-sm border border-white/20 rounded-xl">
              <h4 class="text-sm font-medium text-[#101828] mb-3">Track Stats</h4>
              <div class="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div class="text-2xl font-bold text-[#6b4423]">{{ formatPlays(song?.plays || 0) }}</div>
                  <div class="text-xs text-[#6a7282]">Plays</div>
                </div>
                <div>
                  <div class="text-2xl font-bold text-[#6b4423]">{{ song?.createdAt }}</div>
                  <div class="text-xs text-[#6a7282]">Created</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { useCreatorSongsStore } from '@/stores/creatorSongsStore'
import { storeToRefs } from 'pinia'

const router = useRouter()
const route = useRoute()
const store = useCreatorSongsStore()

const genres = ['Jazz', 'Rock', 'Electronic', 'Hip Hop', 'Classical', 'Indie', 'Pop', 'R&B', 'Country', 'Metal', 'Lo-fi', 'EDM', 'Folk', 'Soul']
const moods = ['Relaxed', 'Energetic', 'Melancholic', 'Uplifting', 'Chill', 'Intense', 'Romantic', 'Dark', 'Happy', 'Peaceful']

const song = ref(null)
const updateError = ref('')

const form = reactive({
  title: '',
  artist: '',
  genre: '',
  mood: '',
  description: '',
  duration: '',
  status: 'published'
})

const errors = reactive({
  title: '',
  artist: '',
  genre: '',
  duration: '',
  cover: ''
})

const coverFile = ref(null)
const coverPreview = ref(null)
const isSubmitting = ref(false)
const isDeleting = ref(false)

// Computed upload progress
const coverProgress = computed(() => store.uploadProgress.cover)

onMounted(async () => {
  const songId = route.params.id
  
  // Try to get from store first
  song.value = store.getSongById(songId)
  
  // If not found, fetch songs and try again
  if (!song.value) {
    await store.fetchSongs()
    song.value = store.getSongById(songId)
  }
  
  if (song.value) {
    form.title = song.value.title
    form.artist = song.value.artist
    form.genre = song.value.genre
    form.mood = song.value.mood || ''
    form.description = song.value.description || ''
    form.duration = song.value.duration
    form.status = song.value.status
    coverPreview.value = song.value.coverUrl
  }
})

function handleCoverChange(e) {
  const file = e.target.files[0]
  if (file) {
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      errors.cover = 'Cover image must be less than 5MB'
      return
    }
    // Validate file type
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      errors.cover = 'Only JPG, PNG, or WebP images allowed'
      return
    }
    coverFile.value = file
    coverPreview.value = URL.createObjectURL(file)
    errors.cover = ''
  }
}

function handleCoverDrop(e) {
  const file = e.dataTransfer.files[0]
  if (file && file.type.startsWith('image/')) {
    if (file.size > 5 * 1024 * 1024) {
      errors.cover = 'Cover image must be less than 5MB'
      return
    }
    coverFile.value = file
    coverPreview.value = URL.createObjectURL(file)
    errors.cover = ''
  }
}

function validateForm() {
  let isValid = true
  Object.keys(errors).forEach(key => errors[key] = '')
  updateError.value = ''
  
  if (!form.title.trim()) {
    errors.title = 'Song title is required'
    isValid = false
  }
  
  if (!form.artist.trim()) {
    errors.artist = 'Artist name is required'
    isValid = false
  }
  
  if (!form.genre) {
    errors.genre = 'Please select a genre'
    isValid = false
  }
  
  if (!form.duration.trim()) {
    errors.duration = 'Duration is required'
    isValid = false
  } else if (!/^\d{1,2}:\d{2}$/.test(form.duration)) {
    errors.duration = 'Format should be m:ss (e.g. 3:45)'
    isValid = false
  }
  
  return isValid
}

async function handleSubmit() {
  if (!validateForm()) return
  
  isSubmitting.value = true
  updateError.value = ''
  
  try {
    const result = await store.updateSong(
      route.params.id,
      {
        title: form.title,
        artist: form.artist,
        genre: form.genre,
        mood: form.mood,
        description: form.description,
        duration: form.duration,
        status: form.status
      },
      null, // no new audio file
      coverFile.value // new cover if changed
    )
    
    if (result.success) {
      router.push('/creator')
    } else {
      updateError.value = result.error || 'Failed to update track. Please try again.'
    }
  } catch (e) {
    console.error('Update error:', e)
    updateError.value = 'An unexpected error occurred. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}

async function handleDelete() {
  if (confirm('Are you sure you want to delete this track? This action cannot be undone.')) {
    isDeleting.value = true
    try {
      const result = await store.removeSong(route.params.id)
      if (result.success) {
        router.push('/creator')
      } else {
        updateError.value = result.error || 'Failed to delete track. Please try again.'
      }
    } catch (e) {
      console.error('Delete error:', e)
      updateError.value = 'An unexpected error occurred. Please try again.'
    } finally {
      isDeleting.value = false
    }
  }
}

function formatPlays(plays) {
  if (plays >= 1000000) {
    return (plays / 1000000).toFixed(1) + 'M'
  } else if (plays >= 1000) {
    return (plays / 1000).toFixed(1) + 'K'
  }
  return plays.toString()
}
</script>
