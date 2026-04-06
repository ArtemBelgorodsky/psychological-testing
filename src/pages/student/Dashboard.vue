<template>
  <div class="p-8">
    <!-- Заголовок -->
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-gray-800 mb-2">Мой кабинет</h1>
      <p class="text-gray-600">Добро пожаловать, {{ authStore.currentUser?.name || 'Пользователь' }}!</p>
    </div>

    <!-- Карточки статистики -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Назначено тестов</p>
            <p class="text-3xl font-bold text-gray-800">{{ assignedCount }}</p>
          </div>
          <div class="text-4xl">📋</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Завершено</p>
            <p class="text-3xl font-bold text-gray-800">{{ completedCount }}</p>
          </div>
          <div class="text-4xl">✓</div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">В ожидании</p>
            <p class="text-3xl font-bold text-gray-800">{{ pendingCount }}</p>
          </div>
          <div class="text-4xl">⏳</div>
        </div>
      </div>

    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Предстоящие тесты -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-lg shadow overflow-hidden">
          <div class="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
            <h2 class="text-xl font-bold text-white">Предстоящие тесты</h2>
          </div>
          <div class="p-6">
            <div v-if="upcomingTests.length === 0" class="text-center py-8 text-gray-500">
              <p class="text-lg">Нет назначенных тестов</p>
            </div>
            <div v-else class="space-y-4">
              <div v-for="test in upcomingTests" :key="test.id" class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h3 class="font-bold text-gray-800">{{ test.name }}</h3>
                    <p class="text-sm text-gray-600 mt-1">{{ test.description }}</p>
                    <div class="flex gap-4 mt-3 text-sm text-gray-600">
                      <span>⏱️ {{ test.duration }} мин</span>
                      <span>❓ {{ test.questionsCount }} вопросов</span>
                      <span>📅 До: {{ test.dueDate }}</span>
                    </div>
                  </div>
                  <router-link :to="`/test/${test.testId}`" class="ml-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition whitespace-nowrap">
                    Начать
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Календарь событий -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <div class="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
          <h2 class="text-xl font-bold text-white">Календарь</h2>
        </div>
        <div class="p-6">
          <div class="space-y-3">
            <div v-for="test in upcomingTests" :key="test.id" class="bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
              <p class="font-semibold text-blue-900 text-sm">{{ test.name }}</p>
              <p class="text-xs text-blue-700">{{ test.dueDate }}</p>
            </div>
            <div v-if="upcomingTests.length === 0" class="text-center text-gray-400 py-8">
              <p>Нет событий</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Недавние результаты -->
    <div class="mt-8 bg-white rounded-lg shadow overflow-hidden">
      <div class="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
        <h2 class="text-xl font-bold text-white">Недавние результаты</h2>
      </div>
      <div class="p-6">
        <div v-if="recentResults.length === 0" class="text-center py-8 text-gray-500">
          <p>Нет завершенных тестов</p>
        </div>
        <div v-else class="space-y-4">
          <div v-for="result in recentResults" :key="result.id" class="flex items-center justify-between border-b border-gray-200 pb-4">
            <div>
              <p class="font-semibold text-gray-800">{{ getTestName(result.testId) }}</p>
              <p class="text-sm text-gray-600">{{ result.completedAt }}</p>
            </div>
            <div class="text-right">
              <p class="text-2xl font-bold text-blue-600">{{ ((result.score / result.maxScore) * 100).toFixed(0) }}%</p>
              <p class="text-sm text-gray-600">{{ result.level }}</p>
            </div>
          </div>
        </div>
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

const studentAssignments = computed(() => {
  if (!authStore.currentUser) return []
  return testsStore.getAssignmentsForStudent(authStore.currentUser.id)
})

const studentResults = computed(() => {
  if (!authStore.currentUser) return []
  return testsStore.getResultsForStudent(authStore.currentUser.id)
})

const upcomingTests = computed(() => {
  const completedTestIds = studentResults.value.map(r => r.testId)
  return studentAssignments.value
    .filter(a => a.status === 'assigned' && !completedTestIds.includes(a.testId))
    .map(a => {
      const test = testsStore.getTestById(a.testId)
      return {
        testId: a.testId,
        id: a.id,
        name: test.name,
        description: test.description,
        questionsCount: test.questionsCount,
        duration: test.duration,
        dueDate: a.dueDate
      }
    })
})

const recentResults = computed(() => {
  return studentResults.value.slice().reverse().slice(0, 5)
})

const assignedCount = computed(() => {
  return studentAssignments.value.filter(a => a.status === 'assigned').length
})

const completedCount = computed(() => {
  return studentResults.value.length
})

const pendingCount = computed(() => {
  return studentAssignments.value.filter(a => a.status === 'assigned').length
})

const getTestName = (testId) => {
  const test = testsStore.getTestById(testId)
  return test ? test.name : 'Неизвестный тест'
}
</script>
