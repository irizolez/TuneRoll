# TuneRoll Firebase Backend Configuration

This document provides complete Firebase configuration based on the existing frontend codebase analysis.

## 📋 Table of Contents

1. [Overview](#overview)
2. [Firebase Console Setup](#firebase-console-setup)
3. [Data Models](#data-models)
4. [Security Rules](#security-rules)
5. [Storage Rules](#storage-rules)
6. [Required Indexes](#required-indexes)
7. [Deployment Instructions](#deployment-instructions)

---

## Overview

TuneRoll uses Firebase for:
- **Authentication**: Email/Password sign-in
- **Firestore**: Database for users, tracks, and playlists
- **Storage**: Audio files and cover images

### Collections Summary

| Collection | Purpose | Access |
|------------|---------|--------|
| `users` | User profiles and roles | Authenticated users |
| `tracks` | Music tracks from creators | Public (published) / Owner (drafts) |
| `playlists` | User-created playlists | Public/Private based on visibility |

### Storage Paths Summary

| Path | Content | Max Size |
|------|---------|----------|
| `audio/{userId}/{trackId}.*` | Audio files (MP3, WAV, FLAC) | 50MB |
| `covers/{userId}/{trackId}.*` | Track cover images | 5MB |
| `playlistCovers/{userId}/{playlistId}.*` | Playlist cover images | 5MB |

---

## Firebase Console Setup

### Step 1: Enable Authentication

1. Go to Firebase Console → Authentication
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Save

### Step 2: Create Firestore Database

1. Go to Firebase Console → Firestore Database
2. Click "Create database"
3. Choose "Start in production mode"
4. Select your preferred region
5. Click "Create"

### Step 3: Set Up Storage

1. Go to Firebase Console → Storage
2. Click "Get started"
3. Accept the default rules (we'll update them)
4. Select your preferred region
5. Click "Done"

---

## Data Models

### Users Collection (`users/{userId}`)

```javascript
{
  email: string,           // Required - User's email
  displayName: string,     // Required - Display name / artist name
  role: string,           // Required - "user" | "creator"
  bio: string,            // Optional - Creator bio
  genres: string[],       // Optional - Preferred genres
  createdAt: string,      // Required - ISO timestamp
  updatedAt: Timestamp    // Optional - Server timestamp
}
```

### Tracks Collection (`tracks/{trackId}`)

```javascript
{
  ownerId: string,        // Required - Creator's user ID
  title: string,          // Required - Track title
  artist: string,         // Required - Artist name
  description: string,    // Optional - Track description
  audioUrl: string,       // Required - Storage URL for audio
  coverUrl: string,       // Optional - Storage URL for cover
  genre: string,          // Required - Music genre
  mood: string,           // Optional - Mood/tag
  duration: number,       // Required - Duration in seconds
  playCount: number,      // Required - Default: 0
  likeCount: number,      // Required - Default: 0
  isPublished: boolean,   // Required - Publication status
  createdAt: Timestamp,   // Required - Server timestamp
  updatedAt: Timestamp    // Required - Server timestamp
}
```

### Playlists Collection (`playlists/{playlistId}`)

```javascript
{
  ownerId: string,        // Required - Owner's user ID
  title: string,          // Required - Playlist title
  description: string,    // Optional - Description
  coverUrl: string,       // Optional - Storage URL for cover
  trackIds: string[],     // Required - Array of track IDs
  isPublic: boolean,      // Required - Visibility
  createdAt: Timestamp,   // Required - Server timestamp
  updatedAt: Timestamp    // Required - Server timestamp
}
```

---

## Security Rules

### Firestore Rules

Deploy from: `firestore.rules`

Key security features:
- ✅ Only authenticated users can access data
- ✅ Users can only modify their own documents
- ✅ Creator role required to upload tracks
- ✅ Cannot escalate role to anything other than 'user' or 'creator'
- ✅ Published tracks are publicly readable
- ✅ Draft tracks only visible to owner
- ✅ playCount and likeCount protected from client manipulation

### Storage Rules

Deploy from: `storage.rules`

Key security features:
- ✅ Only authenticated users can upload
- ✅ Users can only upload to their own paths
- ✅ Audio files: max 50MB, audio/* MIME type
- ✅ Images: max 5MB, image/* MIME type
- ✅ Public read for audio and images (for playback/display)

---

## Required Indexes

Deploy from: `firestore.indexes.json`

### Composite Indexes Needed:

| Collection | Fields | Purpose |
|------------|--------|---------|
| `tracks` | `ownerId` (ASC), `createdAt` (DESC) | Creator dashboard - list user's tracks |
| `tracks` | `isPublished` (ASC), `createdAt` (DESC) | Home page - trending tracks |
| `tracks` | `isPublished` (ASC), `playCount` (DESC) | Home page - most played |
| `playlists` | `ownerId` (ASC), `createdAt` (DESC) | Library - user's playlists |
| `playlists` | `isPublic` (ASC), `createdAt` (DESC) | Public playlists discovery |

---

## Deployment Instructions

### Option 1: Firebase CLI (Recommended)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize project (if not done)
firebase init

# Deploy rules and indexes
firebase deploy --only firestore:rules,firestore:indexes,storage
```

### Option 2: Firebase Console (Manual)

#### Deploy Firestore Rules:
1. Go to Firebase Console → Firestore Database
2. Click "Rules" tab
3. Copy contents of `firestore.rules`
4. Paste into the editor
5. Click "Publish"

#### Deploy Storage Rules:
1. Go to Firebase Console → Storage
2. Click "Rules" tab
3. Copy contents of `storage.rules`
4. Paste into the editor
5. Click "Publish"

#### Create Indexes:
1. Go to Firebase Console → Firestore Database
2. Click "Indexes" tab
3. Click "Add index" for each index in `firestore.indexes.json`
4. Or run the app and click the error links to auto-create

---

## Testing the Setup

### Test Authentication:
1. Start the app: `npm run dev`
2. Navigate to Register page
3. Create a new account
4. Verify user document created in Firestore

### Test Creator Flow:
1. Login as a user
2. Navigate to "Become Creator"
3. Complete the form
4. Verify role updated to "creator" in Firestore

### Test Track Upload:
1. Login as a creator
2. Navigate to Creator Dashboard
3. Upload a new track
4. Verify:
   - Track document created in Firestore
   - Audio file uploaded to Storage
   - Cover image uploaded to Storage (if provided)

### Test Playlist Creation:
1. Login as any user
2. Navigate to Library
3. Create a new playlist
4. Verify playlist document created in Firestore

---

## Local Development with Emulators

To use Firebase emulators for local development:

```bash
# Start emulators
firebase emulators:start

# The app will connect to:
# - Auth: localhost:9099
# - Firestore: localhost:8080
# - Storage: localhost:9199
# - Emulator UI: localhost:4000
```

To connect your app to emulators, add to `firebase.js`:

```javascript
import { connectAuthEmulator } from 'firebase/auth'
import { connectFirestoreEmulator } from 'firebase/firestore'
import { connectStorageEmulator } from 'firebase/storage'

if (import.meta.env.DEV) {
  connectAuthEmulator(auth, 'http://localhost:9099')
  connectFirestoreEmulator(db, 'localhost', 8080)
  connectStorageEmulator(storage, 'localhost', 9199)
}
```

---

## Troubleshooting

### "Missing index" error
- Click the link in the error message to auto-create the index
- Or manually create from `firestore.indexes.json`

### "Permission denied" error
- Check if user is authenticated
- Verify security rules are deployed
- Check if user has correct role for the operation

### "File type not allowed" error
- Ensure file is a supported audio/image format
- Check MIME type matches storage rules

### "File too large" error
- Audio files must be under 50MB
- Images must be under 5MB

---

## Files Reference

| File | Purpose |
|------|---------|
| `.env.example` | Environment variables template |
| `firebase.json` | Firebase CLI configuration |
| `firestore.rules` | Firestore security rules |
| `firestore.indexes.json` | Required Firestore indexes |
| `storage.rules` | Storage security rules |
| `FIREBASE_DATA_MODELS.md` | Detailed data model documentation |
| `src/services/firebase.js` | Firebase initialization (existing) |
