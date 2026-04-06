import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

// Компоненты
import LoginPage from '../pages/LoginPage.vue'
import StudentDashboard from '../pages/student/Dashboard.vue'
import StudentTests from '../pages/student/Tests.vue'
import StudentHistory from '../pages/student/History.vue'
import TestPage from '../pages/TestPage.vue'
import PsychologistDashboard from '../pages/psychologist/Dashboard.vue'
import ManageTests from '../pages/psychologist/ManageTests.vue'
import StudentProfiles from '../pages/psychologist/StudentProfiles.vue'
import PsychologistReports from '../pages/psychologist/Reports.vue'
import AdminDashboard from '../pages/admin/Dashboard.vue'
import AdminUsers from '../pages/admin/Users.vue'
import AdminTests from '../pages/admin/Tests.vue'
import AdminAnalytics from '../pages/admin/Analytics.vue'

const routes = [
  {
    path: '/',
    name: 'login',
    component: LoginPage,
    meta: { requiresAuth: false }
  },
  // Student routes
  {
    path: '/dashboard',
    name: 'studentDashboard',
    component: StudentDashboard,
    meta: { requiresAuth: true, roles: ['student'] }
  },
  {
    path: '/tests',
    name: 'studentTests',
    component: StudentTests,
    meta: { requiresAuth: true, roles: ['student'] }
  },
  {
    path: '/test/:id',
    name: 'takingTest',
    component: TestPage,
    meta: { requiresAuth: true, roles: ['student'] }
  },
  {
    path: '/history',
    name: 'studentHistory',
    component: StudentHistory,
    meta: { requiresAuth: true, roles: ['student'] }
  },
  // Psychologist routes
  {
    path: '/psychologist-dashboard',
    name: 'psychologistDashboard',
    component: PsychologistDashboard,
    meta: { requiresAuth: true, roles: ['psychologist', 'admin'] }
  },
  {
    path: '/manage-tests',
    name: 'managingTests',
    component: ManageTests,
    meta: { requiresAuth: true, roles: ['psychologist', 'admin'] }
  },
  {
    path: '/student-profiles',
    name: 'studentProfiles',
    component: StudentProfiles,
    meta: { requiresAuth: true, roles: ['psychologist', 'admin'] }
  },
  {
    path: '/reports',
    name: 'psychologistReports',
    component: PsychologistReports,
    meta: { requiresAuth: true, roles: ['psychologist', 'admin'] }
  },
  // Admin routes
  {
    path: '/admin-dashboard',
    name: 'adminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, roles: ['admin'] }
  },
  {
    path: '/admin-users',
    name: 'adminUsers',
    component: AdminUsers,
    meta: { requiresAuth: true, roles: ['admin'] }
  },
  {
    path: '/admin-tests',
    name: 'adminTests',
    component: AdminTests,
    meta: { requiresAuth: true, roles: ['admin', 'psychologist'] }
  },
  {
    path: '/admin-analytics',
    name: 'adminAnalytics',
    component: AdminAnalytics,
    meta: { requiresAuth: true, roles: ['admin'] }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.meta.requiresAuth
  const requiredRoles = to.meta.roles

  if (requiresAuth && !authStore.isAuthenticated) {
    next('/')
  } else if (requiresAuth && requiredRoles && !requiredRoles.includes(authStore.currentUser.role)) {
    next('/')
  } else {
    next()
  }
})

export default router
