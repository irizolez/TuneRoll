/**
 * Likes Service
 * Handles all Firestore operations for the likes collection
 */

import { 
  doc, 
  getDoc, 
  getDocs,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './firebase'
import { getTracksByIds } from './tracks'

const COLLECTION = 'likes'

/**
 * Check if a track is liked by a user
 * @param {string} userId - User's UID
 * @param {string} trackId - Track document ID
 * @returns {Promise<boolean>}
 */
export async function isTrackLiked(userId, trackId) {
  try {
    const likeId = `${userId}_${trackId}`
    const docRef = doc(db, COLLECTION, likeId)
    const docSnap = await getDoc(docRef)
    return docSnap.exists()
  } catch (error) {
    console.error('Error checking like status:', error)
    return false
  }
}

/**
 * Like a track
 * @param {string} userId - User's UID
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function likeTrack(userId, trackId) {
  try {
    const likeId = `${userId}_${trackId}`
    const docRef = doc(db, COLLECTION, likeId)
    
    await setDoc(docRef, {
      userId,
      trackId,
      createdAt: serverTimestamp()
    })
    
    return { success: true }
  } catch (error) {
    console.error('Error liking track:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Unlike a track
 * @param {string} userId - User's UID
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function unlikeTrack(userId, trackId) {
  try {
    const likeId = `${userId}_${trackId}`
    const docRef = doc(db, COLLECTION, likeId)
    await deleteDoc(docRef)
    return { success: true }
  } catch (error) {
    console.error('Error unliking track:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Toggle like status for a track
 * @param {string} userId - User's UID
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, isLiked: boolean, error?: string}>}
 */
export async function toggleLike(userId, trackId) {
  try {
    const isLiked = await isTrackLiked(userId, trackId)
    
    if (isLiked) {
      await unlikeTrack(userId, trackId)
      return { success: true, isLiked: false }
    } else {
      await likeTrack(userId, trackId)
      return { success: true, isLiked: true }
    }
  } catch (error) {
    console.error('Error toggling like:', error)
    return { success: false, isLiked: false, error: error.message }
  }
}

/**
 * Get all liked tracks for a user
 * @param {string} userId - User's UID
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getLikedTracks(userId) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    )
    const snapshot = await getDocs(q)
    
    // Get track IDs
    const trackIds = snapshot.docs.map(doc => doc.data().trackId)
    
    if (trackIds.length === 0) {
      return { success: true, data: [] }
    }
    
    // Fetch full track details
    const tracksResult = await getTracksByIds(trackIds)
    
    if (tracksResult.success) {
      return { success: true, data: tracksResult.data }
    }
    
    return { success: false, error: 'Failed to fetch track details' }
  } catch (error) {
    console.error('Error fetching liked tracks:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get liked track IDs for a user (for quick lookup)
 * @param {string} userId - User's UID
 * @returns {Promise<{success: boolean, data?: string[], error?: string}>}
 */
export async function getLikedTrackIds(userId) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('userId', '==', userId)
    )
    const snapshot = await getDocs(q)
    const trackIds = snapshot.docs.map(doc => doc.data().trackId)
    return { success: true, data: trackIds }
  } catch (error) {
    console.error('Error fetching liked track IDs:', error)
    return { success: false, error: error.message }
  }
}
