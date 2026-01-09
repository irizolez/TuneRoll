/**
 * Playlist Service
 * Handles all Firestore and Storage operations for the playlists collection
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
  serverTimestamp
} from 'firebase/firestore'
import { 
  ref as storageRef, 
  uploadBytesResumable, 
  getDownloadURL,
  deleteObject 
} from 'firebase/storage'
import { db, storage } from './firebase'

const COLLECTION = 'playlists'

/**
 * Get playlist by ID
 * @param {string} playlistId - Playlist document ID
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export async function getPlaylistById(playlistId) {
  try {
    const docRef = doc(db, COLLECTION, playlistId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { 
        success: true, 
        data: { id: docSnap.id, ...docSnap.data() } 
      }
    }
    return { success: false, error: 'Playlist not found' }
  } catch (error) {
    console.error('Error fetching playlist:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get playlists by owner
 * @param {string} ownerId - User's UID
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getPlaylistsByOwner(ownerId) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('ownerId', '==', ownerId),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    const playlists = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return { success: true, data: playlists }
  } catch (error) {
    console.error('Error fetching playlists by owner:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get public playlists
 * @param {number} limitCount - Maximum number of playlists
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getPublicPlaylists(limitCount = 20) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('isPublic', '==', true),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    const snapshot = await getDocs(q)
    const playlists = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return { success: true, data: playlists }
  } catch (error) {
    console.error('Error fetching public playlists:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Upload cover image with progress callback
 * @param {File} file - Image file
 * @param {string} path - Storage path
 * @param {function} onProgress - Progress callback (0-100)
 * @returns {Promise<{success: boolean, url?: string, error?: string}>}
 */
async function uploadCover(file, path, onProgress = () => {}) {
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
    const decodedUrl = decodeURIComponent(url)
    const pathMatch = decodedUrl.match(/\/o\/(.+?)\?/)
    if (pathMatch) {
      const path = pathMatch[1]
      const fileRef = storageRef(storage, path)
      await deleteObject(fileRef)
    }
  } catch (error) {
    console.warn('Error deleting file:', error.message)
  }
}

/**
 * Create a new playlist
 * @param {string} ownerId - User's UID
 * @param {string} ownerName - User's display name (for display purposes)
 * @param {object} playlistData - Playlist metadata
 * @param {File|null} coverFile - Cover image file (optional)
 * @param {function} onCoverProgress - Cover upload progress callback
 * @returns {Promise<{success: boolean, id?: string, error?: string}>}
 */
export async function createPlaylist(
  ownerId,
  ownerName,
  playlistData,
  coverFile = null,
  onCoverProgress = () => {}
) {
  try {
    // Create document first
    const docRef = await addDoc(collection(db, COLLECTION), {
      ownerId,
      ownerName: ownerName || 'Unknown',
      title: playlistData.title || 'Untitled Playlist',
      description: playlistData.description || '',
      coverUrl: '',
      trackIds: playlistData.trackIds || [],
      isPublic: playlistData.isPublic ?? true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })

    const playlistId = docRef.id

    // Upload cover if provided
    if (coverFile) {
      const coverExt = coverFile.name.split('.').pop()
      const coverPath = `playlistCovers/${ownerId}/${playlistId}.${coverExt}`
      const coverResult = await uploadCover(coverFile, coverPath, onCoverProgress)
      
      if (coverResult.success) {
        await updateDoc(docRef, { coverUrl: coverResult.url })
      }
    }

    return { success: true, id: playlistId }
  } catch (error) {
    console.error('Error creating playlist:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Update playlist metadata
 * @param {string} playlistId - Playlist document ID
 * @param {string} ownerId - User's UID (for storage path)
 * @param {object} playlistData - Updated playlist data
 * @param {File|null} coverFile - New cover file (optional)
 * @param {function} onCoverProgress - Cover upload progress callback
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function updatePlaylist(
  playlistId,
  ownerId,
  playlistData,
  coverFile = null,
  onCoverProgress = () => {}
) {
  try {
    const docRef = doc(db, COLLECTION, playlistId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Playlist not found' }
    }

    const existingData = docSnap.data()
    const updates = {
      updatedAt: serverTimestamp()
    }

    // Only update provided fields
    if (playlistData.title !== undefined) updates.title = playlistData.title
    if (playlistData.description !== undefined) updates.description = playlistData.description
    if (playlistData.trackIds !== undefined) updates.trackIds = playlistData.trackIds
    if (playlistData.isPublic !== undefined) updates.isPublic = playlistData.isPublic

    // Upload new cover if provided
    if (coverFile) {
      // Delete old cover
      await deleteFile(existingData.coverUrl)
      
      const coverExt = coverFile.name.split('.').pop()
      const coverPath = `playlistCovers/${ownerId}/${playlistId}.${coverExt}`
      const coverResult = await uploadCover(coverFile, coverPath, onCoverProgress)
      
      if (coverResult.success) {
        updates.coverUrl = coverResult.url
      }
    }

    await updateDoc(docRef, updates)
    return { success: true }
  } catch (error) {
    console.error('Error updating playlist:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Add a track to playlist
 * @param {string} playlistId - Playlist document ID
 * @param {string} trackId - Track ID to add
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function addTrackToPlaylist(playlistId, trackId) {
  try {
    const docRef = doc(db, COLLECTION, playlistId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Playlist not found' }
    }

    const trackIds = docSnap.data().trackIds || []
    if (!trackIds.includes(trackId)) {
      trackIds.push(trackId)
      await updateDoc(docRef, {
        trackIds,
        updatedAt: serverTimestamp()
      })
    }
    
    return { success: true }
  } catch (error) {
    console.error('Error adding track to playlist:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Remove a track from playlist
 * @param {string} playlistId - Playlist document ID
 * @param {string} trackId - Track ID to remove
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function removeTrackFromPlaylist(playlistId, trackId) {
  try {
    const docRef = doc(db, COLLECTION, playlistId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Playlist not found' }
    }

    const trackIds = (docSnap.data().trackIds || []).filter(id => id !== trackId)
    await updateDoc(docRef, {
      trackIds,
      updatedAt: serverTimestamp()
    })
    
    return { success: true }
  } catch (error) {
    console.error('Error removing track from playlist:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Delete a playlist and its cover
 * @param {string} playlistId - Playlist document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function deletePlaylist(playlistId) {
  try {
    const docRef = doc(db, COLLECTION, playlistId)
    const docSnap = await getDoc(docRef)
    
    if (!docSnap.exists()) {
      return { success: false, error: 'Playlist not found' }
    }

    const data = docSnap.data()

    // Delete cover file
    await deleteFile(data.coverUrl)

    // Delete document
    await deleteDoc(docRef)

    return { success: true }
  } catch (error) {
    console.error('Error deleting playlist:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get playlist count for a user
 * @param {string} ownerId - User's UID
 * @returns {Promise<{success: boolean, count?: number, error?: string}>}
 */
export async function getPlaylistCount(ownerId) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('ownerId', '==', ownerId)
    )
    const snapshot = await getDocs(q)
    return { success: true, count: snapshot.docs.length }
  } catch (error) {
    console.error('Error getting playlist count:', error)
    return { success: false, error: error.message }
  }
}
