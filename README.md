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

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A Firebase account and project

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/irizolez/TuneRoll.git
cd TuneRoll
```

### 2. Install dependencies

```bash
npm install
```

### 3. Firebase Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create a Firestore Database
4. Set up Firebase Storage
5. Copy your Firebase configuration

### 4. Environment Variables

Create a `.env` file in the root directory and add your Firebase credentials:

```bash
cp .env.example .env
```

Then edit `.env` with your Firebase project credentials:

```env
VITE_FIREBASE_API_KEY=your-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
```

### 5. Firestore Security Rules

Deploy the Firestore rules from `firestore.rules`:

```bash
firebase deploy --only firestore:rules
```

### 6. Storage Security Rules

Deploy the Storage rules from `storage.rules`:

```bash
firebase deploy --only storage
```

### 7. Run the development server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 👀 Preview Production Build

```bash
npm run preview
```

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

## 🔒 Security

- Firebase Authentication for secure user management
- Firestore security rules to protect user data
- Storage rules to control file access
- Environment variables for sensitive credentials
- `.env` file excluded from version control

## 📚 Additional Documentation

- [Firebase Setup Guide](FIREBASE_SETUP.md)
- [Firebase Data Models](FIREBASE_DATA_MODELS.md)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is for educational purposes.

## 🐛 Known Issues & Troubleshooting

### Firebase Configuration
- Make sure your `.env` file has all required Firebase credentials
- Ensure Firebase project has Authentication, Firestore, and Storage enabled

### Build Issues
- Clear `node_modules` and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check Node.js version: `node --version` (should be v16+)

## 📞 Support

For issues and questions, please open an issue on GitHub.

## 🙏 Acknowledgments

- Vue.js team for the amazing framework
- Firebase team for the backend infrastructure
- Tailwind CSS for the styling system

---

Made with ❤️ by the TuneRoll team
