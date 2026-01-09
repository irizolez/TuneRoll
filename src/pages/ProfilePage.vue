<template>
  <div class="py-12">
    <div class="max-w-4xl mx-auto px-6">
      <!-- Profile Header -->
      <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] p-8 mb-8">
        <div class="flex flex-col md:flex-row items-center md:items-start gap-8">
          <!-- Avatar -->
          <div class="relative">
            <div class="w-32 h-32 rounded-full bg-gradient-to-br from-[#8b5a3c] to-[#6b4423] flex items-center justify-center text-white text-4xl font-bold shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]">
              {{ user.name.charAt(0) }}
            </div>
            <button 
              class="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] flex items-center justify-center text-[#6a7282] hover:text-[#8b5a3c] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
              aria-label="Change profile photo"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </button>
          </div>

          <!-- User Info -->
          <div class="flex-1 text-center md:text-left">
            <h1 class="text-3xl font-bold text-[#101828] leading-[38px]">{{ user.name }}</h1>
            <p class="text-[#6a7282] mt-1">{{ user.email }}</p>
            
            <div class="flex flex-wrap justify-center md:justify-start gap-6 mt-4 text-sm">
              <div>
                <span class="font-bold text-[#101828]">{{ user.playlists }}</span>
                <span class="text-[#6a7282] ml-1">Playlists</span>
              </div>
              <div>
                <span class="font-bold text-[#101828]">{{ user.likedSongs }}</span>
                <span class="text-[#6a7282] ml-1">Liked Songs</span>
              </div>
            </div>
          </div>

          <!-- Edit Button -->
          <button class="px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2">
            Edit Profile
          </button>
        </div>
      </div>

      <!-- Settings Sections -->
      <div class="space-y-6">
        <!-- Account Settings -->
        <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
          <div class="px-6 py-4 border-b border-[#e8d4be]/50">
            <h2 class="text-xl font-bold text-[#101828]">Account Settings</h2>
          </div>
          
          <div class="divide-y divide-[#e8d4be]/50">
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Email</h3>
                <p class="text-sm text-[#6a7282]">{{ user.email }}</p>
              </div>
              <button class="text-[#6b4423] font-medium hover:underline text-sm min-h-[44px] px-4 -mr-4 transition-colors hover:text-[#8b5a3c]">Change</button>
            </div>
            
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Password</h3>
                <p class="text-sm text-[#6a7282]">Last changed 3 months ago</p>
              </div>
              <button class="text-[#6b4423] font-medium hover:underline text-sm min-h-[44px] px-4 -mr-4 transition-colors hover:text-[#8b5a3c]">Update</button>
            </div>
            
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Two-Factor Authentication</h3>
                <p class="text-sm text-[#6a7282]">Add an extra layer of security</p>
              </div>
              <button 
                :class="[
                  'relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
                  twoFactorEnabled ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423]' : 'bg-[#d4b5a0]'
                ]"
                @click="twoFactorEnabled = !twoFactorEnabled"
                :aria-checked="twoFactorEnabled"
                role="switch"
                aria-label="Toggle two-factor authentication"
              >
                <span 
                  :class="[
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition-transform duration-200 ease-in-out mt-1',
                    twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
                  ]"
                ></span>
              </button>
            </div>
          </div>
        </div>

        <!-- Creator Status Section - Only shown if user is a creator -->
        <div v-if="isCreator" class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
          <div class="px-6 py-4 border-b border-[#e8d4be]/50">
            <h2 class="text-xl font-bold text-[#101828]">Creator Status</h2>
          </div>
          
          <div class="p-6 space-y-6">
            <!-- Status Badge -->
            <div class="flex items-center gap-3">
              <span class="px-4 py-2 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white text-sm font-medium rounded-full shadow-sm">
                🎧 You are a Creator
              </span>
            </div>
            
            <!-- Description -->
            <p class="text-sm text-[#6a7282]">
              You have access to Creator Dashboard and can upload tracks.
            </p>
            
            <!-- Go to Dashboard Button -->
            <div class="flex flex-col sm:flex-row sm:items-center gap-4">
              <RouterLink 
                to="/creator"
                class="inline-flex items-center justify-center px-6 h-11 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal rounded-full shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
              >
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                </svg>
                Go to Creator Dashboard
              </RouterLink>
            </div>
            
            <!-- Stop Being Creator -->
            <div class="pt-4 border-t border-[#e8d4be]/50">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 class="font-medium text-[#101828]">Stop Being a Creator</h3>
                  <p class="text-sm text-[#6a7282]">You can always become a creator again later</p>
                </div>
                <button 
                  @click="showStopCreatorModal = true"
                  class="px-6 h-11 bg-white border-2 border-red-300 text-red-600 font-normal rounded-lg hover:bg-red-50 hover:border-red-400 transition-colors duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2"
                >
                  Stop Being a Creator
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Preferences -->
        <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
          <div class="px-6 py-4 border-b border-[#e8d4be]/50">
            <h2 class="text-xl font-bold text-[#101828]">Preferences</h2>
          </div>
          
          <div class="divide-y divide-[#e8d4be]/50">
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Audio Quality</h3>
                <p class="text-sm text-[#6a7282]">High quality streaming</p>
              </div>
              <select class="bg-white border border-[#d4b5a0] rounded-lg px-3 py-2 text-sm text-[#364153] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] min-h-[40px] transition-colors">
                <option>Auto</option>
                <option>Low</option>
                <option>Normal</option>
                <option selected>High</option>
                <option>Very High</option>
              </select>
            </div>
            
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Download Quality</h3>
                <p class="text-sm text-[#6a7282]">Quality for offline listening</p>
              </div>
              <select class="bg-white border border-[#d4b5a0] rounded-lg px-3 py-2 text-sm text-[#364153] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] min-h-[40px] transition-colors">
                <option>Low</option>
                <option>Normal</option>
                <option selected>High</option>
                <option>Very High</option>
              </select>
            </div>
            
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Autoplay</h3>
                <p class="text-sm text-[#6a7282]">Play similar songs when your music ends</p>
              </div>
              <button 
                :class="[
                  'relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
                  autoplayEnabled ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423]' : 'bg-[#d4b5a0]'
                ]"
                @click="autoplayEnabled = !autoplayEnabled"
                :aria-checked="autoplayEnabled"
                role="switch"
                aria-label="Toggle autoplay"
              >
                <span 
                  :class="[
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition-transform duration-200 ease-in-out mt-1',
                    autoplayEnabled ? 'translate-x-6' : 'translate-x-1'
                  ]"
                ></span>
              </button>
            </div>
          </div>
        </div>

        <!-- Notifications -->
        <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
          <div class="px-6 py-4 border-b border-[#e8d4be]/50">
            <h2 class="text-xl font-bold text-[#101828]">Notifications</h2>
          </div>
          
          <div class="divide-y divide-[#e8d4be]/50">
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">New Releases</h3>
                <p class="text-sm text-[#6a7282]">Get notified about new music from artists you follow</p>
              </div>
              <button 
                :class="[
                  'relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
                  newReleasesEnabled ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423]' : 'bg-[#d4b5a0]'
                ]"
                @click="newReleasesEnabled = !newReleasesEnabled"
                :aria-checked="newReleasesEnabled"
                role="switch"
                aria-label="Toggle new releases notifications"
              >
                <span 
                  :class="[
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition-transform duration-200 ease-in-out mt-1',
                    newReleasesEnabled ? 'translate-x-6' : 'translate-x-1'
                  ]"
                ></span>
              </button>
            </div>
            
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Playlist Updates</h3>
                <p class="text-sm text-[#6a7282]">Updates to playlists you follow</p>
              </div>
              <button 
                :class="[
                  'relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
                  playlistUpdatesEnabled ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423]' : 'bg-[#d4b5a0]'
                ]"
                @click="playlistUpdatesEnabled = !playlistUpdatesEnabled"
                :aria-checked="playlistUpdatesEnabled"
                role="switch"
                aria-label="Toggle playlist updates notifications"
              >
                <span 
                  :class="[
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition-transform duration-200 ease-in-out mt-1',
                    playlistUpdatesEnabled ? 'translate-x-6' : 'translate-x-1'
                  ]"
                ></span>
              </button>
            </div>
            
            <div class="px-6 py-4 flex items-center justify-between min-h-[72px]">
              <div>
                <h3 class="font-medium text-[#101828]">Marketing Emails</h3>
                <p class="text-sm text-[#6a7282]">Offers, tips, and promotions from Tune Roll</p>
              </div>
              <button 
                :class="[
                  'relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2',
                  marketingEnabled ? 'bg-gradient-to-b from-[#8b5a3c] to-[#6b4423]' : 'bg-[#d4b5a0]'
                ]"
                @click="marketingEnabled = !marketingEnabled"
                :aria-checked="marketingEnabled"
                role="switch"
                aria-label="Toggle marketing emails"
              >
                <span 
                  :class="[
                    'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition-transform duration-200 ease-in-out mt-1',
                    marketingEnabled ? 'translate-x-6' : 'translate-x-1'
                  ]"
                ></span>
              </button>
            </div>
          </div>
        </div>

        <!-- Danger Zone -->
        <div class="bg-white/60 backdrop-blur-sm border border-red-200 rounded-2xl shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden">
          <div class="px-6 py-4 border-b border-red-200">
            <h2 class="text-xl font-bold text-red-600">Danger Zone</h2>
          </div>
          
          <div class="p-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 class="font-medium text-[#101828]">Delete Account</h3>
                <p class="text-sm text-[#6a7282]">Permanently delete your account and all data</p>
              </div>
              <button class="px-6 h-11 bg-red-600 text-white font-normal rounded-lg hover:bg-red-700 transition-colors duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 hover:shadow-lg">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stop Being Creator Confirmation Modal -->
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
          v-if="showStopCreatorModal" 
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <!-- Backdrop -->
          <div 
            class="absolute inset-0 bg-black/50 backdrop-blur-sm"
            @click="showStopCreatorModal = false"
          ></div>
          
          <!-- Modal Content -->
          <div class="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 z-10">
            <!-- Warning Icon -->
            <div class="flex justify-center mb-4">
              <div class="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
              </div>
            </div>
            
            <h3 class="text-xl font-bold text-[#101828] text-center mb-2">
              Are you sure you want to stop being a creator?
            </h3>
            
            <ul class="text-sm text-[#6a7282] space-y-2 mb-6 mt-4">
              <li class="flex items-start gap-2">
                <span class="text-[#8b5a3c]">•</span>
                Your tracks will remain available
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#8b5a3c]">•</span>
                You will not be able to upload new ones
              </li>
              <li class="flex items-start gap-2">
                <span class="text-[#8b5a3c]">•</span>
                You can become a creator again at any time
              </li>
            </ul>
            
            <!-- Modal Buttons -->
            <div class="flex flex-col-reverse sm:flex-row gap-3">
              <button 
                @click="showStopCreatorModal = false"
                class="flex-1 px-6 h-11 bg-white border border-[#d4b5a0] text-[#364153] font-normal rounded-lg hover:bg-[#f5ebe0] transition-colors duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button 
                @click="handleStopBeingCreator"
                :disabled="isDowngrading"
                class="flex-1 px-6 h-11 bg-red-600 text-white font-normal rounded-lg hover:bg-red-700 transition-colors duration-200 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <svg v-if="isDowngrading" class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                {{ isDowngrading ? 'Processing...' : 'Yes, Stop Being a Creator' }}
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
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import * as playlistService from '@/services/playlists'
import * as likesService from '@/services/likes'

const router = useRouter()
const authStore = useAuthStore()
const { currentUser, userProfile, isCreator } = storeToRefs(authStore)

// Stats state
const playlistCount = ref(0)
const likedSongsCount = ref(0)
const isLoadingStats = ref(false)

// User data from auth store
const user = computed(() => ({
  name: currentUser.value?.displayName || userProfile.value?.displayName || 'User',
  email: currentUser.value?.email || '',
  playlists: playlistCount.value,
  likedSongs: likedSongsCount.value
}))

// Fetch user stats
async function fetchUserStats() {
  if (!currentUser.value) return
  
  isLoadingStats.value = true
  try {
    // Fetch playlist count using service
    const playlistResult = await playlistService.getPlaylistCount(currentUser.value.uid)
    if (playlistResult.success) {
      playlistCount.value = playlistResult.data
    }
    
    // Fetch liked songs count
    const likedResult = await likesService.getLikedTrackIds(currentUser.value.uid)
    if (likedResult.success) {
      likedSongsCount.value = likedResult.data.length
    }
  } catch (e) {
    console.error('Error fetching user stats:', e)
  } finally {
    isLoadingStats.value = false
  }
}

// Load stats on mount
onMounted(() => {
  fetchUserStats()
})

// Settings toggles
const twoFactorEnabled = ref(false)
const autoplayEnabled = ref(true)
const newReleasesEnabled = ref(true)
const playlistUpdatesEnabled = ref(true)
const marketingEnabled = ref(false)

// Stop Being Creator Modal
const showStopCreatorModal = ref(false)
const isDowngrading = ref(false)

async function handleStopBeingCreator() {
  isDowngrading.value = true
  
  try {
    const result = await authStore.downgradeFromCreator()
    
    if (result.success) {
      showStopCreatorModal.value = false
      // Redirect to profile to refresh the page state
      router.push('/profile')
    } else {
      console.error('Failed to stop being creator:', result.error)
    }
  } catch (error) {
    console.error('Error stopping creator status:', error)
  } finally {
    isDowngrading.value = false
  }
}
</script>
