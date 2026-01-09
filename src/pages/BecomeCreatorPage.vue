<template>
  <div class="py-12 pb-24">
    <!-- Hero Section -->
    <section class="relative overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-10 left-0 w-96 h-96 bg-[#8b5a3c] rounded-full blur-3xl opacity-50"></div>
        <div class="absolute top-52 right-0 w-80 h-80 bg-[#6b4423] rounded-full blur-3xl opacity-40"></div>
      </div>

      <div class="relative max-w-7xl mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Left Content -->
          <div class="space-y-6">
            <!-- Badge -->
            <div class="inline-flex items-center gap-2 pl-3 pr-4 h-9 bg-white/60 backdrop-blur-sm border border-white/20 rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
              <svg class="w-4 h-4 text-[#6b4423]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
              <span class="text-sm text-[#364153] font-normal">Join our creator community</span>
            </div>

            <!-- Headline -->
            <div class="space-y-1">
              <h1 class="text-5xl lg:text-6xl font-black leading-[1.1]">
                <span class="bg-gradient-to-b from-[#8b5a3c] via-[#6b4423] to-[#4a2f1a] bg-clip-text text-transparent">
                  Become a
                </span>
              </h1>
              <h1 class="text-5xl lg:text-6xl font-black text-[#101828] leading-[1.1]">Creator</h1>
            </div>

            <!-- Description -->
            <p class="text-lg text-[#4a5565] max-w-lg leading-7">
              Share your music with the world. Earn fans, grow your audience, and take control of your releases with Tune Roll's creator platform.
            </p>

            <!-- Benefits List -->
            <div class="space-y-3 pt-4">
              <div class="flex items-center gap-3">
                <div class="w-6 h-6 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-[#364153]">Upload your music in seconds</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-6 h-6 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-[#364153]">Manage releases in your creator dashboard</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-6 h-6 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span class="text-[#364153]">Share playlists with your listeners</span>
              </div>
            </div>
          </div>

          <!-- Right Content - Vinyl Illustration -->
          <div class="relative hidden lg:flex justify-center items-center">
            <div class="relative">
              <!-- Vinyl Record SVG -->
              <div class="w-80 h-80 relative animate-spin-slow">
                <svg viewBox="0 0 200 200" class="w-full h-full">
                  <!-- Outer ring -->
                  <circle cx="100" cy="100" r="95" fill="url(#vinylGradient)" />
                  <!-- Grooves -->
                  <circle cx="100" cy="100" r="85" fill="none" stroke="#2a1810" stroke-width="0.5" opacity="0.3" />
                  <circle cx="100" cy="100" r="75" fill="none" stroke="#2a1810" stroke-width="0.5" opacity="0.3" />
                  <circle cx="100" cy="100" r="65" fill="none" stroke="#2a1810" stroke-width="0.5" opacity="0.3" />
                  <circle cx="100" cy="100" r="55" fill="none" stroke="#2a1810" stroke-width="0.5" opacity="0.3" />
                  <!-- Label -->
                  <circle cx="100" cy="100" r="35" fill="url(#labelGradient)" />
                  <!-- Center hole -->
                  <circle cx="100" cy="100" r="5" fill="#1a0f0a" />
                  <!-- Shine effect -->
                  <ellipse cx="70" cy="70" rx="30" ry="20" fill="white" opacity="0.1" transform="rotate(-45 70 70)" />
                  <defs>
                    <linearGradient id="vinylGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#3d2517" />
                      <stop offset="50%" stop-color="#1a0f0a" />
                      <stop offset="100%" stop-color="#2a1810" />
                    </linearGradient>
                    <linearGradient id="labelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#8b5a3c" />
                      <stop offset="100%" stop-color="#6b4423" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <!-- Sound waves -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="absolute w-96 h-96 border border-[#8b5a3c]/20 rounded-full animate-ping-slow"></div>
                <div class="absolute w-[28rem] h-[28rem] border border-[#8b5a3c]/10 rounded-full animate-ping-slower"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Requirements & Form Section -->
    <section class="max-w-4xl mx-auto px-6 mt-16">
      <!-- Requirements Checklist -->
      <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] p-6 mb-8">
        <h2 class="text-xl font-bold text-[#101828] mb-4">Before you continue</h2>
        <p class="text-[#4a5565] mb-6">Please confirm you meet our creator requirements:</p>
        
        <div class="space-y-4">
          <label class="flex items-start gap-3 cursor-pointer group">
            <div class="relative mt-0.5">
              <input 
                type="checkbox" 
                v-model="requirements.ownsRights"
                class="sr-only peer"
              />
              <div class="w-5 h-5 border-2 border-[#d4b5a0] rounded transition-colors peer-checked:bg-gradient-to-b peer-checked:from-[#8b5a3c] peer-checked:to-[#6b4423] peer-checked:border-transparent group-hover:border-[#8b5a3c]">
                <svg class="w-full h-full text-white opacity-0 peer-checked:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <svg v-if="requirements.ownsRights" class="absolute inset-0 w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <span class="text-[#364153]">I own the rights to my music or have proper licensing</span>
          </label>

          <label class="flex items-start gap-3 cursor-pointer group">
            <div class="relative mt-0.5">
              <input 
                type="checkbox" 
                v-model="requirements.audioFormats"
                class="sr-only peer"
              />
              <div class="w-5 h-5 border-2 border-[#d4b5a0] rounded transition-colors peer-checked:bg-gradient-to-b peer-checked:from-[#8b5a3c] peer-checked:to-[#6b4423] peer-checked:border-transparent group-hover:border-[#8b5a3c]">
              </div>
              <svg v-if="requirements.audioFormats" class="absolute inset-0 w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <span class="text-[#364153]">My audio files are MP3, WAV, or FLAC format</span>
          </label>

          <label class="flex items-start gap-3 cursor-pointer group">
            <div class="relative mt-0.5">
              <input 
                type="checkbox" 
                v-model="requirements.guidelines"
                class="sr-only peer"
              />
              <div class="w-5 h-5 border-2 border-[#d4b5a0] rounded transition-colors peer-checked:bg-gradient-to-b peer-checked:from-[#8b5a3c] peer-checked:to-[#6b4423] peer-checked:border-transparent group-hover:border-[#8b5a3c]">
              </div>
              <svg v-if="requirements.guidelines" class="absolute inset-0 w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <span class="text-[#364153]">I agree to follow the community guidelines</span>
          </label>
        </div>
      </div>

      <!-- Onboarding Form -->
      <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
        <div class="px-6 py-4 border-b border-[#e8d4be]/50">
          <h2 class="text-xl font-bold text-[#101828]">Creator Profile</h2>
          <p class="text-[#6a7282] text-sm mt-1">Tell us about yourself as a creator</p>
        </div>

        <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
          <!-- Error Message -->
          <div v-if="error" class="p-4 bg-red-50 border border-red-200 rounded-xl">
            <p class="text-red-600 text-sm flex items-center gap-2">
              <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              {{ error }}
            </p>
          </div>

          <!-- Display Name -->
          <div>
            <label for="displayName" class="block text-sm font-medium text-[#101828] mb-2">
              Display Name <span class="text-red-500">*</span>
            </label>
            <input
              id="displayName"
              v-model="form.displayName"
              type="text"
              placeholder="Your artist or creator name"
              :disabled="isLoading"
              class="w-full px-4 h-11 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              :class="{ 'border-red-500 focus:ring-red-500/50': errors.displayName }"
            />
            <p v-if="errors.displayName" class="mt-1 text-sm text-red-500">{{ errors.displayName }}</p>
          </div>

          <!-- Bio -->
          <div>
            <label for="bio" class="block text-sm font-medium text-[#101828] mb-2">
              Short Bio <span class="text-[#6a7282]">(optional)</span>
            </label>
            <textarea
              id="bio"
              v-model="form.bio"
              rows="3"
              placeholder="Tell your listeners about yourself..."
              :disabled="isLoading"
              class="w-full px-4 py-3 bg-white border border-[#d4b5a0] rounded-xl text-[#101828] placeholder-[#6a7282] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed"
            ></textarea>
            <p class="mt-1 text-sm text-[#6a7282]">{{ form.bio.length }}/300 characters</p>
          </div>

          <!-- Genre Focus -->
          <div>
            <label class="block text-sm font-medium text-[#101828] mb-2">
              Genre Focus <span class="text-red-500">*</span>
            </label>
            <p class="text-sm text-[#6a7282] mb-3">Select the genres that best describe your music</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="genre in availableGenres"
                :key="genre"
                type="button"
                :disabled="isLoading"
                @click="toggleGenre(genre)"
                :class="[
                  'px-4 h-9 rounded-full text-sm font-normal transition-all duration-200 min-h-[36px] disabled:opacity-50',
                  form.genres.includes(genre)
                    ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]'
                    : 'bg-white border border-[#d4b5a0] text-[#364153] hover:border-[#8b5a3c] hover:bg-white/80'
                ]"
              >
                {{ genre }}
              </button>
            </div>
            <p v-if="errors.genres" class="mt-2 text-sm text-red-500">{{ errors.genres }}</p>
          </div>

          <!-- Terms Agreement -->
          <div class="p-4 bg-[#f5e6d3]/50 rounded-xl border border-[#e8d4be]">
            <label class="flex items-start gap-3 cursor-pointer group">
              <div class="relative mt-0.5">
                <input 
                  type="checkbox" 
                  v-model="form.acceptTerms"
                  :disabled="isLoading"
                  class="sr-only peer"
                />
                <div class="w-5 h-5 border-2 border-[#d4b5a0] rounded transition-colors peer-checked:bg-gradient-to-b peer-checked:from-[#8b5a3c] peer-checked:to-[#6b4423] peer-checked:border-transparent group-hover:border-[#8b5a3c]">
                </div>
                <svg v-if="form.acceptTerms" class="absolute inset-0 w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <span class="text-[#364153] text-sm">
                I agree to the <a href="#" class="text-[#6b4423] font-medium hover:underline">Creator Terms of Service</a> 
                and confirm that I own the rights to all music I upload.
              </span>
            </label>
            <p v-if="errors.acceptTerms" class="mt-2 text-sm text-red-500">{{ errors.acceptTerms }}</p>
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              :disabled="isLoading || !isFormValid"
              class="flex-1 inline-flex items-center justify-center gap-2 px-6 h-12 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <svg v-if="isLoading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
              <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
              {{ isLoading ? 'Setting Up...' : 'Become a Creator' }}
            </button>
            <RouterLink
              to="/"
              class="px-6 h-12 text-[#6b4423] font-normal rounded-full border border-[#d4b5a0] hover:bg-[#6b4423]/5 transition-all duration-200 flex items-center justify-center"
            >
              Cancel
            </RouterLink>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

const router = useRouter()
const authStore = useAuthStore()
const { currentUser, userProfile, isCreator } = storeToRefs(authStore)

const isLoading = ref(false)
const error = ref('')

const requirements = reactive({
  ownsRights: true,
  audioFormats: true,
  guidelines: true
})

const form = reactive({
  displayName: '',
  bio: '',
  genres: [],
  acceptTerms: false
})

const errors = reactive({
  displayName: '',
  genres: '',
  acceptTerms: ''
})

const availableGenres = [
  'Pop', 'Rock', 'Jazz', 'Electronic', 'Hip Hop', 'R&B',
  'Classical', 'Indie', 'Lo-fi', 'EDM', 'Country', 'Folk',
  'Soul', 'Funk', 'Blues', 'Metal', 'Reggae', 'Latin'
]

// Pre-fill display name from user profile
onMounted(() => {
  if (isCreator.value) {
    router.replace('/creator')
    return
  }
  
  if (currentUser.value?.displayName) {
    form.displayName = currentUser.value.displayName
  } else if (userProfile.value?.displayName) {
    form.displayName = userProfile.value.displayName
  }
})

const isFormValid = computed(() => {
  return (
    form.displayName.trim() !== '' &&
    form.genres.length > 0 &&
    form.acceptTerms &&
    requirements.ownsRights &&
    requirements.audioFormats &&
    requirements.guidelines
  )
})

function toggleGenre(genre) {
  const index = form.genres.indexOf(genre)
  if (index === -1) {
    if (form.genres.length < 5) {
      form.genres.push(genre)
    }
  } else {
    form.genres.splice(index, 1)
  }
  errors.genres = ''
}

function validateForm() {
  let isValid = true
  
  // Reset errors
  errors.displayName = ''
  errors.genres = ''
  errors.acceptTerms = ''
  
  if (!form.displayName.trim()) {
    errors.displayName = 'Display name is required'
    isValid = false
  } else if (form.displayName.trim().length < 2) {
    errors.displayName = 'Display name must be at least 2 characters'
    isValid = false
  }
  
  if (form.genres.length === 0) {
    errors.genres = 'Please select at least one genre'
    isValid = false
  }
  
  if (!form.acceptTerms) {
    errors.acceptTerms = 'You must accept the terms to continue'
    isValid = false
  }
  
  if (!requirements.ownsRights || !requirements.audioFormats || !requirements.guidelines) {
    error.value = 'Please confirm all requirements before continuing'
    isValid = false
  }
  
  return isValid
}

async function handleSubmit() {
  if (!validateForm()) return
  
  error.value = ''
  isLoading.value = true
  
  try {
    const result = await authStore.updateUserToCreator({
      displayName: form.displayName.trim(),
      bio: form.bio.trim().slice(0, 300),
      genres: form.genres
    })
    
    if (result.success) {
      router.push('/creator')
    } else {
      error.value = result.error || 'Failed to update profile. Please try again.'
    }
  } catch (e) {
    console.error('Error becoming creator:', e)
    error.value = 'An unexpected error occurred. Please try again.'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes ping-slow {
  0% {
    transform: scale(1);
    opacity: 0.3;
  }
  100% {
    transform: scale(1.2);
    opacity: 0;
  }
}

@keyframes ping-slower {
  0% {
    transform: scale(1);
    opacity: 0.2;
  }
  100% {
    transform: scale(1.3);
    opacity: 0;
  }
}

.animate-spin-slow {
  animation: spin-slow 20s linear infinite;
}

.animate-ping-slow {
  animation: ping-slow 3s ease-out infinite;
}

.animate-ping-slower {
  animation: ping-slower 4s ease-out infinite;
}
</style>
