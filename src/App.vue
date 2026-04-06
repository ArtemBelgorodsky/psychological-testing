<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
    <div v-if="!authStore.isAuthenticated" class="w-full">
      <RouterView />
    </div>
    <div v-else class="flex h-screen">
      <!-- Боковая панель -->
      <aside class="w-64 bg-white shadow-lg border-r border-gray-200 relative">
        <div class="p-6 border-b border-gray-200">
          <h1 class="text-2xl font-bold text-blue-600">PSY-TEST</h1>
          <p class="text-sm text-gray-600 mt-1">Система тестирования</p>
        </div>

        <!-- Профиль пользователя -->
        <div class="p-4 bg-blue-50 m-4 rounded-lg border border-blue-100">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
              {{ authStore.currentUser.name.charAt(0) }}
            </div>
            <div>
              <p class="font-semibold text-gray-800">{{ authStore.currentUser.name }}</p>
              <p class="text-xs text-gray-600">{{ getRoleLabel(authStore.currentUser.role) }}</p>
            </div>
          </div>
        </div>

        <!-- Меню навигации -->
        <nav class="space-y-2 p-4">
          <!-- Для учеников -->
          <template v-if="authStore.currentUser.role === 'student'">
            <router-link to="/dashboard" class="block px-4 py-3 rounded-lg transition" :class="isActive('/dashboard') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📊 Мой кабинет
            </router-link>
            <router-link to="/tests" class="block px-4 py-3 rounded-lg transition" :class="isActive('/tests') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📝 Доступные тесты
            </router-link>
            <router-link to="/history" class="block px-4 py-3 rounded-lg transition" :class="isActive('/history') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📚 История результатов
            </router-link>
          </template>

          <!-- Для психолога -->
          <template v-if="authStore.currentUser.role === 'psychologist'">
            <router-link to="/psychologist-dashboard" class="block px-4 py-3 rounded-lg transition" :class="isActive('/psychologist-dashboard') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📊 Панель аналитики
            </router-link>
            <router-link to="/admin-tests" class="block px-4 py-3 rounded-lg transition" :class="isActive('/admin-tests') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📋 Управление тестами
            </router-link>
            <router-link to="/manage-tests" class="block px-4 py-3 rounded-lg transition" :class="isActive('/manage-tests') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📝 Назначение тестов
            </router-link>
            <router-link to="/student-profiles" class="block px-4 py-3 rounded-lg transition" :class="isActive('/student-profiles') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              👥 Профили учеников
            </router-link>
            <router-link to="/reports" class="block px-4 py-3 rounded-lg transition" :class="isActive('/reports') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📈 Отчеты
            </router-link>
          </template>

          <!-- Для администратора -->
          <template v-if="authStore.currentUser.role === 'admin'">
            <router-link to="/admin-dashboard" class="block px-4 py-3 rounded-lg transition" :class="isActive('/admin-dashboard') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              ⚙️ Административная панель
            </router-link>
            <router-link to="/admin-users" class="block px-4 py-3 rounded-lg transition" :class="isActive('/admin-users') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              👨‍💼 Управление пользователями
            </router-link>
            <router-link to="/admin-tests" class="block px-4 py-3 rounded-lg transition" :class="isActive('/admin-tests') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📝 Управление тестами
            </router-link>
            <router-link to="/admin-analytics" class="block px-4 py-3 rounded-lg transition" :class="isActive('/admin-analytics') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📊 Аналитика системы
            </router-link>
            <router-link to="/psychologist-dashboard" class="block px-4 py-3 rounded-lg transition" :class="isActive('/psychologist-dashboard') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📊 Панель психолога
            </router-link>
            <router-link to="/student-profiles" class="block px-4 py-3 rounded-lg transition" :class="isActive('/student-profiles') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              👥 Профили учеников
            </router-link>
            <router-link to="/reports" class="block px-4 py-3 rounded-lg transition" :class="isActive('/reports') ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-100'">
              📈 Отчеты
            </router-link>
          </template>
        </nav>

        <!-- Кнопка выхода -->
        <button
          @click="handleLogout"
          class="absolute bottom-4 left-4 right-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-semibold flex items-center justify-center gap-2"
        >
          <span>🚪</span>
          <span>Выход</span>
        </button>
      </aside>

      <!-- Основной контент -->
      <main class="flex-1 overflow-auto">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from './stores/authStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const getRoleLabel = (role) => {
  const labels = {
    student: 'Ученик',
    psychologist: 'Психолог',
    admin: 'Администратор'
  }
  return labels[role] || role
}

const isActive = (path) => {
  return route.path === path || route.path.startsWith(path + '/')
}

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>
