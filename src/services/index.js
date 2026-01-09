/**
 * Services Index
 * Central export for all Firebase service modules
 */

// Re-export Firebase core
export { auth, db, storage } from './firebase'

// User service
export * as userService from './users'

// Track service  
export * as trackService from './tracks'

// Playlist service
export * as playlistService from './playlists'
