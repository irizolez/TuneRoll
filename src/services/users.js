/**
 * User Service
 * Handles all Firestore operations for the users collection
 */

import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  serverTimestamp,
  collection,
  query,
  where,
  getDocs,
  limit,
  orderBy
} from 'firebase/firestore'
import { db } from './firebase'

const COLLECTION = 'users'

/**
 * Get user profile by UID
 * @param {string} uid - User's Firebase Auth UID
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export async function getUserById(uid) {
  try {
    const docRef = doc(db, COLLECTION, uid)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { 
        success: true, 
        data: { id: docSnap.id, ...docSnap.data() } 
      }
    }
    return { success: false, error: 'User not found' }
  } catch (error) {
    console.error('Error fetching user:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Create a new user profile
 * @param {string} uid - User's Firebase Auth UID
 * @param {object} data - User profile data
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function createUser(uid, data) {
  try {
    const docRef = doc(db, COLLECTION, uid)
    await setDoc(docRef, {
      email: data.email || '',
      displayName: data.displayName || '',
      role: 'user',
      bio: '',
      genres: [],
      photoURL: data.photoURL || '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return { success: true }
  } catch (error) {
    console.error('Error creating user:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Update user profile
 * @param {string} uid - User's Firebase Auth UID
 * @param {object} data - Fields to update
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function updateUser(uid, data) {
  try {
    const docRef = doc(db, COLLECTION, uid)
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating user:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Upgrade user to creator role
 * @param {string} uid - User's Firebase Auth UID
 * @param {object} creatorData - Creator profile data (displayName, bio, genres)
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function upgradeToCreator(uid, creatorData) {
  try {
    const docRef = doc(db, COLLECTION, uid)
    await updateDoc(docRef, {
      role: 'creator',
      displayName: creatorData.displayName || '',
      bio: creatorData.bio || '',
      genres: creatorData.genres || [],
      updatedAt: serverTimestamp()
    })
    return { success: true }
  } catch (error) {
    console.error('Error upgrading to creator:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Downgrade creator to regular user
 * @param {string} uid - User's Firebase Auth UID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function downgradeFromCreator(uid) {
  try {
    const docRef = doc(db, COLLECTION, uid)
    await updateDoc(docRef, {
      role: 'user',
      updatedAt: serverTimestamp()
    })
    return { success: true }
  } catch (error) {
    console.error('Error downgrading from creator:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Get featured creators (users with role = 'creator')
 * @param {number} limitCount - Maximum number of creators to fetch
 * @returns {Promise<{success: boolean, data?: array, error?: string}>}
 */
export async function getFeaturedCreators(limitCount = 6) {
  try {
    const q = query(
      collection(db, COLLECTION),
      where('role', '==', 'creator'),
      limit(limitCount)
    )
    const snapshot = await getDocs(q)
    const creators = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    return { success: true, data: creators }
  } catch (error) {
    console.error('Error fetching featured creators:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Check if a user document exists
 * @param {string} uid - User's Firebase Auth UID
 * @returns {Promise<boolean>}
 */
export async function userExists(uid) {
  try {
    const docRef = doc(db, COLLECTION, uid)
    const docSnap = await getDoc(docRef)
    return docSnap.exists()
  } catch (error) {
    console.error('Error checking user existence:', error)
    return false
  }
}
