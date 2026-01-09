import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import { useAuthStore } from '@/stores/auth'

// Route meta types
// requiresAuth: true - route requires user to be logged in
// guestOnly: true - route is only for guests (login/register)
// requiresCreator: true - route requires creator role
// requiresNonCreator: true - route is only for non-creators

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/pages/HomePage.vue')
      },
      {
        path: 'discover',
        name: 'Discover',
        component: () => import('@/pages/HomePage.vue')
      },
      {
        path: 'latest',
        name: 'LatestReleases',
        component: () => import('@/pages/LatestReleasesPage.vue')
      },
      {
        path: 'genre/:genre',
        name: 'Genre',
        component: () => import('@/pages/GenrePage.vue')
      },
      {
        path: 'library',
        name: 'Library',
        component: () => import('@/pages/LibraryPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'library/playlists/new',
        name: 'AddPlaylist',
        component: () => import('@/pages/AddPlaylistPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'playlist/:id',
        name: 'PlaylistDetails',
        component: () => import('@/pages/PlaylistDetailsPage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/pages/ProfilePage.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'creator/become',
        name: 'BecomeCreator',
        component: () => import('@/pages/BecomeCreatorPage.vue'),
        meta: { requiresAuth: true, requiresNonCreator: true }
      },
      {
        path: 'creator',
        name: 'CreatorDashboard',
        component: () => import('@/pages/CreatorDashboardPage.vue'),
        meta: { requiresAuth: true, requiresCreator: true }
      },
      {
        path: 'creator/upload',
        name: 'UploadSong',
        component: () => import('@/pages/UploadSongPage.vue'),
        meta: { requiresAuth: true, requiresCreator: true }
      },
      {
        path: 'creator/songs/:id/edit',
        name: 'EditSong',
        component: () => import('@/pages/EditSongPage.vue'),
        meta: { requiresAuth: true, requiresCreator: true }
      },
      {
        path: 'creator/tracks/:id/edit',
        name: 'EditTrack',
        component: () => import('@/pages/EditSongPage.vue'),
        meta: { requiresAuth: true, requiresCreator: true }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/LoginPage.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/pages/RegisterPage.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/player/full/:id',
    name: 'FullPlayer',
    component: () => import('@/pages/FullPlayerPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Wait for auth to initialize
  if (authStore.authLoading) {
    const unwatch = authStore.$subscribe((mutation, state) => {
      if (!state.authLoading) {
        unwatch()
        handleNavigation()
      }
    })
  } else {
    handleNavigation()
  }

  function handleNavigation() {
    const isAuthenticated = authStore.isAuthenticated
    const isCreator = authStore.isCreator
    
    // Guest only routes (login, register) - redirect to discover if logged in
    if (to.meta.guestOnly && isAuthenticated) {
      next({ name: 'Discover' })
      return
    }
    
    // Protected routes - redirect to login if not authenticated
    if (to.meta.requiresAuth && !isAuthenticated) {
      next({ name: 'Login', query: { redirect: to.fullPath } })
      return
    }
    
    // Creator routes - redirect to become creator page if not a creator
    if (to.meta.requiresCreator && !isCreator) {
      next({ name: 'BecomeCreator' })
      return
    }
    
    // Non-creator routes (become creator page) - redirect to dashboard if already a creator
    if (to.meta.requiresNonCreator && isCreator) {
      next({ name: 'CreatorDashboard' })
      return
    }
    
    next()
  }
})

export default router
