# TuneRoll Firebase Data Models

This document describes the data models inferred from the existing frontend codebase.

---

## Collection: `users`

Document ID: `{userId}` (Firebase Auth UID)

### Fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | string | ✅ | User's email address |
| `displayName` | string | ✅ | Display name / artist name |
| `role` | string | ✅ | User role: `"user"` or `"creator"` |
| `bio` | string | ❌ | Creator bio (only for creators) |
| `genres` | array[string] | ❌ | Preferred genres (only for creators) |
| `createdAt` | string (ISO) | ✅ | Account creation timestamp |
| `updatedAt` | timestamp | ❌ | Last profile update timestamp |

### Example Document:
```json
{
  "email": "artist@example.com",
  "displayName": "Jazz Collective",
  "role": "creator",
  "bio": "Making smooth jazz since 2020",
  "genres": ["Jazz", "Soul", "R&B"],
  "createdAt": "2025-12-15T10:30:00.000Z",
  "updatedAt": "<serverTimestamp>"
}
```

---

## Collection: `tracks`

Document ID: Auto-generated

### Fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `ownerId` | string | ✅ | Creator's user ID (Firebase Auth UID) |
| `title` | string | ✅ | Track title |
| `artist` | string | ✅ | Artist name (defaults to displayName) |
| `description` | string | ❌ | Track description |
| `audioUrl` | string | ✅ | Firebase Storage URL for audio file |
| `coverUrl` | string | ❌ | Firebase Storage URL for cover image |
| `genre` | string | ✅ | Music genre |
| `mood` | string | ❌ | Mood/tag (e.g., "Relaxed", "Energetic") |
| `duration` | number | ✅ | Track duration in seconds (or string "3:45") |
| `playCount` | number | ✅ | Number of plays (default: 0) |
| `likeCount` | number | ✅ | Number of likes (default: 0) |
| `isPublished` | boolean | ✅ | Publication status |
| `createdAt` | timestamp | ✅ | Track creation timestamp |
| `updatedAt` | timestamp | ✅ | Last update timestamp |

### Example Document:
```json
{
  "ownerId": "abc123userId",
  "title": "Midnight Groove",
  "artist": "Jazz Collective",
  "description": "A smooth jazz track perfect for late night vibes.",
  "audioUrl": "https://firebasestorage.googleapis.com/...",
  "coverUrl": "https://firebasestorage.googleapis.com/...",
  "genre": "Jazz",
  "mood": "Relaxed",
  "duration": 272,
  "playCount": 24500,
  "likeCount": 1200,
  "isPublished": true,
  "createdAt": "<serverTimestamp>",
  "updatedAt": "<serverTimestamp>"
}
```

---

## Collection: `playlists`

Document ID: Auto-generated

### Fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `ownerId` | string | ✅ | Owner's user ID (Firebase Auth UID) |
| `title` | string | ✅ | Playlist title |
| `description` | string | ❌ | Playlist description |
| `coverUrl` | string | ❌ | Firebase Storage URL for cover image |
| `trackIds` | array[string] | ✅ | Array of track document IDs |
| `isPublic` | boolean | ✅ | Visibility status |
| `createdAt` | timestamp | ✅ | Playlist creation timestamp |
| `updatedAt` | timestamp | ✅ | Last update timestamp |

### Example Document:
```json
{
  "ownerId": "abc123userId",
  "title": "Chill Vibes",
  "description": "Relax and unwind with these smooth tracks",
  "coverUrl": "https://firebasestorage.googleapis.com/...",
  "trackIds": ["track1Id", "track2Id", "track3Id"],
  "isPublic": true,
  "createdAt": "<serverTimestamp>",
  "updatedAt": "<serverTimestamp>"
}
```

---

## Firebase Storage Paths

### Audio Files
```
audio/{userId}/{trackId}.{extension}
```
- Extensions: `mp3`, `wav`, `flac`
- Max size: 50MB

### Track Cover Images
```
covers/{userId}/{trackId}.{extension}
```
- Extensions: `jpg`, `jpeg`, `png`, `webp`
- Max size: 5MB
- Recommended: 300x300px

### Playlist Cover Images
```
playlistCovers/{userId}/{playlistId}.{extension}
```
- Extensions: `jpg`, `jpeg`, `png`, `webp`
- Max size: 5MB
- Recommended: 300x300px

---

## Authentication

### Provider: Email/Password
- Sign up with email, password, and display name
- Sign in with email and password
- Password requirements: minimum 6 characters

### User Roles:
- `user` - Default role, can create playlists, like tracks
- `creator` - Can upload tracks, access creator dashboard, manage releases

### Role Upgrade Flow:
1. User signs up (role = "user")
2. User navigates to "Become Creator" page
3. User confirms requirements and submits creator profile
4. User document updated with role = "creator"

---

## Notes

- All timestamps use Firebase `serverTimestamp()` for consistency
- The frontend uses modular Firebase v9 SDK
- Mock data is used as fallback when Firestore operations fail
- The `likedSongs`, `recentlyPlayed`, and `following` features currently use mock data (collections not yet implemented in Firebase)
