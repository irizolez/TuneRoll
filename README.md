# 🎵 TuneRoll

A modern music streaming platform built with Vue 3, Firebase, and Tailwind CSS. TuneRoll allows users to discover, stream, and manage their favorite music while providing creators with tools to upload and share their tracks.

## ✨ Features

- 🎧 **Music Streaming**: Stream high-quality audio tracks with an intuitive player interface
- 📚 **Library Management**: Organize your favorite tracks and playlists
- 🎨 **Genre Discovery**: Browse music by genres and explore latest releases
- 👤 **User Profiles**: Personalized profiles with listening history
- 🎤 **Creator Dashboard**: Upload and manage tracks for content creators
- ❤️ **Likes & Favorites**: Save your favorite tracks and playlists
- 🔍 **Search**: Find tracks, artists, and playlists easily
- 📱 **Responsive Design**: Seamless experience across all devices
- 🔐 **Authentication**: Secure user authentication with Firebase Auth

## 🛠️ Tech Stack

- **Framework**: [Vue 3](https://vuejs.org/) (Composition API with `<script setup>`)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [Vue Router 4](https://router.vuejs.org/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Backend**: [Firebase](https://firebase.google.com/)
  - Authentication
  - Firestore Database
  - Cloud Storage
- **Package Manager**: npm

## 📁 Project Structure

```
TuneRoll/
├── src/
│   ├── assets/          # Static assets and global styles
│   ├── components/      # Reusable Vue components
│   │   ├── BaseButton.vue
│   │   ├── CreatorCard.vue
│   │   ├── PlayerBar.vue
│   │   ├── TrackCard.vue
│   │   └── ...
│   ├── composables/     # Vue composables (reusable composition functions)
│   ├── layouts/         # Layout components
│   │   └── MainLayout.vue
│   ├── pages/           # Page components (route views)
│   │   ├── HomePage.vue
│   │   ├── LibraryPage.vue
│   │   ├── CreatorDashboardPage.vue
│   │   └── ...
│   ├── router/          # Vue Router configuration
│   │   └── index.js
│   ├── services/        # API services and Firebase integration
│   │   ├── firebase.js
│   │   ├── tracks.js
│   │   ├── playlists.js
│   │   └── ...
│   ├── stores/          # Pinia stores (state management)
│   │   ├── auth.js
│   │   ├── playerStore.js
│   │   └── ...
│   ├── utils/           # Utility functions
│   ├── App.vue          # Root component
│   └── main.js          # Application entry point
├── public/              # Public static assets
├── .env                 # Environment variables (not in git)
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore rules
├── firebase.json        # Firebase configuration
├── firestore.rules      # Firestore security rules
├── storage.rules        # Storage security rules
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite configuration
```

## 🔑 Key Features Breakdown

### User Features
- **Authentication**: Register, login, and manage your account
- **Music Player**: Full-featured audio player with play, pause, skip, and volume controls
- **Playlists**: Create and manage custom playlists
- **Library**: Access your saved tracks and playlists
- **Search**: Find music by title, artist, or genre
- **Listening History**: Track your recently played songs

### Creator Features
- **Upload Tracks**: Upload audio files with metadata (title, artist, genre, cover art)
- **Manage Content**: Edit or delete your uploaded tracks
- **Creator Dashboard**: View your uploaded content and manage your creator profile

## 🎨 Design Features

- Clean and modern UI with Tailwind CSS
- Responsive design for mobile, tablet, and desktop
- Smooth animations and transitions
- Custom vinyl record animation in player
- Genre-based color theming
