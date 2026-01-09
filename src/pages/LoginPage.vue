<template>
  <div class="min-h-screen bg-gradient-to-b from-[#f5e6d3] via-[#e8d4be] to-[#d4b5a0] flex items-center justify-center px-6 py-12">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <RouterLink to="/" class="inline-flex items-center gap-3">
          <div class="w-12 h-12 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] rounded-xl shadow-lg flex items-center justify-center">
            <svg class="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/>
              <circle cx="12" cy="12" r="3" fill="currentColor"/>
            </svg>
          </div>
          <span class="text-3xl font-black bg-gradient-to-b from-[#8b5a3c] to-[#4a2f1a] bg-clip-text text-transparent">
            TUNE ROLL
          </span>
        </RouterLink>
      </div>

      <!-- Login Card -->
      <div class="bg-white/60 backdrop-blur-sm border border-white/20 rounded-2xl shadow-xl p-8">
        <h1 class="text-2xl font-bold text-gray-900 text-center mb-2">Welcome back</h1>
        <p class="text-gray-600 text-center mb-8">Sign in to continue your musical journey</p>

        <!-- Error Message -->
        <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
          <p class="text-red-600 text-sm flex items-center gap-2">
            <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            {{ error }}
          </p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-6">
          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              required
              placeholder="Enter your email"
              :disabled="isLoading"
              class="w-full px-4 py-3 bg-white/70 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              id="password"
              v-model="password"
              type="password"
              required
              placeholder="Enter your password"
              :disabled="isLoading"
              class="w-full px-4 py-3 bg-white/70 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8b5a3c]/50 focus:border-[#8b5a3c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          <!-- Remember Me -->
          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" v-model="rememberMe" :disabled="isLoading" class="w-4 h-4 rounded border-gray-300 text-[#8b5a3c] focus:ring-[#8b5a3c]"/>
              <span class="text-sm text-gray-600">Remember me</span>
            </label>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isLoading || !isFormValid"
            class="w-full py-4 bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <svg v-if="isLoading" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            {{ isLoading ? 'Signing In...' : 'Sign In' }}
          </button>
        </form>

        <!-- Register Link -->
        <p class="text-center text-gray-600 mt-8">
          Don't have an account? 
          <RouterLink to="/register" class="text-[#6b4423] font-medium hover:underline">Sign up</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const error = ref('')
const isLoading = ref(false)

const isFormValid = computed(() => {
  return email.value.trim() !== '' && password.value.trim() !== ''
})

onMounted(() => {
  // Clear any previous errors
  authStore.clearError()
})

async function handleLogin() {
  if (!isFormValid.value) return
  
  error.value = ''
  isLoading.value = true
  
  try {
    const result = await authStore.login(email.value, password.value)
    
    if (result.success) {
      // Redirect to intended page or discover
      const redirectPath = route.query.redirect || '/discover'
      router.push(redirectPath)
    } else {
      error.value = result.error
    }
  } catch (e) {
    error.value = 'An unexpected error occurred. Please try again.'
  } finally {
    isLoading.value = false
  }
}
</script>
