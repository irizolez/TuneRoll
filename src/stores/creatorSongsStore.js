import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as trackService from '@/services/tracks'
import { useAuthStore } from './auth'

export const useCreatorSongsStore = defineStore('creatorSongs', () => {
  const authStore = useAuthStore()
  
  // State
  const songs = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  const uploadProgress = ref({
    audio: 0,
    cover: 0
  })

  // Stats computed
  const totalTracks = computed(() => songs.value.length)
  const publishedTracks = computed(() => songs.value.filter(s => s.status === 'published').length)
  const draftTracks = computed(() => songs.value.filter(s => s.status === 'draft').length)
  const totalPlays = computed(() => songs.value.reduce((sum, s) => sum + (s.plays || 0), 0))
  const totalLikes = computed(() => songs.value.reduce((sum, s) => sum + (s.likeCount || 0), 0))

  // Get song by ID
  function getSongById(id) {
    return songs.value.find(s => s.id === id || s.id === parseInt(id))
  }

  // Fetch songs from Firestore
  async function fetchSongs() {
    const user = authStore.currentUser
    if (!user) {
      songs.value = []
      return
    }

    isLoading.value = true
    error.value = null

    try {
      const result = await trackService.getTracksByOwner(user.uid)
      
      if (result.success) {
        songs.value = result.data.map(track => ({
          ...track,
          // Map Firestore fields to component expected fields
          status: track.isPublished ? 'published' : 'draft',
          plays: track.playCount || 0
        }))
      } else {
        throw new Error(result.error)
      }
    } catch (e) {
      console.error('Error fetching songs:', e)
      error.value = 'Failed to load tracks'
      songs.value = []
    } finally {
      isLoading.value = false
    }
  }

  // Add new song with file uploads
  async function addSong(songData, audioFile, coverFile) {
    const user = authStore.currentUser
    if (!user) {
      return { success: false, error: 'Not authenticated' }
    }

    isLoading.value = true
    error.value = null
    uploadProgress.value = { audio: 0, cover: 0 }

    try {
      const result = await trackService.createTrack(
        user.uid,
        {
          title: songData.title,
          artist: songData.artist || user.displayName,
          description: songData.description || '',
          genre: songData.genre,
          mood: songData.mood || '',
          duration: songData.duration || 0,
          status: songData.status
        },
        audioFile,
        coverFile,
        (progress) => { uploadProgress.value.audio = progress },
        (progress) => { uploadProgress.value.cover = progress }
      )

      if (!result.success) {
        throw new Error(result.error)
      }

      // Refresh songs list to get the new track
      await fetchSongs()

      return { success: true, id: result.id }
    } catch (e) {
      console.error('Error adding song:', e)
      error.value = 'Failed to upload track'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
      uploadProgress.value = { audio: 0, cover: 0 }
    }
  }

  // Update existing song
  async function updateSong(id, updates, newAudioFile = null, newCoverFile = null) {
    const user = authStore.currentUser
    if (!user) {
      return { success: false, error: 'Not authenticated' }
    }

    isLoading.value = true
    error.value = null
    uploadProgress.value = { audio: 0, cover: 0 }

    try {
      const result = await trackService.updateTrack(
        id,
        user.uid,
        {
          title: updates.title,
          artist: updates.artist,
          description: updates.description,
          genre: updates.genre,
          mood: updates.mood,
          duration: updates.duration,
          status: updates.status
        },
        newAudioFile,
        newCoverFile,
        (progress) => { uploadProgress.value.audio = progress },
        (progress) => { uploadProgress.value.cover = progress }
      )

      if (!result.success) {
        throw new Error(result.error)
      }

      // Update local state
      const index = songs.value.findIndex(s => s.id === id)
      if (index !== -1) {
        songs.value[index] = { 
          ...songs.value[index], 
          ...updates,
          status: updates.status
        }
      }

      return { success: true }
    } catch (e) {
      console.error('Error updating song:', e)
      error.value = 'Failed to update track'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
      uploadProgress.value = { audio: 0, cover: 0 }
    }
  }

  // Remove song
  async function removeSong(id) {
    const user = authStore.currentUser
    if (!user) {
      return { success: false, error: 'Not authenticated' }
    }

    isLoading.value = true
    error.value = null

    try {
      const result = await trackService.deleteTrack(id)

      if (!result.success) {
        throw new Error(result.error)
      }

      // Remove from local state
      const index = songs.value.findIndex(s => s.id === id)
      if (index !== -1) {
        songs.value.splice(index, 1)
      }

      return { success: true }
    } catch (e) {
      console.error('Error removing song:', e)
      error.value = 'Failed to delete track'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  // Toggle publish status
  async function toggleStatus(id) {
    const song = getSongById(id)
    if (!song) return null

    try {
      const result = await trackService.toggleTrackPublished(id)

      if (!result.success) {
        throw new Error(result.error)
      }

      // Update local state
      song.status = result.isPublished ? 'published' : 'draft'
      return song
    } catch (e) {
      console.error('Error toggling status:', e)
      // Fallback to local toggle
      const newStatus = song.status === 'published' ? 'draft' : 'published'
      song.status = newStatus
      return song
    }
  }

  // Initialize with empty array - data loads from Firestore
  // songs.value is already initialized as ref([])

  return {
    // State
    songs,
    isLoading,
    error,
    uploadProgress,
    // Getters
    totalTracks,
    publishedTracks,
    draftTracks,
    totalPlays,
    totalLikes,
    // Actions
    getSongById,
    fetchSongs,
    addSong,
    updateSong,
    removeSong,
    toggleStatus
  }
})
