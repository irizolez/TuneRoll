import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth'
import { auth } from '@/services/firebase'
import * as userService from '@/services/users'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const userProfile = ref(null)
  const authLoading = ref(true)
  const authError = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!user.value)
  const currentUser = computed(() => user.value)
  const isCreator = computed(() => userProfile.value?.role === 'creator')

  // Helper to get user-friendly error messages
  function getErrorMessage(errorCode) {
    const errorMessages = {
      'auth/user-not-found': 'No account found with this email address.',
      'auth/wrong-password': 'Incorrect password. Please try again.',
      'auth/invalid-credential': 'Invalid email or password. Please try again.',
      'auth/email-already-in-use': 'An account with this email already exists.',
      'auth/weak-password': 'Password should be at least 6 characters.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
      'auth/network-request-failed': 'Network error. Please check your connection.',
      'auth/user-disabled': 'This account has been disabled.',
      'auth/operation-not-allowed': 'This sign-in method is not allowed.'
    }
    return errorMessages[errorCode] || 'An error occurred. Please try again.'
  }

  // Fetch user profile from Firestore
  async function fetchUserProfile(uid) {
    try {
      const result = await userService.getUserById(uid)
      if (result.success && result.data) {
        userProfile.value = result.data
      } else {
        // Create default profile if it doesn't exist
        userProfile.value = { role: 'user' }
      }
    } catch (error) {
      console.error('Error fetching user profile:', error)
      userProfile.value = { role: 'user' }
    }
  }

  // Create user profile in Firestore
  async function createUserProfile(uid, data) {
    try {
      const result = await userService.createUser(uid, data)
      if (result.success) {
        userProfile.value = { ...data, role: 'user' }
      } else {
        // Still set a default profile so the app works
        userProfile.value = { ...data, role: 'user' }
      }
    } catch (error) {
      console.error('Error creating user profile:', error)
      // Still set a default profile so the app works
      userProfile.value = { ...data, role: 'user' }
    }
  }

  // Initialize auth state listener
  function initAuth() {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        authLoading.value = true
        if (firebaseUser) {
          await fetchUserProfile(firebaseUser.uid)
          user.value = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || userProfile.value?.displayName || null
          }
        } else {
          user.value = null
          userProfile.value = null
        }
        authLoading.value = false
        resolve(unsubscribe)
      })
    })
  }

  // Login with email and password
  async function login(email, password) {
    authLoading.value = true
    authError.value = null
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      await fetchUserProfile(userCredential.user.uid)
      user.value = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName || userProfile.value?.displayName || null
      }
      return { success: true }
    } catch (error) {
      authError.value = getErrorMessage(error.code)
      return { success: false, error: authError.value }
    } finally {
      authLoading.value = false
    }
  }

  // Register with email and password
  async function register(email, password, displayName) {
    authLoading.value = true
    authError.value = null
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      
      // Update Firebase Auth profile with display name
      await updateProfile(userCredential.user, {
        displayName: displayName
      })
      
      user.value = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: displayName
      }
      await createUserProfile(userCredential.user.uid, { 
        email, 
        displayName 
      })
      return { success: true }
    } catch (error) {
      authError.value = getErrorMessage(error.code)
      return { success: false, error: authError.value }
    } finally {
      authLoading.value = false
    }
  }

  // Logout
  async function logout() {
    authLoading.value = true
    authError.value = null
    try {
      await signOut(auth)
      user.value = null
      userProfile.value = null
      return { success: true }
    } catch (error) {
      authError.value = getErrorMessage(error.code)
      return { success: false, error: authError.value }
    } finally {
      authLoading.value = false
    }
  }

  // Clear error
  function clearError() {
    authError.value = null
  }

  // Update user to creator role
  async function updateUserToCreator(creatorData) {
    if (!user.value) {
      return { success: false, error: 'User not authenticated' }
    }
    
    authLoading.value = true
    authError.value = null
    
    try {
      const result = await userService.upgradeToCreator(user.value.uid, {
        displayName: creatorData.displayName,
        bio: creatorData.bio || '',
        genres: creatorData.genres || []
      })
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to upgrade to creator')
      }
      
      // Update local profile
      userProfile.value = {
        ...userProfile.value,
        role: 'creator',
        displayName: creatorData.displayName,
        bio: creatorData.bio || '',
        genres: creatorData.genres || []
      }
      
      // Update user display name
      user.value = {
        ...user.value,
        displayName: creatorData.displayName
      }
      
      return { success: true }
    } catch (error) {
      console.error('Error updating user to creator:', error)
      authError.value = 'Failed to update profile. Please try again.'
      return { success: false, error: authError.value }
    } finally {
      authLoading.value = false
    }
  }

  // Update user profile
  async function updateUserProfile(profileData) {
    if (!user.value) {
      return { success: false, error: 'User not authenticated' }
    }
    
    authLoading.value = true
    authError.value = null
    
    try {
      const result = await userService.updateUser(user.value.uid, profileData)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to update profile')
      }
      
      // Update local profile
      userProfile.value = {
        ...userProfile.value,
        ...profileData
      }
      
      if (profileData.displayName) {
        user.value = {
          ...user.value,
          displayName: profileData.displayName
        }
      }
      
      return { success: true }
    } catch (error) {
      console.error('Error updating user profile:', error)
      authError.value = 'Failed to update profile. Please try again.'
      return { success: false, error: authError.value }
    } finally {
      authLoading.value = false
    }
  }

  // Downgrade from creator to regular user
  async function downgradeFromCreator() {
    if (!user.value) {
      return { success: false, error: 'User not authenticated' }
    }
    
    if (!isCreator.value) {
      return { success: false, error: 'User is not a creator' }
    }
    
    authLoading.value = true
    authError.value = null
    
    try {
      const result = await userService.downgradeFromCreator(user.value.uid)
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to downgrade from creator')
      }
      
      // Update local profile
      userProfile.value = {
        ...userProfile.value,
        role: 'user'
      }
      
      return { success: true }
    } catch (error) {
      console.error('Error downgrading from creator:', error)
      authError.value = 'Failed to update profile. Please try again.'
      return { success: false, error: authError.value }
    } finally {
      authLoading.value = false
    }
  }

  return {
    // State
    user,
    userProfile,
    authLoading,
    authError,
    // Getters
    isAuthenticated,
    currentUser,
    isCreator,
    // Actions
    initAuth,
    login,
    register,
    logout,
    clearError,
    updateUserToCreator,
    updateUserProfile,
    fetchUserProfile,
    downgradeFromCreator
  }
})
