<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
    <div class="w-full max-w-md">
      <!-- Карточка входа -->
      <div class="bg-white rounded-2xl shadow-2xl p-8">
        <!-- Логотип и заголовок -->
        <div class="text-center mb-8">
          <div class="inline-block bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full p-4 mb-4">
            <span class="text-3xl">🧠</span>
          </div>
          <h1 class="text-3xl font-bold text-gray-800">PSY-TEST</h1>
          <p class="text-gray-600 mt-2">Система психологического тестирования для старшей школы</p>
        </div>

        <!-- Форма входа -->
        <form @submit.prevent="handleLogin" class="space-y-6">
          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="Enter your email"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              required
            />
          </div>

          <!-- Пароль -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Пароль</label>
            <input
              v-model="form.password"
              type="password"
              placeholder="Enter password"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              required
            />
          </div>

          <!-- Сообщение об ошибке -->
          <div v-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm">
            {{ error }}
          </div>

          <!-- Кнопка входа -->
          <button
            type="submit"
            class="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition duration-200 transform hover:scale-105"
          >
            Войти
          </button>
        </form>

        <!-- Демо учетные записи -->
        <div class="mt-8 pt-8 border-t border-gray-200">
          <p class="text-center text-sm font-semibold text-gray-700 mb-4">Демо учетные записи:</p>
          <div class="space-y-3">
            <button
              @click="quickLogin('ivan@school.ru', 'student')"
              class="w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 py-2 px-4 rounded-lg transition font-medium text-sm"
            >
              👤 Ученик: ivan@school.ru / 123
            </button>
            <button
              @click="quickLogin('psychologist@school.ru', 'psychologist')"
              class="w-full bg-green-50 hover:bg-green-100 border border-green-200 text-green-700 py-2 px-4 rounded-lg transition font-medium text-sm"
            >
              🧑‍⚕️ Психолог: psychologist@school.ru / 123
            </button>
            <button
              @click="quickLogin('admin@school.ru', 'admin')"
              class="w-full bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-700 py-2 px-4 rounded-lg transition font-medium text-sm"
            >
              ⚙️ Администратор: admin@school.ru / 123
            </button>
          </div>
        </div>
      </div>

      <!-- Подсказка внизу -->
      <div class="text-center mt-8 text-gray-600 text-sm">
        <p>Пароль для всех демо-аккаунтов: <span class="font-semibold">123</span></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  email: '',
  password: ''
})

const error = ref('')

const handleLogin = () => {
  error.value = ''
  
  if (!form.value.email || !form.value.password) {
    error.value = 'Пожалуйста, заполните все поля'
    return
  }

  if (authStore.login(form.value.email, form.value.password)) {
    const role = authStore.currentUser.role
    if (role === 'student') {
      router.push('/dashboard')
    } else if (role === 'psychologist') {
      router.push('/psychologist-dashboard')
    } else if (role === 'admin') {
      router.push('/admin-dashboard')
    }
  } else {
    error.value = 'Неверный email или пароль'
  }
}

const quickLogin = (email, role) => {
  form.value.email = email
  form.value.password = '123'
  
  if (authStore.login(email, '123')) {
    if (role === 'student') {
      router.push('/dashboard')
    } else if (role === 'psychologist') {
      router.push('/psychologist-dashboard')
    } else if (role === 'admin') {
      router.push('/admin-dashboard')
    }
  }
}
</script>
