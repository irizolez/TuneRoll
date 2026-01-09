<template>
  <header class="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-black/10 shadow-sm">
    <div class="max-w-[1151px] mx-auto px-6 h-[72px] flex items-center justify-between">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center gap-3 group">
        <div class="w-10 h-10 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-[14px] shadow-lg flex items-center justify-center transition-transform group-hover:scale-105">
          <svg class="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2"/>
            <circle cx="12" cy="12" r="3" fill="currentColor"/>
            <path d="M12 4V2M12 22v-2M4 12H2M22 12h-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="text-2xl font-black bg-gradient-to-b from-[#8b5a3c] to-[#4a2f1a] bg-clip-text text-transparent tracking-tight">
          TUNE ROLL
        </span>
      </RouterLink>

      <!-- Navigation - Desktop -->
      <nav class="hidden md:flex items-center gap-8">
        <RouterLink 
          v-for="link in visibleNavLinks" 
          :key="link.path"
          :to="link.path"
          class="text-base text-[#364153] hover:text-[#6b4423] transition-colors duration-200 font-normal relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#6b4423] after:transition-all hover:after:w-full"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <!-- Auth Buttons - Desktop (Guest) -->
      <div v-if="!isAuthenticated" class="hidden md:flex items-center gap-3">
        <RouterLink 
          to="/login"
          class="px-5 py-2 text-[#6b4423] font-normal text-base hover:bg-[#6b4423]/10 rounded-full transition-all duration-200 min-h-[40px] flex items-center justify-center"
        >
          Sign In
        </RouterLink>
        <RouterLink 
          to="/register"
          class="px-5 py-2 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-200 min-h-[40px] flex items-center justify-center"
        >
          Sign Up
        </RouterLink>
      </div>

      <!-- User Menu - Desktop (Authenticated) -->
      <div v-else class="hidden md:flex items-center gap-4">
        <RouterLink 
          to="/profile"
          class="flex items-center gap-2 px-4 py-2 text-[#364153] hover:text-[#6b4423] hover:bg-[#6b4423]/5 rounded-full transition-all duration-200"
        >
          <div class="w-8 h-8 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-full flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </div>
          <span class="text-sm font-medium">Profile</span>
        </RouterLink>
        <button 
          @click="handleLogout"
          :disabled="authLoading"
          class="px-5 py-2 text-[#6b4423] font-normal text-base hover:bg-[#6b4423]/10 rounded-full transition-all duration-200 min-h-[40px] flex items-center justify-center disabled:opacity-50"
        >
          <svg v-if="authLoading" class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
          </svg>
          Logout
        </button>
      </div>

      <!-- Mobile Menu Button -->
      <button 
        class="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
        @click="mobileMenuOpen = !mobileMenuOpen"
        aria-label="Toggle menu"
      >
        <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div 
        v-if="mobileMenuOpen"
        class="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 px-6 py-4 shadow-lg"
      >
        <nav class="flex flex-col gap-2">
          <RouterLink 
            v-for="link in visibleNavLinks" 
            :key="link.path"
            :to="link.path"
            class="text-[#364153] hover:text-[#6b4423] hover:bg-[#6b4423]/5 transition-colors font-normal py-3 px-4 rounded-lg min-h-[44px] flex items-center"
            @click="mobileMenuOpen = false"
          >
            {{ link.label }}
          </RouterLink>
          
          <!-- Guest Mobile Menu -->
          <template v-if="!isAuthenticated">
            <div class="border-t border-gray-200 mt-2 pt-4 flex flex-col gap-2">
              <RouterLink 
                to="/login"
                class="text-[#6b4423] font-normal py-3 px-4 rounded-lg hover:bg-[#6b4423]/5 transition-colors min-h-[44px] flex items-center"
                @click="mobileMenuOpen = false"
              >
                Sign In
              </RouterLink>
              <RouterLink 
                to="/register"
                class="bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-normal py-3 px-4 rounded-full text-center min-h-[44px] flex items-center justify-center"
                @click="mobileMenuOpen = false"
              >
                Sign Up
              </RouterLink>
            </div>
          </template>
          
          <!-- Authenticated Mobile Menu -->
          <template v-else>
            <div class="border-t border-gray-200 mt-2 pt-4 flex flex-col gap-2">
              <RouterLink 
                to="/profile"
                class="text-[#364153] hover:text-[#6b4423] hover:bg-[#6b4423]/5 transition-colors font-normal py-3 px-4 rounded-lg min-h-[44px] flex items-center gap-3"
                @click="mobileMenuOpen = false"
              >
                <div class="w-8 h-8 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-full flex items-center justify-center">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </div>
                Profile
              </RouterLink>
              <button 
                @click="handleLogout(); mobileMenuOpen = false"
                :disabled="authLoading"
                class="text-[#6b4423] font-normal py-3 px-4 rounded-lg hover:bg-[#6b4423]/5 transition-colors min-h-[44px] flex items-center justify-center disabled:opacity-50"
              >
                <svg v-if="authLoading" class="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Logout
              </button>
            </div>
          </template>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

const router = useRouter()
const authStore = useAuthStore()
const { isAuthenticated, isCreator, authLoading } = storeToRefs(authStore)

const mobileMenuOpen = ref(false)

// Navigation links based on auth state
const visibleNavLinks = computed(() => {
  const links = []
  
  // Always show Discover
  links.push({ label: 'Discover', path: '/' })
  
  if (isAuthenticated.value) {
    // Authenticated users see Library
    links.push({ label: 'Library', path: '/library' })
    
    // Creators see Dashboard, non-creators see Become Creator
    if (isCreator.value) {
      links.push({ label: 'Creator Dashboard', path: '/creator' })
    } else {
      links.push({ label: 'Become Creator', path: '/creator/become' })
    }
  }
  
  return links
})

async function handleLogout() {
  const result = await authStore.logout()
  if (result.success) {
    router.push('/')
  }
}
</script>
