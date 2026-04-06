<template>
  <div class="p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">История результатов</h1>

    <div v-if="studentResults.length === 0" class="text-center py-12 bg-white rounded-lg shadow">
      <p class="text-3xl mb-2">📚</p>
      <p class="text-gray-600 text-lg">У вас пока нет завершенных тестов</p>
      <router-link to="/tests" class="inline-block mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition">
        Пройти тест
      </router-link>
    </div>

    <div v-else class="space-y-6">
      <!-- Общая статистика -->
      <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
        <div class="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <p class="text-gray-600 text-sm font-medium">Пройдено тестов</p>
          <p class="text-3xl font-bold text-gray-800">{{ studentResults.length }}</p>
        </div>
      </div>

      <!-- Таблица результатов -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <div class="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
          <h2 class="text-xl font-bold text-white">Все результаты</h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Тест</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Дата прохождения</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Результат</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Уровень</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-700">Действие</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="result in sortedResults" :key="result.id" class="hover:bg-gray-50 transition">
                <td class="px-6 py-4 text-sm text-gray-800">{{ getTestName(result.testId) }}</td>
                <td class="px-6 py-4 text-sm text-gray-600">{{ result.completedAt }}</td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <div class="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        class="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                        :style="{ width: (result.percentile || ((result.score / result.maxScore) * 100)) + '%' }"
                      ></div>
                    </div>
                    <span class="font-bold text-gray-800">{{ (result.percentile || ((result.score / result.maxScore) * 100)).toFixed(0) }}%</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span
                    class="px-3 py-1 rounded-full text-sm font-semibold"
                    :class="result.level === 'Высокий' 
                      ? 'bg-green-100 text-green-800'
                      : result.level === 'Средний'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'"
                  >
                    {{ result.level }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <button class="text-blue-600 hover:text-blue-800 font-semibold text-sm">
                    Подробнее →
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- График результатов -->
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-bold text-gray-800 mb-6">Тренд результатов</h2>
        <div class="grid grid-cols-2 gap-4 mb-6">
          <div v-for="result in studentResults" :key="result.id" class="bg-blue-50 rounded-lg p-4">
            <p class="text-sm text-gray-600">{{ getTestName(result.testId) }}</p>
            <div class="flex items-baseline gap-2 mt-1">
              <p class="text-2xl font-bold text-blue-600">{{ (result.percentile || ((result.score / result.maxScore) * 100)).toFixed(0) }}%</p>
              <p class="text-xs text-gray-600">от {{ result.completedAt }}</p>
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

const studentResults = computed(() => {
  if (!authStore.currentUser) return []
  return testsStore.getResultsForStudent(authStore.currentUser.id)
})

const sortedResults = computed(() => {
  return studentResults.value.slice().reverse()
})

const getTestName = (testId) => {
  const test = testsStore.getTestById(testId)
  return test ? test.name : 'Неизвестный тест'
}
</script>
