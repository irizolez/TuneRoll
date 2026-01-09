<template>
  <div class="min-h-screen bg-gradient-to-br from-[#f5e6d3] via-[#ede0ce] to-[#e8d4be] overflow-hidden">
    <!-- Header -->
    <header class="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between">
      <button
        @click="goBack"
        class="w-11 h-11 rounded-full bg-white/60 backdrop-blur-sm border border-white/30 flex items-center justify-center text-[#6b4423] hover:bg-white/80 transition-all duration-200 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        @click="toggleFavorite"
        :disabled="isLikeLoading || !currentUser"
        class="w-11 h-11 rounded-full bg-white/60 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-all duration-200 shadow-[0_4px_12px_rgba(0,0,0,0.08)] disabled:opacity-50"
        :class="isFavorite ? 'text-red-500' : 'text-[#6b4423] hover:bg-white/80'"
      >
        <svg
          class="w-5 h-5 transition-transform duration-200"
          :class="{ 'scale-110': isFavorite }"
          :fill="isFavorite ? 'currentColor' : 'none'"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </header>

    <!-- Main Two-Column Layout -->
    <main class="min-h-screen flex items-center px-6 lg:px-12 xl:px-20 pt-20 pb-10">
      <div class="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        <!-- LEFT COLUMN: Info & Controls -->
        <div class="flex flex-col items-center order-2 lg:order-1 space-y-6">

          <!-- Now Playing Label -->
          <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#8b5a3c]">Now Playing</span>

          <!-- Track Title -->
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a2e] leading-tight text-center">
            {{ track.title }}
          </h1>

          <!-- Artist Name -->
          <p class="text-lg sm:text-xl text-[#6b7280] font-medium text-center">
            {{ track.artist }}
          </p>

          <!-- Genre & Mood Chips -->
          <div class="flex flex-wrap items-center justify-center gap-2">
            <span class="px-4 py-1.5 bg-white/70 text-[#6b4423] text-sm font-medium rounded-full border border-[#d4b5a0]/50">
              {{ track.genre }}
            </span>
            <span v-if="track.mood" class="px-4 py-1.5 bg-[#d4b5a0]/50 text-[#4a2f1a] text-sm font-medium rounded-full">
              {{ track.mood }}
            </span>
          </div>

          <!-- Seek Bar -->
          <div class="w-full max-w-md lg:max-w-full space-y-2">
            <div
              ref="seekBarRef"
              class="group relative h-6 flex items-center cursor-pointer select-none"
              :class="{ 'seeking': isSeeking }"
              @mousedown="onSeekStart"
              @touchstart.prevent="onSeekTouchStart"
            >
              <!-- Gray background track (unfilled) -->
              <div class="absolute inset-x-0 h-1.5 bg-[#c4c4c4] rounded-full top-1/2 -translate-y-1/2 shadow-inner"></div>
              <!-- Progress fill (brown) -->
              <div
                class="absolute h-1.5 rounded-full top-1/2 -translate-y-1/2 left-0 transition-colors"
                :class="isSeeking ? 'bg-gradient-to-r from-[#a06b4a] to-[#8b5a3c]' : 'bg-gradient-to-r from-[#8b5a3c] to-[#6b4423]'"
                :style="{ width: displayProgress + '%' }"
              ></div>
              <!-- Thumb handle -->
              <div
                class="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-md border-2 transition-all duration-100"
                :class="[
                  isSeeking ? 'scale-125 border-[#a06b4a] shadow-lg opacity-100' : 'border-[#8b5a3c] opacity-0 group-hover:opacity-100',
                ]"
                :style="{ left: 'calc(' + displayProgress + '% - 8px)' }"
              ></div>
            </div>
            <div class="flex justify-between text-sm font-medium text-[#6b7280]">
              <span>{{ formatTime(isSeeking ? seekTime : currentTime) }}</span>
              <span>{{ formatTime(duration) }}</span>
            </div>
          </div>

          <!-- Playback Controls -->
          <div class="flex items-center justify-center gap-4 w-full">
            <!-- Shuffle -->
            <button
              @click="isShuffle = !isShuffle"
              class="w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-110 active:scale-95"
              :class="isShuffle ? 'text-[#8b5a3c]' : 'text-[#9ca3af] hover:text-[#6b7280]'"
              title="Shuffle"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
              </svg>
            </button>

            <!-- Previous -->
            <button
              @click="skipPrevious"
              class="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 border border-white/50 text-[#6b4423] hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-sm"
              title="Previous"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>

            <!-- Play / Pause -->
            <button
              @click="togglePlay"
              class="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-b from-[#8b5a3c] to-[#6b4423] text-white shadow-[0_8px_24px_rgba(107,68,35,0.4)] hover:shadow-[0_12px_32px_rgba(107,68,35,0.5)] hover:scale-105 active:scale-95 transition-all"
              title="Play/Pause"
            >
              <svg v-if="!isPlaying" class="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              <svg v-else class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
              </svg>
            </button>

            <!-- Next -->
            <button
              @click="skipNext"
              class="w-12 h-12 flex items-center justify-center rounded-full bg-white/80 border border-white/50 text-[#6b4423] hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-sm"
              title="Next"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 18l8.5-6L6 6v12zm10-12v12h2V6h-2z" />
              </svg>
            </button>

            <!-- Repeat -->
            <button
              @click="cycleRepeat"
              class="w-10 h-10 flex items-center justify-center rounded-full transition-all hover:scale-110 active:scale-95 relative"
              :class="repeatMode !== 'off' ? 'text-[#8b5a3c]' : 'text-[#9ca3af] hover:text-[#6b7280]'"
              title="Repeat"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
              </svg>
              <span
                v-if="repeatMode === 'one'"
                class="absolute -top-1 -right-1 w-4 h-4 bg-[#8b5a3c] text-white text-[9px] font-bold rounded-full flex items-center justify-center"
              >1</span>
            </button>
          </div>

          <!-- Volume Slider -->
          <div class="flex items-center gap-3 w-full max-w-sm group/volume">
            <button 
              @click="toggleMute" 
              class="text-[#9ca3af] hover:text-[#6b7280] transition-colors flex-shrink-0 hover:scale-110 active:scale-95"
              title="Mute"
            >
              <svg v-if="isMuted || volume === 0" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
              </svg>
              <svg v-else-if="volume < 50" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
              </svg>
              <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            </button>
            <div
              ref="volumeBarRef"
              class="flex-1 h-5 flex items-center cursor-pointer relative"
              @mousedown="onVolumeStart"
              @touchstart.prevent="onVolumeTouchStart"
            >
              <!-- Gray background track (unfilled) -->
              <div class="absolute inset-x-0 h-1 bg-[#c4c4c4] rounded-full shadow-inner"></div>
              <!-- Volume fill (brown) -->
              <div
                class="absolute h-1 bg-[#6b4423] rounded-full left-0"
                :style="{ width: (isMuted ? 0 : volume) + '%' }"
              ></div>
              <!-- Thumb handle -->
              <div
                class="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border-2 border-[#6b4423] opacity-0 group-hover/volume:opacity-100 transition-opacity"
                :style="{ left: 'calc(' + (isMuted ? 0 : volume) + '% - 6px)' }"
              ></div>
            </div>
            <span class="text-sm text-[#6b7280] w-8 text-right font-medium">{{ isMuted ? 0 : Math.round(volume) }}</span>
          </div>
        </div>

        <!-- RIGHT COLUMN: Vinyl & Needle -->
        <div class="flex items-center justify-center order-1 lg:order-2">
          <div class="relative mt-8 lg:mt-0">

            <!-- Vinyl Record (z-index: 5) -->
            <div
              ref="vinylRef"
              class="vinyl-container relative w-72 h-72 sm:w-80 sm:h-80 md:w-[360px] md:h-[360px] lg:w-[400px] lg:h-[400px] rounded-full select-none"
              style="z-index: 5;"
              :class="[
                isPlaying ? 'vinyl--spinning' : '',
                vinylStarting ? 'vinyl--starting' : ''
              ]"
            >
              <!-- Asymmetric drop shadow that rotates with vinyl -->
              <div class="absolute -inset-2 rounded-full vinyl-rotating-shadow"></div>
              
              <!-- Outer rim / edge -->
              <div class="absolute inset-0 rounded-full bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),inset_0_-2px_4px_rgba(0,0,0,0.3),0_20px_40px_-10px_rgba(0,0,0,0.4)]"></div>
              
              <!-- Main vinyl disc (black) -->
              <div class="absolute inset-[3px] rounded-full bg-[#0a0a0a]"></div>
              
              <!-- Groove area with radial lines -->
              <div class="absolute inset-[8px] rounded-full vinyl-grooves"></div>
              
              <!-- Outer groove highlight -->
              <div class="absolute inset-[8px] rounded-full" style="background: radial-gradient(circle, transparent 0%, transparent 60%, rgba(40,40,40,0.3) 85%, rgba(20,20,20,0.5) 100%);"></div>
              
              <!-- ROTATING WHITE HIGHLIGHT RING (rotates with vinyl) -->
              <div class="absolute inset-[4px] rounded-full pointer-events-none vinyl-highlight"></div>
              
              <!-- Sweeping light arc reflection -->
              <div class="absolute inset-[6px] rounded-full pointer-events-none vinyl-light-sweep"></div>
              
              <!-- Secondary rim highlight -->
              <div class="absolute inset-[2px] rounded-full pointer-events-none vinyl-rim-glow"></div>
              
              <!-- Dead wax / run-out groove area -->
              <div class="absolute inset-[28%] rounded-full bg-gradient-to-br from-[#131313] via-[#0c0c0c] to-[#080808]"></div>
              
              <!-- Label -->
              <div class="absolute inset-0 m-auto w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#222] shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]">
                <img
                  v-if="track.coverUrl"
                  :src="track.coverUrl"
                  :alt="track.title"
                  class="w-full h-full object-cover"
                />
                <div v-else class="w-full h-full bg-gradient-to-br from-[#8b5a3c] to-[#5a3a1f] flex items-center justify-center">
                  <svg class="w-10 h-10 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                </div>
              </div>
              
              <!-- Center spindle -->
              <div class="absolute inset-0 m-auto w-3 h-3 rounded-full bg-gradient-to-b from-[#666] to-[#222] border border-[#444] shadow-[0_1px_3px_rgba(0,0,0,0.5)]"></div>
            </div>

            <!-- Tonearm Assembly - Pivot at upper-right outside vinyl -->
            <div 
              ref="tonearmPivotRef"
              class="absolute pointer-events-none"
              :style="tonearmPivotStyle"
              style="z-index: 10;"
            >
              <!-- Tonearm Pivot Base - dark grey mount -->
              <div 
                class="absolute w-10 h-10 rounded-full bg-gradient-to-br from-[#4a4a4a] to-[#1a1a1a] border border-[#333] transition-shadow duration-200 pointer-events-auto"
                style="top: -20px; left: -20px; z-index: 12;"
                :class="isDraggingNeedle ? 'shadow-[0_8px_20px_rgba(0,0,0,0.6)]' : 'shadow-[0_4px_12px_rgba(0,0,0,0.5)]'"
              >
                <div class="absolute inset-1.5 rounded-full bg-gradient-to-br from-[#555] to-[#222]"></div>
                <!-- Center screw -->
                <div class="absolute inset-0 m-auto w-3 h-3 rounded-full bg-gradient-to-b from-[#666] to-[#222] border border-[#444]"></div>
              </div>
              
              <!-- Tonearm - dark grey arm -->
              <div
                ref="tonearmRef"
                class="tonearm absolute select-none pointer-events-auto transition-[filter] duration-200"
                :class="[
                  isDraggingNeedle ? 'cursor-grabbing tonearm--dragging' : 'cursor-grab',
                  isHoveringTonearm && !isDraggingNeedle ? 'tonearm--hover' : ''
                ]"
                :style="{ transform: 'rotate(' + currentNeedleAngle + 'deg)' }"
                style="top: -4px; left: -4px; z-index: 11;"
                @mousedown="onNeedleMouseDown"
                @touchstart.prevent="onNeedleTouchStart"
                @mouseenter="isHoveringTonearm = true"
                @mouseleave="isHoveringTonearm = false"
              >
                <!-- Main arm tube - dark grey -->
                <div class="relative h-2 bg-gradient-to-b from-[#5a5a5a] to-[#2a2a2a] rounded-full shadow-[0_3px_8px_rgba(0,0,0,0.5)]" :style="{ width: tonearmLength + 'px' }">
                  <!-- Arm highlight -->
                  <div class="absolute top-0 left-2 right-6 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent rounded-full"></div>
                </div>
                
                <!-- Headshell (at end of arm) - dark grey -->
                <div class="absolute top-1/2 -translate-y-1/2 w-8 h-5 bg-gradient-to-b from-[#4a4a4a] to-[#1a1a1a] rounded-sm shadow-[0_3px_8px_rgba(0,0,0,0.5)]" :style="{ left: (tonearmLength - 2) + 'px' }">
                  <!-- Stylus / Needle tip -->
                  <div class="absolute left-1/2 -translate-x-1/2 -bottom-2 w-px h-3 bg-gradient-to-b from-[#444] to-[#111] rounded-b-full"></div>
                  <div class="absolute left-1/2 -translate-x-1/2 -bottom-3 w-1 h-1 bg-[#333] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import * as likesService from '@/services/likes'

const router = useRouter()
const route = useRoute()
const playerStore = usePlayerStore()
const authStore = useAuthStore()
const { currentUser } = storeToRefs(authStore)

// Get reactive state from player store
const { 
  currentTrack: storeTrack, 
  isPlaying, 
  currentTime, 
  duration, 
  volume, 
  isMuted,
  isShuffle,
  repeatMode,
  isAudioReady
} = storeToRefs(playerStore)

// Refs for UI elements
const seekBarRef = ref(null)
const volumeBarRef = ref(null)
const tonearmRef = ref(null)
const vinylRef = ref(null)
const tonearmPivotRef = ref(null)

// Needle angle constants (angular range for tonearm)
// Pivot is at upper-right (1-2 o'clock) outside vinyl
// REST = arm pointing down/right (off record)
// PLAY_START = arm swung to outer groove on vinyl
// PLAY_END = arm at inner groove near label
// From upper-right pivot, arm swings clockwise (increasing angle) to reach vinyl
const NEEDLE_REST = 45        // Rest position (pointing down-right, off record)
const NEEDLE_PLAY_START = 85  // Outer edge of record (time = 0) - closer to vinyl rim
const NEEDLE_PLAY_END = 125   // Inner label area (time = duration)

// Animation constants for drop/lift
const NEEDLE_HOVER_OFFSET = -3 // Degrees for hover phase
const DROP_PHASE_A_DURATION = 200 // ms for hover approach
const DROP_PHASE_B_DURATION = 180 // ms for drop & settle
const LIFT_PHASE_DURATION = 150 // ms for lift before return

// Local UI state (not playback state - that's in store)
const isFavorite = ref(false)
const isLikeLoading = ref(false)

// Seek state
const isSeeking = ref(false)
const seekTime = ref(0)

// Volume drag state
const isVolumeDragging = ref(false)

// Needle interaction state
const isDraggingNeedle = ref(false)
const currentNeedleAngle = ref(NEEDLE_REST)
const needleDragStartAngle = ref(0)
const needleDragStartY = ref(0)

// Vinyl state
const vinylStarting = ref(false)

// Tonearm state machine: 'rest' | 'dropping' | 'playing' | 'lifting'
const tonearmState = ref('rest')
const isHoveringTonearm = ref(false)
const wasPlayingBeforeDrag = ref(false)
const vinylSizeValue = ref(400) // Default lg size

// Track data from global player store
const track = computed(() => {
  return storeTrack.value || {
    id: '',
    title: 'Unknown Track',
    artist: 'Unknown Artist',
    genre: 'Music',
    mood: '',
    coverUrl: '',
    audioUrl: ''
  }
})

// Computed
const progressPercent = computed(() => {
  return duration.value > 0 ? (currentTime.value / duration.value) * 100 : 0
})

const displayProgress = computed(() => {
  if (isSeeking.value && duration.value > 0) {
    return (seekTime.value / duration.value) * 100
  }
  return progressPercent.value
})

// Compute vinyl size based on screen (approximation for responsive)
const vinylSize = computed(() => {
  return vinylSizeValue.value
})

// Pivot angle from horizontal (degrees) - positions pivot at upper-right (1-2 o'clock)
const PIVOT_ANGLE_DEG = -45

// Tonearm pivot positioned OUTSIDE vinyl rim at upper-right
// Computed relative to vinyl center with offset beyond the rim
const tonearmPivotStyle = computed(() => {
  const diameter = vinylSize.value
  const radius = diameter / 2
  const pivotOffset = 45 // Pixels outside the vinyl edge
  
  // Convert pivot angle to radians
  const angleRad = (PIVOT_ANGLE_DEG * Math.PI) / 180
  
  // Compute pivot position from vinyl center
  // Center of vinyl in its container is at (radius, radius)
  // Pivot sits OUTSIDE the rim at PIVOT_ANGLE_DEG from horizontal
  const pivotX = radius + (radius + pivotOffset) * Math.cos(angleRad)
  const pivotY = radius + (radius + pivotOffset) * Math.sin(angleRad)
  
  return {
    left: pivotX + 'px',
    top: pivotY + 'px'
  }
})

// Tonearm length - slim arm to reach vinyl surface
const tonearmLength = computed(() => {
  return Math.round(vinylSize.value * 0.58)
})

// Lifecycle
onMounted(() => {
  // Initialize needle position based on current playback state
  if (isPlaying.value && duration.value > 0) {
    // If already playing, position needle on the record
    currentNeedleAngle.value = timeToAngle(currentTime.value)
    tonearmState.value = 'playing'
  }
  
  // Measure vinyl size
  updateVinylSize()
  window.addEventListener('resize', updateVinylSize)
  
  // Mouse events
  window.addEventListener('mousemove', onGlobalMouseMove)
  window.addEventListener('mouseup', onGlobalMouseUp)
  // Touch events
  window.addEventListener('touchmove', onGlobalTouchMove, { passive: false })
  window.addEventListener('touchend', onGlobalTouchEnd)
  window.addEventListener('touchcancel', onGlobalTouchEnd)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateVinylSize)
  window.removeEventListener('mousemove', onGlobalMouseMove)
  window.removeEventListener('mouseup', onGlobalMouseUp)
  window.removeEventListener('touchmove', onGlobalTouchMove)
  window.removeEventListener('touchend', onGlobalTouchEnd)
  window.removeEventListener('touchcancel', onGlobalTouchEnd)
})

function updateVinylSize() {
  if (vinylRef.value) {
    vinylSizeValue.value = vinylRef.value.offsetWidth
  }
}

// Watch playing state to update needle (with state machine)
watch(isPlaying, (playing, wasPlaying) => {
  // Don't interfere if we're already in a transition state or dragging
  if (isDraggingNeedle.value) return
  if (tonearmState.value === 'dropping' || tonearmState.value === 'lifting') return
  
  if (playing && !wasPlaying) {
    // Starting playback - initiate drop needle sequence
    if (tonearmState.value === 'rest') {
      dropNeedleTo(currentTime.value)
    } else {
      // Already on record, just update angle
      const targetAngle = timeToAngle(currentTime.value)
      currentNeedleAngle.value = targetAngle
      tonearmState.value = 'playing'
    }
  } else if (!playing && wasPlaying) {
    // Stopping playback - only move to rest if state machine allows
    // (onEnded handles the lift sequence for track end)
    if (tonearmState.value === 'playing') {
      tonearmState.value = 'rest'
      animateNeedleTo(NEEDLE_REST)
    }
  }
})

// Watch currentTime to update needle position during playback
watch(currentTime, (time) => {
  if (isPlaying.value && !isDraggingNeedle.value && duration.value > 0 && tonearmState.value === 'playing') {
    currentNeedleAngle.value = timeToAngle(time)
  }
})

// Watch current track to check like status when it changes
watch(() => track.value.id, (newId) => {
  if (newId) {
    checkLikeStatus()
  }
}, { immediate: true })

// Navigation
function goBack() {
  router.back()
}

// Playback controls - delegate to player store
function togglePlay() {
  if (!track.value.audioUrl) return
  playerStore.togglePlay()
}

function skipPrevious() {
  playerStore.previousTrack()
}

function skipNext() {
  playerStore.nextTrack()
}

function cycleRepeat() {
  playerStore.cycleRepeat()
}

async function toggleFavorite() {
  if (!currentUser.value?.uid || !track.value.id || isLikeLoading.value) return
  
  isLikeLoading.value = true
  try {
    const result = await likesService.toggleLike(currentUser.value.uid, track.value.id)
    isFavorite.value = result.liked
  } catch (error) {
    console.error('Error toggling like:', error)
  } finally {
    isLikeLoading.value = false
  }
}

async function checkLikeStatus() {
  if (!currentUser.value?.uid || !track.value.id) {
    isFavorite.value = false
    return
  }
  
  try {
    isFavorite.value = await likesService.isTrackLiked(currentUser.value.uid, track.value.id)
  } catch (error) {
    console.error('Error checking like status:', error)
    isFavorite.value = false
  }
}

function toggleMute() {
  playerStore.toggleMute()
}

// ===== SEEK BAR FUNCTIONALITY =====
function getSeekPercent(clientX) {
  if (!seekBarRef.value) return 0
  const rect = seekBarRef.value.getBoundingClientRect()
  return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
}

function onSeekStart(e) {
  if (!duration.value) return
  isSeeking.value = true
  const percent = getSeekPercent(e.clientX)
  seekTime.value = percent * duration.value
}

function onSeekTouchStart(e) {
  if (!duration.value) return
  if (e.touches.length === 0) return
  isSeeking.value = true
  const percent = getSeekPercent(e.touches[0].clientX)
  seekTime.value = percent * duration.value
}

function onSeekMove(clientX) {
  if (!isSeeking.value || !duration.value) return
  const percent = getSeekPercent(clientX)
  seekTime.value = percent * duration.value
}

function onSeekEnd() {
  if (!isSeeking.value) return
  if (duration.value > 0) {
    playerStore.seekTo(seekTime.value)
  }
  isSeeking.value = false
}

// ===== VOLUME FUNCTIONALITY =====
function getVolumePercent(clientX) {
  if (!volumeBarRef.value) return volume.value
  const rect = volumeBarRef.value.getBoundingClientRect()
  return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
}

function onVolumeStart(e) {
  isVolumeDragging.value = true
  updateVolume(e.clientX)
}

function onVolumeTouchStart(e) {
  if (e.touches.length === 0) return
  isVolumeDragging.value = true
  updateVolume(e.touches[0].clientX)
}

function updateVolume(clientX) {
  const percent = getVolumePercent(clientX)
  playerStore.setVolume(percent)
}

function onVolumeEnd() {
  isVolumeDragging.value = false
}

// ===== ANGLE <-> TIME MAPPING =====
// Convert audio time to tonearm angle
// Time 0 = PLAY_START (outer groove), Time duration = PLAY_END (inner groove)
// Larger angle = clockwise rotation = going inward toward label
function timeToAngle(time) {
  if (!duration.value || duration.value === 0) return NEEDLE_PLAY_START
  const progress = Math.max(0, Math.min(1, time / duration.value))
  return NEEDLE_PLAY_START + (NEEDLE_PLAY_END - NEEDLE_PLAY_START) * progress
}

// Convert tonearm angle to audio time
function angleToTime(angle) {
  if (!duration.value || duration.value === 0) return 0
  if (angle < NEEDLE_PLAY_START) return 0
  if (angle > NEEDLE_PLAY_END) return duration.value
  const progress = (angle - NEEDLE_PLAY_START) / (NEEDLE_PLAY_END - NEEDLE_PLAY_START)
  return Math.max(0, Math.min(duration.value, progress * duration.value))
}

// Check if angle is in playable zone (on the record grooves)
function isAngleInPlayableZone(angle) {
  return angle >= NEEDLE_PLAY_START && angle <= NEEDLE_PLAY_END
}

// ===== NEEDLE INTERACTION (POLAR ANGLE BASED) =====
function getPivotPosition() {
  if (!tonearmPivotRef.value) return { x: 0, y: 0 }
  const rect = tonearmPivotRef.value.getBoundingClientRect()
  // Return the CENTER of the pivot element (screw center), not top-left
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  }
}

function pointerToAngle(clientX, clientY) {
  const pivot = getPivotPosition()
  const dx = clientX - pivot.x
  const dy = clientY - pivot.y
  // Calculate angle in degrees (0 = right, negative = up)
  let angle = Math.atan2(dy, dx) * (180 / Math.PI)
  return angle
}

function onNeedleMouseDown(e) {
  e.preventDefault()
  startNeedleDrag(e.clientX, e.clientY)
}

function onNeedleTouchStart(e) {
  if (e.touches.length === 0) return
  startNeedleDrag(e.touches[0].clientX, e.touches[0].clientY)
}

function startNeedleDrag(clientX, clientY) {
  // Don't allow dragging during drop/lift animations
  if (tonearmState.value === 'dropping' || tonearmState.value === 'lifting') return
  
  isDraggingNeedle.value = true
  
  // Store initial pointer angle and needle angle for offset calculation
  const pointerAngle = pointerToAngle(clientX, clientY)
  needleDragStartAngle.value = currentNeedleAngle.value
  needleDragStartY.value = pointerAngle // Reusing this as pointer start angle
  
  // Remember if we were playing before drag
  wasPlayingBeforeDrag.value = isPlaying.value
  
  // Pause audio during scrub
  if (isPlaying.value) {
    playerStore.pause()
  }
}

function onNeedleMove(clientX, clientY) {
  if (!isDraggingNeedle.value) return
  
  // Calculate current pointer angle
  const currentPointerAngle = pointerToAngle(clientX, clientY)
  const startPointerAngle = needleDragStartY.value
  
  // Calculate angle delta
  let angleDelta = currentPointerAngle - startPointerAngle
  
  // Apply delta to starting needle angle
  let newAngle = needleDragStartAngle.value + angleDelta
  
  // Clamp to valid range
  newAngle = Math.max(NEEDLE_REST - 15, Math.min(NEEDLE_PLAY_END + 10, newAngle))
  currentNeedleAngle.value = newAngle
  
  // Update seek time preview if in playable zone
  if (isAngleInPlayableZone(newAngle) && duration.value > 0) {
    seekTime.value = angleToTime(newAngle)
    isSeeking.value = true
  } else {
    isSeeking.value = false
  }
}

function onNeedleEnd() {
  if (!isDraggingNeedle.value) return
  isDraggingNeedle.value = false
  isSeeking.value = false
  
  const finalAngle = currentNeedleAngle.value
  
  // Check if needle is in playable zone (on the record)
  if (isAngleInPlayableZone(finalAngle)) {
    // User dropped needle on record - perform drop animation and start playback
    const targetTime = angleToTime(finalAngle)
    dropNeedleTo(targetTime)
  } else {
    // Needle is off the record (rest zone) - stop playback
    playerStore.pause()
    tonearmState.value = 'rest'
    // Animate smoothly to rest position
    animateNeedleTo(NEEDLE_REST)
  }
}

function animateNeedleTo(targetAngle, duration = 350) {
  return new Promise((resolve) => {
    const startAngle = currentNeedleAngle.value
    const diff = targetAngle - startAngle
    if (Math.abs(diff) < 0.5) {
      currentNeedleAngle.value = targetAngle
      resolve()
      return
    }
    
    const animDuration = duration
    const startTime = performance.now()
    
    function animate(currentTimeMs) {
      if (isDraggingNeedle.value) {
        resolve() // Stop if user starts dragging again
        return
      }
      
      const elapsed = currentTimeMs - startTime
      const progress = Math.min(1, elapsed / animDuration)
      
      // Ease-out cubic for smooth deceleration
      const easeOut = 1 - Math.pow(1 - progress, 3)
      
      currentNeedleAngle.value = startAngle + diff * easeOut
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        currentNeedleAngle.value = targetAngle
        resolve()
      }
    }
    
    requestAnimationFrame(animate)
  })
}

// Drop needle animation: hover above groove → drop → settle → play
async function dropNeedleTo(targetTime) {
  tonearmState.value = 'dropping'
  
  const finalAngle = timeToAngle(targetTime)
  const hoverAngle = finalAngle + NEEDLE_HOVER_OFFSET // Slightly above the groove
  
  // Phase A: Move to hover position above the groove
  await animateNeedleTo(hoverAngle, DROP_PHASE_A_DURATION)
  
  if (isDraggingNeedle.value) {
    tonearmState.value = 'rest'
    return
  }
  
  // Trigger wobble as needle is about to drop
  vinylStarting.value = true
  
  // Phase B: Drop onto the groove with slight overshoot & settle
  const overshootAngle = finalAngle - 1.5 // Slight overshoot past target
  await animateNeedleTo(overshootAngle, DROP_PHASE_B_DURATION * 0.6)
  
  if (isDraggingNeedle.value) {
    vinylStarting.value = false
    tonearmState.value = 'rest'
    return
  }
  
  // Settle back to final position
  await animateNeedleTo(finalAngle, DROP_PHASE_B_DURATION * 0.4)
  
  // Clear wobble after settling
  setTimeout(() => {
    vinylStarting.value = false
  }, 150)
  
  if (isDraggingNeedle.value) {
    tonearmState.value = 'rest'
    return
  }
  
  // Set audio position and start playback
  if (duration.value > 0) {
    playerStore.seekTo(targetTime)
  }
  
  tonearmState.value = 'playing'
  
  if (track.value.audioUrl) {
    playerStore.resume()
  }
}

// Lift needle animation: lift slightly → swing back to rest
async function liftNeedleToRest() {
  tonearmState.value = 'lifting'
  
  const currentAngle = currentNeedleAngle.value
  const liftAngle = currentAngle - 8 // Lift slightly (decrease angle = toward rest)
  
  // Phase 1: Lift the needle slightly off the record
  await animateNeedleTo(liftAngle, LIFT_PHASE_DURATION)
  
  if (isDraggingNeedle.value) {
    tonearmState.value = 'rest'
    return
  }
  
  // Phase 2: Swing back to rest position
  await animateNeedleTo(NEEDLE_REST, 400)
  
  tonearmState.value = 'rest'
}

// ===== GLOBAL EVENT HANDLERS =====
function onGlobalMouseMove(e) {
  if (isSeeking.value && !isDraggingNeedle.value) {
    onSeekMove(e.clientX)
  }
  if (isVolumeDragging.value) {
    updateVolume(e.clientX)
  }
  if (isDraggingNeedle.value) {
    onNeedleMove(e.clientX, e.clientY)
  }
}

function onGlobalMouseUp() {
  if (isSeeking.value && !isDraggingNeedle.value) {
    onSeekEnd()
  }
  if (isVolumeDragging.value) {
    onVolumeEnd()
  }
  if (isDraggingNeedle.value) {
    onNeedleEnd()
  }
}

function onGlobalTouchMove(e) {
  if (e.touches.length === 0) return
  const touch = e.touches[0]
  
  if (isSeeking.value && !isDraggingNeedle.value) {
    e.preventDefault()
    onSeekMove(touch.clientX)
  }
  if (isVolumeDragging.value) {
    e.preventDefault()
    updateVolume(touch.clientX)
  }
  if (isDraggingNeedle.value) {
    e.preventDefault()
    onNeedleMove(touch.clientX, touch.clientY)
  }
}

function onGlobalTouchEnd() {
  if (isSeeking.value && !isDraggingNeedle.value) {
    onSeekEnd()
  }
  if (isVolumeDragging.value) {
    onVolumeEnd()
  }
  if (isDraggingNeedle.value) {
    onNeedleEnd()
  }
}

// Time formatting
function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return mins + ':' + secs.toString().padStart(2, '0')
}
</script>

<style scoped>
/* Vinyl rotation animation */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Vinyl wobble on start */
@keyframes vinylWobble {
  0% { transform: rotate(0deg) scale(1); }
  25% { transform: rotate(2deg) scale(1.005); }
  50% { transform: rotate(0deg) scale(1); }
  75% { transform: rotate(-1deg) scale(1.002); }
  100% { transform: rotate(0deg) scale(1); }
}

/* Vinyl container receives rotation */
.vinyl-container.vinyl--spinning {
  animation: spin 2.5s linear infinite;
}

.vinyl-container.vinyl--starting {
  animation: vinylWobble 0.3s ease-out;
}

/* Asymmetric rotating shadow - creates visible rotation effect */
.vinyl-rotating-shadow {
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 180deg,
    rgba(0, 0, 0, 0.25) 220deg,
    rgba(0, 0, 0, 0.4) 270deg,
    rgba(0, 0, 0, 0.25) 320deg,
    transparent 360deg
  );
  filter: blur(12px);
  transform: translateY(8px);
}

/* Vinyl grooves - visible rings on black disc */
.vinyl-grooves {
  background: 
    repeating-radial-gradient(
      circle at center,
      transparent 0px,
      transparent 2px,
      rgba(30, 30, 30, 0.8) 2px,
      rgba(30, 30, 30, 0.8) 3px,
      transparent 3px,
      transparent 6px,
      rgba(25, 25, 25, 0.6) 6px,
      rgba(25, 25, 25, 0.6) 7px,
      transparent 7px,
      transparent 10px
    ),
    radial-gradient(
      circle at center,
      #0a0a0a 0%,
      #0d0d0d 30%,
      #0a0a0a 50%,
      #0e0e0e 70%,
      #0a0a0a 100%
    );
}

/* WHITE HIGHLIGHT RING - brighter ring that rotates with vinyl */
.vinyl-highlight {
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 40deg,
    rgba(255, 255, 255, 0.08) 60deg,
    rgba(255, 255, 255, 0.25) 80deg,
    rgba(255, 255, 255, 0.55) 100deg,
    rgba(255, 255, 255, 0.25) 120deg,
    rgba(255, 255, 255, 0.08) 140deg,
    transparent 160deg,
    transparent 200deg,
    rgba(255, 255, 255, 0.04) 220deg,
    rgba(255, 255, 255, 0.12) 240deg,
    rgba(255, 255, 255, 0.04) 260deg,
    transparent 280deg,
    transparent 360deg
  );
  mask: radial-gradient(
    circle at center,
    transparent 0%,
    transparent 30%,
    black 32%,
    black 97%,
    transparent 98%,
    transparent 100%
  );
  -webkit-mask: radial-gradient(
    circle at center,
    transparent 0%,
    transparent 30%,
    black 32%,
    black 97%,
    transparent 98%,
    transparent 100%
  );
}

/* SWEEPING LIGHT ARC - visible light reflection across disc */
.vinyl-light-sweep {
  background: conic-gradient(
    from 180deg,
    transparent 0deg,
    transparent 80deg,
    rgba(255, 255, 255, 0.06) 110deg,
    rgba(255, 255, 255, 0.14) 140deg,
    rgba(255, 255, 255, 0.06) 170deg,
    transparent 200deg,
    transparent 360deg
  );
}

/* RIM GLOW - brighter secondary edge highlight */
.vinyl-rim-glow {
  background: conic-gradient(
    from 45deg,
    transparent 0deg,
    transparent 270deg,
    rgba(255, 255, 255, 0.12) 290deg,
    rgba(255, 255, 255, 0.22) 320deg,
    rgba(255, 255, 255, 0.12) 350deg,
    transparent 360deg
  );
  mask: radial-gradient(
    circle at center,
    transparent 0%,
    transparent 94%,
    black 95%,
    black 100%
  );
  -webkit-mask: radial-gradient(
    circle at center,
    transparent 0%,
    transparent 94%,
    black 95%,
    black 100%
  );
}

/* Tonearm pivot - transform-origin at 4px,4px for smaller pivot */
.tonearm {
  transform-origin: 4px 4px;
  transition: transform 0.3s ease-out;
}

/* Disable transition during drag for immediate response */
.tonearm--dragging {
  transition: none !important;
}

/* Tonearm hover highlight */
.tonearm--hover {
  filter: brightness(1.15);
}

/* Seeking state styles */
.seeking {
  cursor: grabbing;
}

/* Ensure smooth transitions for progress */
.seeking .absolute {
  transition: none !important;
}
</style>
