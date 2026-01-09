import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import * as historyService from '@/services/history'
import { useAuthStore } from '@/stores/auth'

export const usePlayerStore = defineStore('player', () => {
  // Audio element - single instance for the entire app
  const audioElement = ref(null)
  
  // Current track info
  const currentTrack = ref(null)
  const queue = ref([])
  const queueIndex = ref(-1)
  
  // Playback state
  const isPlaying = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(75)
  const isMuted = ref(false)
  
  // Shuffle and repeat
  const isShuffle = ref(false)
  const repeatMode = ref('off') // 'off', 'all', 'one'
  
  // Loading state
  const isLoading = ref(false)
  const isAudioReady = ref(false)
  
  // Initialize audio element
  function initAudio() {
    if (audioElement.value) return
    
    audioElement.value = new Audio()
    audioElement.value.volume = volume.value / 100
    
    // Event listeners
    audioElement.value.addEventListener('timeupdate', () => {
      currentTime.value = audioElement.value.currentTime
    })
    
    audioElement.value.addEventListener('loadedmetadata', () => {
      duration.value = audioElement.value.duration
      isLoading.value = false
      isAudioReady.value = true
    })
    
    audioElement.value.addEventListener('canplay', () => {
      isAudioReady.value = true
    })
    
    audioElement.value.addEventListener('ended', () => {
      handleTrackEnded()
    })
    
    audioElement.value.addEventListener('play', () => {
      isPlaying.value = true
    })
    
    audioElement.value.addEventListener('pause', () => {
      isPlaying.value = false
    })
    
    audioElement.value.addEventListener('error', (e) => {
      console.error('Audio error:', e)
      isPlaying.value = false
      isLoading.value = false
    })
  }
  
  // Play a specific track
  function playTrack(track, trackList = null) {
    initAudio()
    
    if (!track || !track.audioUrl) {
      console.warn('No audio URL for track:', track?.title)
      return
    }
    
    // Update queue if provided
    if (trackList && Array.isArray(trackList)) {
      queue.value = [...trackList]
      queueIndex.value = trackList.findIndex(t => t.id === track.id)
    }
    
    // Set current track
    currentTrack.value = { ...track }
    currentTime.value = 0
    isLoading.value = true
    isAudioReady.value = false
    
    // Record to play history
    const authStore = useAuthStore()
    if (authStore.currentUser && track.id) {
      historyService.addToHistory(authStore.currentUser.uid, track.id)
        .catch(err => console.warn('Failed to record history:', err))
    }
    
    // Load and play
    audioElement.value.src = track.audioUrl
    audioElement.value.load()
    audioElement.value.play()
      .then(() => {
        isPlaying.value = true
      })
      .catch(err => {
        console.error('Play error:', err)
        isPlaying.value = false
      })
  }
  
  // Toggle play/pause
  function togglePlay() {
    if (!audioElement.value || !currentTrack.value) return
    
    if (isPlaying.value) {
      audioElement.value.pause()
    } else {
      audioElement.value.play()
        .catch(err => console.error('Play error:', err))
    }
  }
  
  // Pause playback
  function pause() {
    if (audioElement.value) {
      audioElement.value.pause()
    }
  }
  
  // Resume playback
  function resume() {
    if (audioElement.value && currentTrack.value) {
      audioElement.value.play()
        .catch(err => console.error('Play error:', err))
    }
  }
  
  // Seek to position
  function seekTo(time) {
    if (audioElement.value) {
      audioElement.value.currentTime = time
      currentTime.value = time
    }
  }
  
  // Set volume (0-100)
  function setVolume(value) {
    volume.value = parseInt(value)
    if (audioElement.value) {
      audioElement.value.volume = volume.value / 100
    }
    if (value > 0) {
      isMuted.value = false
    }
  }
  
  // Toggle mute
  function toggleMute() {
    isMuted.value = !isMuted.value
    if (audioElement.value) {
      audioElement.value.muted = isMuted.value
    }
  }
  
  // Previous track
  function previousTrack() {
    if (queue.value.length === 0) return
    
    // If more than 3 seconds played, restart current track
    if (currentTime.value > 3) {
      seekTo(0)
      return
    }
    
    let newIndex = queueIndex.value - 1
    if (newIndex < 0) {
      if (repeatMode.value === 'all') {
        newIndex = queue.value.length - 1
      } else {
        newIndex = 0
      }
    }
    
    queueIndex.value = newIndex
    playTrack(queue.value[newIndex])
  }
  
  // Next track
  function nextTrack() {
    if (queue.value.length === 0) return
    
    // If repeat one mode, replay current track
    if (repeatMode.value === 'one') {
      seekTo(0)
      audioElement.value.play()
      return
    }
    
    let newIndex
    
    if (isShuffle.value) {
      // Random index, avoid same track
      do {
        newIndex = Math.floor(Math.random() * queue.value.length)
      } while (newIndex === queueIndex.value && queue.value.length > 1)
    } else {
      newIndex = queueIndex.value + 1
    }
    
    if (newIndex >= queue.value.length) {
      if (repeatMode.value === 'all') {
        newIndex = 0
      } else {
        isPlaying.value = false
        return
      }
    }
    
    queueIndex.value = newIndex
    playTrack(queue.value[newIndex])
  }
  
  // Handle track ended
  function handleTrackEnded() {
    if (repeatMode.value === 'one') {
      seekTo(0)
      audioElement.value.play()
    } else {
      nextTrack()
    }
  }
  
  // Cycle repeat mode
  function cycleRepeat() {
    const modes = ['off', 'all', 'one']
    const currentIndex = modes.indexOf(repeatMode.value)
    repeatMode.value = modes[(currentIndex + 1) % modes.length]
  }
  
  // Toggle shuffle
  function toggleShuffle() {
    isShuffle.value = !isShuffle.value
  }
  
  // Progress percentage
  const progressPercent = computed(() => {
    return duration.value > 0 ? (currentTime.value / duration.value) * 100 : 0
  })
  
  // Cleanup
  function cleanup() {
    if (audioElement.value) {
      audioElement.value.pause()
      audioElement.value.src = ''
      audioElement.value = null
    }
  }
  
  return {
    // State
    currentTrack,
    queue,
    queueIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    isLoading,
    isAudioReady,
    progressPercent,
    
    // Audio element (for direct access if needed)
    audioElement,
    
    // Methods
    initAudio,
    playTrack,
    togglePlay,
    pause,
    resume,
    seekTo,
    setVolume,
    toggleMute,
    previousTrack,
    nextTrack,
    cycleRepeat,
    toggleShuffle,
    cleanup
  }
})
