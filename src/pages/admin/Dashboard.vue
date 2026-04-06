<template>
  <div class="p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Административная панель</h1>

    <!-- Ключевые показатели -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Всего пользователей</p>
            <p class="text-3xl font-bold text-gray-800">{{ totalUsers }}</p>
          </div>
          <div class="text-4xl">👥</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Активных тестов</p>
            <p class="text-3xl font-bold text-gray-800">{{ activeTestsCount }}</p>
          </div>
          <div class="text-4xl">📋</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Завершено тестов</p>
            <p class="text-3xl font-bold text-gray-800">{{ completedTestsCount }}</p>
          </div>
          <div class="text-4xl">✓</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Процент завершения</p>
            <p class="text-3xl font-bold text-gray-800">{{ completionPercent }}%</p>
          </div>
          <div class="text-4xl">📊</div>
        </div>
      </div>
    </div>

    <!-- Распределение пользователей -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Распределение по ролям</h2>
        <div class="space-y-4">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Ученики</span>
              <span class="text-sm font-bold text-blue-600">{{ studentCount }}</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-blue-500 h-3 rounded-full" :style="{ width: (studentCount / totalUsers) * 100 + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Психологи</span>
              <span class="text-sm font-bold text-green-600">{{ psychologistCount }}</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-green-500 h-3 rounded-full" :style="{ width: (psychologistCount / totalUsers) * 100 + '%' }"></div>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Администраторы</span>
              <span class="text-sm font-bold text-purple-600">{{ adminCount }}</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div class="bg-purple-500 h-3 rounded-full" :style="{ width: (adminCount / totalUsers) * 100 + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Статистика по классам -->
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Классы и группы</h2>
        <div class="space-y-2">
          <div v-for="className in classNames" :key="className" class="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
            <span class="font-semibold text-gray-800">{{ className }}</span>
            <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
              {{ getStudentsInClass(className) }} учеников
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Недавняя активность -->
    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-bold text-gray-800 mb-6">Недавние результаты тестирования</h2>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Ученик</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Тест</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Результат</th>
              <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Дата</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="result in recentResults" :key="result.id" class="hover:bg-gray-50 transition">
              <td class="px-6 py-4 text-sm font-semibold text-gray-800">{{ getStudentName(result.studentId) }}</td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ getTestName(result.testId) }}</td>
              <td class="px-6 py-4 font-bold text-lg" :class="result.level === 'Высокий' ? 'text-red-600' : result.level === 'Средний' ? 'text-yellow-600' : 'text-green-600'">
                {{ (result.percentile || ((result.score / result.maxScore) * 100)).toFixed(0) }}%
              </td>
              <td class="px-6 py-4 text-sm text-gray-600">{{ result.completedAt }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import { useTestsStore } from '../../stores/testsStore'

const authStore = useAuthStore()
const testsStore = useTestsStore()

const allUsers = computed(() => authStore.getAllUsers())
const allTests = computed(() => testsStore.tests)
const allResults = computed(() => testsStore.results)
const allAssignments = computed(() => testsStore.assignments)

const totalUsers = computed(() => allUsers.value.length)
const studentCount = computed(() => allUsers.value.filter(u => u.role === 'student').length)
const psychologistCount = computed(() => allUsers.value.filter(u => u.role === 'psychologist').length)
const adminCount = computed(() => allUsers.value.filter(u => u.role === 'admin').length)

const activeTestsCount = computed(() => allTests.value.filter(t => t.status === 'active').length)
const completedTestsCount = computed(() => allResults.value.length)

const completionPercent = computed(() => {
  if (allAssignments.value.length === 0) return 0
  return Math.round((completedTestsCount.value / allAssignments.value.length) * 100)
})

const allStudents = computed(() => authStore.getStudents())

const classNames = computed(() => {
  const classes = new Set(allStudents.value.map(s => s.class))
  return Array.from(classes).sort()
})

const getStudentsInClass = (className) => {
  return allStudents.value.filter(s => s.class === className).length
}

const recentResults = computed(() => allResults.value.slice().reverse().slice(0, 10))

const getStudentName = (studentId) => {
  const student = allUsers.value.find(u => u.id === studentId)
  return student ? student.name : 'Неизвестный пользователь'
}

const getTestName = (testId) => {
  const test = testsStore.getTestById(testId)
  return test ? test.name : 'Неизвестный тест'
}
</script>
