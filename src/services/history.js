/**
 * History Service
 * Handles all Firestore operations for the play history collection
 */

import { 
  doc, 
  getDocs,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './firebase'
import { getTracksByIds } from './tracks'

const COLLECTION = 'history'

/**
 * Add a track to play history
 * Uses a composite ID to update if same track played recently
 * @param {string} userId - User's UID
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function addToHistory(userId, trackId) {
  try {
    // Use composite ID so same track updates timestamp instead of duplicating
    const historyId = `${userId}_${trackId}`
    const docRef = doc(db, COLLECTION, historyId)
    
    await setDoc(docRef, {
      userId,
      trackId,
      playedAt: serverTimestamp()
    })
    
    return { success: true }
  } catch (error) {
    console.error('Error adding to history:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get recently played tracks for a user
 * @param {string} userId - User's UID
 * @param {number} limitCount - Maximum number of tracks to return
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getRecentlyPlayed(userId, limitCount = 20) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('userId', '==', userId),
      orderBy('playedAt', 'desc'),
      limit(limitCount)
    )
    const snapshot = await getDocs(q)
    
    // Get track IDs in order
    const trackIds = snapshot.docs.map(doc => doc.data().trackId)
    
    if (trackIds.length === 0) {
      return { success: true, data: [] }
    }
    
    // Fetch full track details
    const tracksResult = await getTracksByIds(trackIds)
    
    if (tracksResult.success) {
      // Sort by original order (most recent first)
      const trackMap = new Map(tracksResult.data.map(t => [t.id, t]))
      const sortedTracks = trackIds
        .map(id => trackMap.get(id))
        .filter(Boolean)
      
      return { success: true, data: sortedTracks }
    }
    
    return { success: false, error: 'Failed to fetch track details' }
  } catch (error) {
    console.error('Error fetching recently played:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Clear all play history for a user
 * @param {string} userId - User's UID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function clearHistory(userId) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('userId', '==', userId)
    )
    const snapshot = await getDocs(q)
    
    // Delete all history entries
    const deletePromises = snapshot.docs.map(docSnap => 
      deleteDoc(doc(db, COLLECTION, docSnap.id))
    )
    
    await Promise.all(deletePromises)
    
    return { success: true }
  } catch (error) {
    console.error('Error clearing history:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Remove a single track from history
 * @param {string} userId - User's UID
 * @param {string} trackId - Track document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function removeFromHistory(userId, trackId) {
  try {
    const historyId = `${userId}_${trackId}`
    const docRef = doc(db, COLLECTION, historyId)
    await deleteDoc(docRef)
    return { success: true }
  } catch (error) {
    console.error('Error removing from history:', error)
    return { success: false, error: error.message }
  }
}
