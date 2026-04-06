<template>
  <div class="p-8">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-4xl font-bold text-gray-800">Управление пользователями</h1>
      <button
        @click="showAddUserModal = true"
        class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-indigo-700 transition"
      >
        + Добавить пользователя
      </button>
    </div>

    <!-- Фильтры -->
    <div class="bg-white rounded-lg shadow p-6 mb-8">
      <div class="flex gap-4 flex-wrap items-center">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Поиск пользователя..."
          class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          v-model="filterRole"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Все роли</option>
          <option value="student">Ученик</option>
          <option value="psychologist">Психолог</option>
          <option value="admin">Администратор</option>
        </select>
      </div>
    </div>

    <!-- Модальное окно добавления пользователя -->
    <div v-if="showAddUserModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg shadow-2xl max-w-md w-full p-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">Добавить пользователя</h2>

        <div class="space-y-4">
          <input
            v-model="newUserForm.name"
            type="text"
            placeholder="Полное имя"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            v-model="newUserForm.email"
            type="email"
            placeholder="Email"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            v-model="newUserForm.role"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Выберите роль</option>
            <option value="student">Ученик</option>
            <option value="psychologist">Психолог</option>
            <option value="admin">Администратор</option>
          </select>
          <input
            v-model="newUserForm.class"
            v-show="newUserForm.role === 'student'"
            type="text"
            placeholder="Класс (для учеников)"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div class="flex gap-4 mt-6">
            <button
              @click="closeAddUserModal"
              class="flex-1 bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition"
            >
              Отмена
            </button>
            <button
              @click="addUser"
              class="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition"
            >
              Добавить
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Таблица пользователей -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Имя</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Роль</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Класс/Отделение</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Действия</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-gray-50 transition">
              <td class="px-6 py-4 font-semibold text-gray-800">{{ user.name }}</td>
              <td class="px-6 py-4 text-gray-600">{{ user.email }}</td>
              <td class="px-6 py-4">
                <span
                  class="px-3 py-1 rounded-full text-sm font-semibold"
                  :class="user.role === 'student' 
                    ? 'bg-blue-100 text-blue-800'
                    : user.role === 'psychologist'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-purple-100 text-purple-800'"
                >
                  {{ getRoleLabel(user.role) }}
                </span>
              </td>
              <td class="px-6 py-4 text-gray-600">{{ user.class || user.department || '-' }}</td>
              <td class="px-6 py-4 flex gap-2">
                <button
                  @click="editUser(user.id)"
                  class="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                >
                  Редактировать
                </button>
                <button
                  @click="deleteUser(user.id)"
                  class="text-red-600 hover:text-red-800 font-semibold text-sm"
                >
                  Удалить
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/authStore'

const authStore = useAuthStore()

const searchQuery = ref('')
const filterRole = ref('')
const showAddUserModal = ref(false)
const newUserForm = ref({
  name: '',
  email: '',
  role: '',
  class: ''
})

const allUsers = computed(() => authStore.getAllUsers())

const filteredUsers = computed(() => {
  return allUsers.value.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesRole = !filterRole.value || user.role === filterRole.value
    return matchesSearch && matchesRole
  })
})

const getRoleLabel = (role) => {
  const labels = {
    student: 'Ученик',
    psychologist: 'Психолог',
    admin: 'Администратор'
  }
  return labels[role] || role
}

const addUser = () => {
  if (!newUserForm.value.name || !newUserForm.value.email || !newUserForm.value.role) {
    alert('Заполните все обязательные поля')
    return
  }
  alert('Функция добавления пользователя в разработке')
  closeAddUserModal()
}

const closeAddUserModal = () => {
  showAddUserModal.value = false
  newUserForm.value = { name: '', email: '', role: '', class: '' }
}

const editUser = (userId) => {
  alert('Функция редактирования пользователя в разработке')
}

const deleteUser = (userId) => {
  if (confirm('Вы уверены, что хотите удалить этого пользователя?')) {
    alert('Функция удаления пользователя в разработке')
  }
}
</script>
