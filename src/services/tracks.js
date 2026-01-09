/**
 * Track Service
 * Handles all Firestore and Storage operations for the tracks collection
 */

import { 
  doc, 
  getDoc, 
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  documentId
} from 'firebase/firestore'
import { 
  ref as storageRef, 
  uploadBytesResumable, 
  getDownloadURL,
  deleteObject 
} from 'firebase/storage'
import { db, storage } from './firebase'

const COLLECTION = 'tracks'

/**
 * Get track by ID
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export async function getTrackById(trackId) {
  try {
    const docRef = doc(db, COLLECTION, trackId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { 
        success: true, 
        data: { id: docSnap.id, ...docSnap.data() } 
      }
    }
    return { success: false, error: 'Track not found' }
  } catch (error) {
    console.error('Error fetching track:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get tracks by IDs (batch fetch)
 * @param {string[]} trackIds - Array of track document IDs
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getTracksByIds(trackIds) {
  if (!trackIds || trackIds.length === 0) {
    return { success: true, data: [] }
  }

  try {
    // Firestore 'in' query supports max 30 items per query
    const tracks = []
    const chunks = []
    
    for (let i = 0; i < trackIds.length; i += 30) {
      chunks.push(trackIds.slice(i, i + 30))
    }

    for (const chunk of chunks) {
      const q = query(
        collection(db, COLLECTION),
        where(documentId(), 'in', chunk)
      )
      const snapshot = await getDocs(q)
      snapshot.docs.forEach(doc => {
        tracks.push({ id: doc.id, ...doc.data() })
      })
    }

    // Sort by original order
    const trackMap = new Map(tracks.map(t => [t.id, t]))
    const sortedTracks = trackIds
      .map(id => trackMap.get(id))
      .filter(Boolean)

    return { success: true, data: sortedTracks }
  } catch (error) {
    console.error('Error fetching tracks by IDs:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get latest published tracks
 * @param {number} limitCount - Maximum number of tracks
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getLatestTracks(limitCount = 8) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    const snapshot = await getDocs(q)
    const tracks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return { success: true, data: tracks }
  } catch (error) {
    console.error('Error fetching latest tracks:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get all published tracks (for playlist track selection)
 * @param {number} limitCount - Maximum number of tracks
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getPublishedTracks(limitCount = 50) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    const snapshot = await getDocs(q)
    const tracks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return { success: true, data: tracks }
  } catch (error) {
    console.error('Error fetching published tracks:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get tracks by genre
 * @param {string} genre - Genre name
 * @param {number} limitCount - Maximum number of tracks
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getTracksByGenre(genre, limitCount = 50) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('isPublished', '==', true),
      where('genre', '==', genre),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    const snapshot = await getDocs(q)
    const tracks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return { success: true, data: tracks }
  } catch (error) {
    console.error('Error fetching tracks by genre:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get tracks by owner (creator's tracks)
 * @param {string} ownerId - Creator's UID
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getTracksByOwner(ownerId) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('ownerId', '==', ownerId),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    const tracks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return { success: true, data: tracks }
  } catch (error) {
    console.error('Error fetching tracks by owner:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Upload a file to Storage with progress callback
 * @param {File} file - File to upload
 * @param {string} path - Storage path
 * @param {function} onProgress - Progress callback (0-100)
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
async function uploadFile(file, path, onProgress = () => {}) {
  return new Promise((resolve) => {
    const fileRef = storageRef(storage, path)
    const uploadTask = uploadBytesResumable(fileRef, file)

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        )
        onProgress(progress)
      },
      (error) => {
        console.error('Upload error:', error)
        resolve({ success: false, error: error.message })
      },
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref)
          resolve({ success: true, url })
        } catch (error) {
          resolve({ success: false, error: error.message })
        }
      }
    )
  })
}

/**
 * Delete a file from Storage
 * @param {string} url - Download URL of the file
 * @returns {Promise<void>}
 */
async function deleteFile(url) {
  if (!url) return
  
  try {
    // Extract path from URL
    const decodedUrl = decodeURIComponent(url)
    const pathMatch = decodedUrl.match(/\/o\/(.+?)\?/)
    if (pathMatch) {
      const path = pathMatch[1]
      const fileRef = storageRef(storage, path)
      await deleteObject(fileRef)
    }
  } catch (error) {
    // File might not exist, log and continue
    console.warn('Error deleting file:', error.message)
  }
}

/**
 * Create a new track with file uploads
 * @param {string} ownerId - Creator's UID
 * @param {object} trackData - Track metadata
 * @param {File} audioFile - Audio file
 * @param {File|null} coverFile - Cover image file (optional)
 * @param {function} onAudioProgress - Audio upload progress callback
 * @param {function} onCoverProgress - Cover upload progress callback
 * @returns {Promise<{success: boolean, id?: string, error?: string}>}
 */
export async function createTrack(
  ownerId,
  trackData,
  audioFile,
  coverFile = null,
  onAudioProgress = () => {},
  onCoverProgress = () => {}
) {
  try {
    // Create document first to get ID
    const docRef = await addDoc(collection(db, COLLECTION), {
      ownerId,
      title: trackData.title || '',
      artist: trackData.artist || '',
      description: trackData.description || '',
      genre: trackData.genre || '',
      mood: trackData.mood || '',
      duration: trackData.duration || 0,
      audioUrl: '',
      coverUrl: '',
      isPublished: trackData.status === 'published',
      playCount: 0,
      likeCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })

    const trackId = docRef.id
    const updates = {}

    // Upload audio file
    const audioExt = audioFile.name.split('.').pop()
    const audioPath = `audio/${ownerId}/${trackId}.${audioExt}`
    const audioResult = await uploadFile(audioFile, audioPath, onAudioProgress)
    
    if (!audioResult.success) {
      // Rollback: delete the created document
      await deleteDoc(docRef)
      return { success: false, error: audioResult.error || 'Failed to upload audio' }
    }
    updates.audioUrl = audioResult.url

    // Upload cover file if provided
    if (coverFile) {
      const coverExt = coverFile.name.split('.').pop()
      const coverPath = `covers/${ownerId}/${trackId}.${coverExt}`
      const coverResult = await uploadFile(coverFile, coverPath, onCoverProgress)
      
      if (coverResult.success) {
        updates.coverUrl = coverResult.url
      }
    }

    // Update document with file URLs
    await updateDoc(docRef, updates)

    return { success: true, id: trackId }
  } catch (error) {
    console.error('Error creating track:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Update track metadata and optionally replace files
 * @param {string} trackId - Track document ID
 * @param {string} ownerId - Creator's UID (for storage path)
 * @param {object} trackData - Updated track metadata
 * @param {File|null} audioFile - New audio file (optional)
 * @param {File|null} coverFile - New cover file (optional)
 * @param {function} onAudioProgress - Audio upload progress callback
 * @param {function} onCoverProgress - Cover upload progress callback
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function updateTrack(
  trackId,
  ownerId,
  trackData,
  audioFile = null,
  coverFile = null,
  onAudioProgress = () => {},
  onCoverProgress = () => {}
) {
  try {
    const docRef = doc(db, COLLECTION, trackId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Track not found' }
    }

    const existingData = docSnap.data()
    const updates = {
      title: trackData.title ?? existingData.title,
      artist: trackData.artist ?? existingData.artist,
      description: trackData.description ?? existingData.description,
      genre: trackData.genre ?? existingData.genre,
      mood: trackData.mood ?? existingData.mood,
      duration: trackData.duration ?? existingData.duration,
      isPublished: trackData.status === 'published',
      updatedAt: serverTimestamp()
    }

    // Upload new audio if provided
    if (audioFile) {
      // Delete old audio
      await deleteFile(existingData.audioUrl)
      
      const audioExt = audioFile.name.split('.').pop()
      const audioPath = `audio/${ownerId}/${trackId}.${audioExt}`
      const audioResult = await uploadFile(audioFile, audioPath, onAudioProgress)
      
      if (!audioResult.success) {
        return { success: false, error: audioResult.error || 'Failed to upload audio' }
      }
      updates.audioUrl = audioResult.url
    }

    // Upload new cover if provided
    if (coverFile) {
      // Delete old cover
      await deleteFile(existingData.coverUrl)
      
      const coverExt = coverFile.name.split('.').pop()
      const coverPath = `covers/${ownerId}/${trackId}.${coverExt}`
      const coverResult = await uploadFile(coverFile, coverPath, onCoverProgress)
      
      if (coverResult.success) {
        updates.coverUrl = coverResult.url
      }
    }

    await updateDoc(docRef, updates)
    return { success: true }
  } catch (error) {
    console.error('Error updating track:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Toggle track published status
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, isPublished?: boolean, error?: string}>}
 */
export async function toggleTrackPublished(trackId) {
  try {
    const docRef = doc(db, COLLECTION, trackId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Track not found' }
    }

    const newStatus = !docSnap.data().isPublished
    await updateDoc(docRef, {
      isPublished: newStatus,
      updatedAt: serverTimestamp()
    })
    
    return { success: true, isPublished: newStatus }
  } catch (error) {
    console.error('Error toggling track status:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Delete a track and its associated files
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function deleteTrack(trackId) {
  try {
    const docRef = doc(db, COLLECTION, trackId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Track not found' }
    }

    const data = docSnap.data()

    // Delete audio file
    await deleteFile(data.audioUrl)
    
    // Delete cover file
    await deleteFile(data.coverUrl)

    // Delete document
    await deleteDoc(docRef)

    return { success: true }
  } catch (error) {
    console.error('Error deleting track:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Increment play count for a track
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function incrementPlayCount(trackId) {
  try {
    const docRef = doc(db, COLLECTION, trackId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Track not found' }
    }

    const currentCount = docSnap.data().playCount || 0
    await updateDoc(docRef, {
      playCount: currentCount + 1
    })
    
    return { success: true }
  } catch (error) {
    console.error('Error incrementing play count:', error)
    return { success: false, error: error.message }
  }
}
